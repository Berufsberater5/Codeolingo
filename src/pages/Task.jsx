import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Editor from "@/components/CodeEditor.jsx";
import GapExercise from "@/components/GapExercise.jsx";
import {
    generateTask,
    generateGapTask,
    generateErrorTask,
    evaluateCode,
    getHint,
    explainTopic,
} from "@/api/openai.js";
import { isLevelUnlocked, markLevelCompleted, addXp, getLevelInfo, XP_PER_TASK } from "@/utils/progress.js";
import { addPracticeTask, removePracticeTask } from "@/utils/practice.js";
import { recordActivity } from "@/utils/streak.js";
import { getLanguage, getCachedIntro, setCachedIntro } from "@/utils/settings.js";
import { getHardcodedIntro } from "@/data/topicIntros.js";
import { LEVELS, typeForLevel, getConceptForLevel } from "@/data/exampleTasks.js";
import { useReveal, popModal, countUp, fireConfetti } from "@/lib/animations.js";

function Task() {
    const location = useLocation();
    const navigate = useNavigate();

    // Übungsmodus: Aufgabe kommt von der "Üben"-Seite und wird direkt
    // verwendet (statt eine neue Aufgabe von der KI generieren zu lassen).
    const practiceTask = location.state?.practiceTask ?? null;

    const language = practiceTask?.language ?? location.state?.language ?? getLanguage();
    // Fallback auf "Variablen", falls /task ohne Thema aufgerufen wird.
    const topic = practiceTask?.topic ?? location.state?.topic ?? "Variablen";

    const [selectedLevel, setSelectedLevel] = useState(practiceTask?.level ?? location.state?.level ?? null);

    // Art der aktuellen Aufgabe (standard | gap | error). Im Übungsmodus aus
    // der gespeicherten Aufgabe, sonst aus der Level-Zuordnung des Themas.
    const levelType = practiceTask ? (practiceTask.type ?? "standard") : typeForLevel(selectedLevel);

    const [task, setTask] = useState(null);
    const [code, setCode] = useState("");

    // Zähler, um bei "🔄 Neue Aufgabe" (#6) den Lade-Effekt erneut auszulösen.
    const [reloadKey, setReloadKey] = useState(0);

    const attemptsRef = useRef(0);

    const [loadingTask, setLoadingTask] = useState(false);
    const [checking, setChecking] = useState(false);
    const [error, setError] = useState(null);

    // Tipp-/Lösung-Funktion (#3): progressiv – je öfter angefordert, desto mehr.
    const [hint, setHint] = useState(null);
    const [hintsUsed, setHintsUsed] = useState(0);
    const [loadingHint, setLoadingHint] = useState(false);

    // Themen-Einführung (#7), die VOR dem Level angezeigt wird. Im Übungsmodus
    // (Aufgabe erneut lösen) wird sie übersprungen.
    const [introDone, setIntroDone] = useState(Boolean(practiceTask));
    // Einführung { text, example } zum Thema. Grundthemen sind sofort da
    // (hartcodiert) -> kein kurzes Aufblitzen.
    const [intro, setIntro] = useState(() => (practiceTask ? null : getHardcodedIntro(topic, language)));
    const [loadingIntro, setLoadingIntro] = useState(false);

    // Ergebnis der Bewertung -> steuert das Popup. null = kein Popup.
    const [result, setResult] = useState(null);
    // Nutzer-Level-Aufstieg (#14): neue Level-Nummer, wenn die gelöste Aufgabe
    // ein Level-Up ausgelöst hat – sonst null.
    const [leveledUp, setLeveledUp] = useState(null);

    const scope = useReveal();
    const modalRef = useRef(null);
    // Zähl-Element für den XP-Zuwachs im Popup (wird von 0 hochgezählt).
    const xpCountRef = useRef(null);

    // Popup inszenieren, sobald ein Ergebnis vorliegt: Karte ploppt auf, das
    // Erfolgs-/Fehler-Icon wird gezeichnet, Inhalte erscheinen gestaffelt.
    // Bei richtiger Lösung den XP-Zuwachs hochzählen, bei Level-Up zusätzlich
    // Konfetti regnen lassen (#14).
    // useLayoutEffect: Startzustand (data-pop/data-draw ausgeblendet) VOR dem
    // ersten Paint setzen -> kein kurzes Aufblitzen des fertigen Popups.
    useLayoutEffect(() => {
        if (!result) return;
        popModal(modalRef.current);
        if (result.correct) countUp(xpCountRef.current, XP_PER_TASK);
        if (leveledUp) fireConfetti();
    }, [result, leveledUp]);

    useEffect(() => {
        attemptsRef.current = 0;
        /* eslint-disable react-hooks/set-state-in-effect */
        // Tipps gehören zur konkreten Aufgabe -> bei jeder neuen Aufgabe zurücksetzen.
        setHint(null);
        setHintsUsed(0);
        setLoadingHint(false);
        setLeveledUp(null);

        if (practiceTask) {
            // Übungsmodus: gespeicherte Aufgabe direkt aufbauen. Bei einer
            // Fehler-Aufgabe wird der fehlerhafte Code wieder in den Editor
            // gelegt, bei einer Lückentext-Aufgabe Vorlage + Bausteine.
            setTask({
                task: practiceTask.task,
                code: practiceTask.code ?? "",
                blocks: practiceTask.blocks ?? [],
            });
            setCode(practiceTask.type === "error" ? (practiceTask.code ?? "") : "");
            setError(null);
            setLoadingTask(false);
            /* eslint-enable react-hooks/set-state-in-effect */
            return;
        }

        if (!selectedLevel || !isLevelUnlocked(topic, selectedLevel)) return;

        let ignore = false;

        setLoadingTask(true);
        setError(null);
        setTask(null);
        setCode("");

        // Je nach Leveltyp die passende Aufgabe von der KI holen.
        const generate =
            levelType === "gap"
                ? generateGapTask
                : levelType === "error"
                    ? generateErrorTask
                    : generateTask;

        generate({ topic, level: selectedLevel, language })
            .then((generated) => {
                if (ignore) return;
                setTask(generated);
                // Fehler-Aufgabe: fehlerhaften Code direkt in den Editor legen.
                if (levelType === "error") setCode(generated.code ?? "");
            })
            .catch((err) => {
                if (ignore) return;
                console.error(err);
                setError("Aufgabe konnte nicht geladen werden. Ist der API-Key gesetzt?");
            })
            .finally(() => {
                if (!ignore) setLoadingTask(false);
            });

        return () => {
            ignore = true;
        };
    }, [selectedLevel, topic, language, practiceTask, reloadKey, levelType]);

    // #7: Einführung { text, example } zum Thema laden (nur im normalen Modus).
    //   - Grundthema mit hartcodiertem Beispiel für die Sprache -> sofort.
    //   - sonst Cache, dann KI (die den Text und/oder das Beispiel liefert).
    // Bei einem Grundthema bleibt der hartcodierte Text erhalten; nur das
    // fehlende Code-Beispiel kommt dann von der KI.
    useEffect(() => {
        if (practiceTask) return;

        /* eslint-disable react-hooks/set-state-in-effect */
        const hard = getHardcodedIntro(topic, language);
        if (hard && hard.example) {
            setIntro(hard);
            return;
        }

        const cached = getCachedIntro(language, topic);
        if (cached !== null) {
            setIntro(hard ? { text: hard.text, example: cached.example } : cached);
            return;
        }
        /* eslint-enable react-hooks/set-state-in-effect */

        let ignore = false;
        setLoadingIntro(true);

        explainTopic({ topic, language })
            .then((res) => {
                if (ignore) return;
                // Grundthema: kuratierten Text behalten, nur Beispiel von der KI.
                const next = {
                    text: hard ? hard.text : (res?.explanation ?? ""),
                    example: res?.example ?? "",
                };
                setIntro(next);
                setCachedIntro(language, topic, next);
            })
            .catch((err) => {
                if (ignore) return;
                console.error(err);
                // Ohne KI trotzdem starten: Text (falls hartcodiert), kein Beispiel.
                setIntro({ text: hard ? hard.text : "", example: "" });
            })
            .finally(() => {
                if (!ignore) setLoadingIntro(false);
            });

        return () => {
            ignore = true;
        };
    }, [topic, language, practiceTask]);

    async function handleCheck() {
        if (!task || !code.trim()) return;
        setChecking(true);
        setError(null);
        setLeveledUp(null);
        attemptsRef.current += 1;
        const isFirstAttempt = attemptsRef.current === 1;
        try {
            const evaluation = await evaluateCode({ task: task.task, code, language, solution: task.solution ?? "" });
            if (evaluation.correct) {
                // Jede gelöste Aufgabe gibt XP -> steigert das Nutzer-Level.
                const levelBefore = getLevelInfo().level;
                const totalXp = addXp();
                const levelAfter = getLevelInfo(totalXp).level;
                if (levelAfter > levelBefore) setLeveledUp(levelAfter);
                // Aktivität für die Tages-Streak festhalten.
                recordActivity();
                if (practiceTask) {
                    removePracticeTask(practiceTask.id);
                } else {
                    markLevelCompleted(topic, selectedLevel);
                }
            } else if (isFirstAttempt && !practiceTask) {
                addPracticeTask({
                    topic,
                    level: selectedLevel,
                    language,
                    task: task.task,
                    type: levelType,
                    // Ausgangs-Code für die Wiederholung: Lücken-Vorlage bzw.
                    // fehlerhafter Code; bei Standard-Aufgaben nichts.
                    code: levelType === "standard" ? "" : (task.code ?? ""),
                    blocks: levelType === "gap" ? (task.blocks ?? null) : null,
                });
            }
            setResult(evaluation);
        } catch (err) {
            console.error(err);
            setError("Die Bewertung ist fehlgeschlagen. Ist der API-Key gesetzt?");
        } finally {
            setChecking(false);
        }
    }

    // #3: Einen (progressiven) Tipp holen. Jeder Klick verrät etwas mehr,
    // der dritte zeigt die komplette Lösung.
    async function handleHint() {
        if (!task || loadingHint) return;
        setLoadingHint(true);
        setError(null);
        try {
            const hintResult = await getHint({ task: task.task, code, language, hintsUsed, solution: task.solution ?? "" });
            setHint(hintResult);
            setHintsUsed((n) => n + 1);
        } catch (err) {
            console.error(err);
            setError("Tipp konnte nicht geladen werden. Ist der API-Key gesetzt?");
        } finally {
            setLoadingHint(false);
        }
    }

    // #6: Aktuelle Aufgabe verwerfen und eine neue generieren lassen.
    function handleNewTask() {
        if (loadingTask) return;
        setReloadKey((k) => k + 1);
    }

    function handleContinue() {
        const wasCorrect = result?.correct;
        setResult(null);

        if (practiceTask) {
            if (wasCorrect) navigate('/ueben');
            return;
        }

        if (!wasCorrect) return;

        if (selectedLevel < LEVELS.length) {
            setSelectedLevel(selectedLevel + 1);
        } else {
            // Letztes Level des Themas geschafft -> zurück ins Hauptmenü.
            navigate('/home', { state: { language } });
        }
    }

    const progress = selectedLevel ? (selectedLevel / LEVELS.length) * 100 : 0;
    const unlocked = practiceTask ? true : (selectedLevel ? isLevelUnlocked(topic, selectedLevel) : false);
    // Kurzbeschreibung des Konzepts dieser Stufe (z. B. "Werte vertauschen");
    // bei Sonderthemen ohne Eintrag als Rückfall der Themenname.
    const concept = selectedLevel ? (getConceptForLevel(topic, selectedLevel) || topic) : topic;

    return (
        <div ref={scope} className="flex min-h-screen items-start justify-center bg-page px-4 pb-12 pt-8">
            <div data-reveal className="w-full max-w-[720px] overflow-hidden rounded-[22px] bg-surface shadow-[0_12px_28px_var(--shadow)]">
                <header className="flex items-center gap-3.5 border-b border-line-soft px-[22px] py-4">
                    <span className="whitespace-nowrap text-sm font-semibold text-muted">Fortschritt</span>
                    <div className="h-[9px] flex-1 overflow-hidden rounded-full bg-surface-3">
                        <div
                            className="h-full rounded-full bg-emerald-500 transition-[width] duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <span className="min-w-[42px] text-right text-sm font-bold text-muted">{Math.round(progress)}%</span>
                    <button
                        aria-label="Schließen"
                        onClick={() => navigate(-1)}
                        className="cursor-pointer rounded-md px-2 py-1 text-[1.1rem] leading-none text-soft
                            transition hover:bg-surface-3 hover:text-ink"
                    >
                        ✕
                    </button>
                </header>

                {!selectedLevel ? (
                    <div className="px-7 py-12 text-center leading-loose text-soft">
                        Kein Level ausgewählt.{" "}
                        <button className="cursor-pointer font-bold text-emerald-600 underline" onClick={() => navigate('/home')}>
                            Zurück zur Übersicht
                        </button>
                    </div>
                ) : !unlocked ? (
                    <div className="px-7 py-12 text-center leading-loose text-soft">
                        🔒 Dieses Level ist noch gesperrt. Schließe zuerst das vorherige Level ab.
                        <br />
                        <button className="cursor-pointer font-bold text-emerald-600 underline" onClick={() => navigate('/home')}>
                            Zurück zur Übersicht
                        </button>
                    </div>
                ) : !introDone ? (
                    <div className="flex flex-col gap-6 px-7 pb-8 pt-[22px]">
                        <div className="flex flex-col gap-1">
                            <span className="text-[0.85rem] font-bold uppercase tracking-wide text-emerald-600">
                                Level {selectedLevel} · Einführung
                            </span>
                            <h1 className="m-0 text-[1.7rem] font-extrabold leading-tight text-ink">{topic}</h1>
                        </div>

                        <div className="flex flex-col gap-3 rounded-xl bg-emerald-500/10 px-5 py-4">
                            <div className="flex gap-3">
                                <span className="text-[1.3rem] leading-snug">📘</span>
                                <p className="m-0 text-[1rem] leading-relaxed text-muted">
                                    {intro?.text
                                        ? intro.text
                                        : loadingIntro
                                            ? "Einführung wird geladen…"
                                            : `Los geht's mit dem Thema „${topic}". Viel Erfolg!`}
                                </p>
                            </div>

                            {intro?.example && (
                                <div className="flex flex-col gap-1.5">
                                    <span className="text-[0.8rem] font-bold uppercase tracking-wide text-emerald-700">
                                        Beispiel
                                    </span>
                                    <pre className="m-0 overflow-x-auto whitespace-pre rounded-[10px] bg-[hsl(220_26%_14%)]
                                        px-4 py-3.5 font-mono text-[0.9rem] leading-relaxed text-[hsl(150_60%_80%)]">
                                        {intro.example}
                                    </pre>
                                </div>
                            )}
                        </div>

                        <button
                            onClick={() => setIntroDone(true)}
                            disabled={loadingIntro && !intro?.text}
                            className="self-center cursor-pointer rounded-full bg-emerald-600 px-14 py-3.5 text-[1.05rem]
                                font-bold tracking-wide text-white transition hover:-translate-y-px hover:bg-emerald-700
                                hover:shadow-[0_6px_18px_rgba(34,158,118,0.32)] active:translate-y-0 active:scale-[0.97]
                                disabled:cursor-not-allowed disabled:opacity-55"
                        >
                            Los geht's ▶
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col gap-6 px-7 pb-8 pt-[22px]">
                        {loadingTask ? (
                            <div className="flex flex-col gap-2.5" aria-label="Aufgabe wird geladen">
                                <div className="co-skeleton h-6 w-3/4" />
                                <div className="co-skeleton h-6 w-1/2" />
                            </div>
                        ) : (
                            <div className="flex flex-col gap-1.5">
                                <span className="text-[0.8rem] font-bold uppercase tracking-wide text-emerald-600">
                                    {concept}
                                </span>
                                <h1 className="m-0 text-[1.7rem] font-extrabold leading-tight text-ink">
                                    {task?.task ?? "—"}
                                </h1>
                            </div>
                        )}

                        <div className="flex flex-col gap-2.5">
                            <span className="text-[0.85rem] font-bold tracking-wide text-emerald-600">
                                {levelType === "gap"
                                    ? "🧩 Lückentext · Bausteine einsetzen"
                                    : levelType === "error"
                                        ? "🐞 Fehler finden · Code korrigieren"
                                        : "</> Editor"}
                            </span>

                            {loadingTask ? (
                                <div
                                    className="flex flex-col gap-3 rounded-xl border border-line-soft bg-surface-2 p-4"
                                    aria-label="Aufgabe wird geladen"
                                >
                                    <div className="co-skeleton h-4 w-2/3" />
                                    <div className="co-skeleton h-4 w-5/6" />
                                    <div className="co-skeleton h-4 w-1/2" />
                                    <div className="co-skeleton h-4 w-4/5" />
                                </div>
                            ) : levelType === "gap" ? (
                                !task?.code ? (
                                    <div
                                        className="flex flex-col gap-3 rounded-xl border border-line-soft bg-surface-2 p-4"
                                        aria-label="Aufgabe wird geladen"
                                    >
                                        <div className="co-skeleton h-4 w-2/3" />
                                        <div className="co-skeleton h-4 w-5/6" />
                                        <div className="co-skeleton h-4 w-1/2" />
                                    </div>
                                ) : (
                                    <GapExercise
                                        key={`gap-${selectedLevel}-${reloadKey}-${practiceTask?.id ?? ""}`}
                                        code={task.code}
                                        blocks={task.blocks ?? []}
                                        onAssemble={setCode}
                                    />
                                )
                            ) : (
                                <div className="overflow-hidden rounded-xl border border-line-soft">
                                    <Editor value={code} onChange={setCode} language={language} />
                                </div>
                            )}
                        </div>

                        {/* Tipp / Lösung (#3) */}
                        {hint && (
                            <div
                                className={`flex gap-2.5 rounded-xl px-4 py-3.5 text-left
                                    ${hint.isSolution ? "bg-amber-500/10" : "bg-sky-500/10"}`}
                            >
                                <span className="text-[1.1rem] leading-snug">{hint.isSolution ? "🔑" : "💡"}</span>
                                <div>
                                    <strong className={`mb-0.5 block text-[0.9rem] ${hint.isSolution ? "text-amber-700" : "text-sky-700"}`}>
                                        {hint.isSolution ? "Lösung" : "Tipp"}
                                    </strong>
                                    <p className="m-0 whitespace-pre-wrap text-[0.9rem] leading-relaxed text-muted">
                                        {hint.hint}
                                    </p>
                                </div>
                            </div>
                        )}

                        {error && <p className="m-0 text-sm font-semibold text-red-500">{error}</p>}

                        <div className="flex flex-wrap items-center justify-center gap-3">
                            {!practiceTask && (
                                <button
                                    onClick={handleNewTask}
                                    disabled={loadingTask || checking}
                                    title="Neue Aufgabe generieren"
                                    className="cursor-pointer rounded-full border border-line-soft bg-surface px-5 py-3 text-sm
                                        font-bold text-muted transition hover:-translate-y-px hover:border-emerald-400 hover:text-ink
                                        active:translate-y-0 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-55"
                                >
                                    🔄 Neue Aufgabe
                                </button>
                            )}

                            <button
                                onClick={handleCheck}
                                disabled={loadingTask || checking || !code.trim()}
                                className="cursor-pointer rounded-full bg-emerald-600 px-14 py-3.5 text-[1.05rem]
                                    font-bold tracking-wide text-white transition hover:-translate-y-px hover:bg-emerald-700
                                    hover:shadow-[0_6px_18px_rgba(34,158,118,0.32)] active:translate-y-0 active:scale-[0.97]
                                    disabled:cursor-not-allowed disabled:opacity-55"
                            >
                                {checking ? "Wird geprüft…" : "▶ Check"}
                            </button>

                            <button
                                onClick={handleHint}
                                disabled={loadingTask || loadingHint || hintsUsed >= 3}
                                title="Tipp zur Aufgabe anzeigen"
                                className="cursor-pointer rounded-full border border-line-soft bg-surface px-5 py-3 text-sm
                                    font-bold text-sky-600 transition hover:-translate-y-px hover:border-sky-400
                                    active:translate-y-0 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-55"
                            >
                                {loadingHint
                                    ? "Tipp lädt…"
                                    : hintsUsed === 0
                                        ? "💡 Tipp"
                                        : hintsUsed === 1
                                            ? "💡 Mehr Hilfe"
                                            : hintsUsed === 2
                                                ? "🔑 Lösung zeigen"
                                                : "🔑 Lösung angezeigt"}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Ergebnis-Popup */}
            {result && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4"
                    onClick={handleContinue}
                >
                    <div
                        ref={modalRef}
                        className="flex max-h-[90vh] w-full max-w-[420px] flex-col items-center gap-3.5 overflow-y-auto
                            rounded-[20px] bg-surface px-7 pb-7 pt-8 text-center shadow-[0_20px_50px_rgba(15,23,42,0.35)]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Erfolgs-/Fehler-Icon: der Haken bzw. das Kreuz wird per
                            SVG-Strich "gezeichnet" (siehe popModal / [data-draw]). */}
                        <div
                            data-pop
                            className={`flex h-16 w-16 items-center justify-center rounded-full text-white
                                ${result.correct
                                    ? "bg-emerald-500 shadow-[0_10px_24px_-6px_rgba(16,185,129,0.7)]"
                                    : "bg-red-500 shadow-[0_10px_24px_-6px_rgba(239,68,68,0.7)]"}`}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="h-8 w-8"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                {result.correct ? (
                                    <path data-draw pathLength="1" d="M5 12.5l4 4 10-10" />
                                ) : (
                                    <>
                                        <path data-draw pathLength="1" d="M7 7l10 10" />
                                        <path data-draw pathLength="1" d="M17 7L7 17" />
                                    </>
                                )}
                            </svg>
                        </div>

                        <h2 data-pop className={`m-0 text-[1.6rem] font-extrabold ${result.correct ? "text-emerald-600" : "text-red-500"}`}>
                            {result.title ?? (result.correct ? "Richtig!" : "Noch nicht ganz")}
                        </h2>

                        {/* XP-Zuwachs (zählt von 0 hoch) – nur bei richtiger Lösung. */}
                        {result.correct && (
                            <div data-pop className="flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-4 py-1.5">
                                <span className="text-[1rem] leading-none">✨</span>
                                <span className="text-sm font-extrabold text-emerald-600">
                                    +<span ref={xpCountRef}>0</span>&nbsp;XP
                                </span>
                            </div>
                        )}

                        {/* Level-Up-Banner (#14) */}
                        {leveledUp && (
                            <div
                                data-pop
                                className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-white
                                    shadow-[0_10px_24px_-6px_var(--accent)]"
                                style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-strong))" }}
                            >
                                <span className="text-[1.4rem] leading-none">🎉</span>
                                <span className="text-[1.05rem] font-extrabold">
                                    Level Up! Du bist jetzt Level {leveledUp}
                                </span>
                            </div>
                        )}

                        <pre data-pop className="m-0 max-h-[38vh] w-full overflow-auto whitespace-pre-wrap break-words rounded-[10px]
                            bg-page px-3.5 py-3 text-left font-mono text-[0.9rem] text-ink">
                            {code}
                        </pre>

                        {result.feedback && (
                            <p data-pop className="m-0 text-[0.95rem] leading-relaxed text-muted">{result.feedback}</p>
                        )}

                        {result.tips && (
                            <div data-pop className="flex w-full gap-2.5 rounded-xl bg-emerald-500/10 px-4 py-3.5 text-left">
                                <span className="text-[1.1rem] leading-snug">💡</span>
                                <div>
                                    <strong className="mb-0.5 block text-[0.9rem] text-emerald-700">Bereich für Tipps</strong>
                                    <p className="m-0 text-[0.88rem] leading-snug text-muted">{result.tips}</p>
                                </div>
                            </div>
                        )}

                        <button
                            data-pop
                            onClick={handleContinue}
                            className="mt-1 cursor-pointer rounded-full bg-emerald-600 px-11 py-3 font-bold text-white
                                transition hover:-translate-y-px hover:bg-emerald-700 active:translate-y-0 active:scale-[0.97]"
                        >
                            {result.correct ? "Weiter" : "Nochmal versuchen"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Task;
