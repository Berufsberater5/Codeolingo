import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Editor from "@/components/CodeEditor.jsx";
import { generateTask, evaluateCode } from "@/api/openai.js";
import { isLevelUnlocked, markLevelCompleted, addXp } from "@/utils/progress.js";
import { addPracticeTask, removePracticeTask } from "@/utils/practice.js";
import { getLanguage } from "@/utils/settings.js";
import { useReveal, popIn } from "@/lib/animations.js";

const LEVELS = [1, 2, 3, 4, 5];

function Task() {
    const location = useLocation();
    const navigate = useNavigate();

    // Übungsmodus: Aufgabe kommt von der "Üben"-Seite und wird direkt
    // verwendet (statt eine neue Aufgabe von der KI generieren zu lassen).
    const practiceTask = location.state?.practiceTask ?? null;

    const language = practiceTask?.language ?? location.state?.language ?? getLanguage();
    const rawTopic = practiceTask?.topic ?? location.state?.topic;
    const topic = (!rawTopic || rawTopic === "noch nicht ausgewählt") ? "Variablen" : rawTopic;

    const [selectedLevel, setSelectedLevel] = useState(practiceTask?.level ?? location.state?.level ?? null);
    const [task, setTask] = useState(null);
    const [code, setCode] = useState("");

    const attemptsRef = useRef(0);

    const [loadingTask, setLoadingTask] = useState(false);
    const [checking, setChecking] = useState(false);
    const [error, setError] = useState(null);

    // Ergebnis der Bewertung -> steuert das Popup. null = kein Popup.
    const [result, setResult] = useState(null);

    const scope = useReveal();
    const modalRef = useRef(null);

    // Popup dezent "aufploppen" lassen, sobald ein Ergebnis vorliegt.
    useEffect(() => {
        if (result) popIn(modalRef.current);
    }, [result]);

    useEffect(() => {
        attemptsRef.current = 0;

        if (practiceTask) {
            /* eslint-disable react-hooks/set-state-in-effect */
            setTask({ task: practiceTask.task });
            setCode("");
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

        generateTask({ topic, level: selectedLevel, language })
            .then((generated) => {
                if (!ignore) setTask(generated);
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
    }, [selectedLevel, topic, language, practiceTask]);

    async function handleCheck() {
        if (!task || !code.trim()) return;
        setChecking(true);
        setError(null);
        attemptsRef.current += 1;
        const isFirstAttempt = attemptsRef.current === 1;
        try {
            const evaluation = await evaluateCode({ task: task.task, code, language });
            if (evaluation.correct) {
                // Jede gelöste Aufgabe gibt XP -> steigert das Nutzer-Level.
                addXp();
                if (practiceTask) {
                    removePracticeTask(practiceTask.id);
                } else {
                    markLevelCompleted(topic, selectedLevel);
                }
            } else if (isFirstAttempt && !practiceTask) {
                addPracticeTask({ topic, level: selectedLevel, language, task: task.task });
            }
            setResult(evaluation);
        } catch (err) {
            console.error(err);
            setError("Die Bewertung ist fehlgeschlagen. Ist der API-Key gesetzt?");
        } finally {
            setChecking(false);
        }
    }

    function handleContinue() {
        const wasCorrect = result?.correct;
        setResult(null);

        if (practiceTask) {
            if (wasCorrect) navigate('/ueben');
            return;
        }

        if (wasCorrect && selectedLevel < LEVELS.length) {
            setSelectedLevel(selectedLevel + 1);
        }
    }

    const progress = selectedLevel ? (selectedLevel / LEVELS.length) * 100 : 0;
    const unlocked = practiceTask ? true : (selectedLevel ? isLevelUnlocked(topic, selectedLevel) : false);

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
                ) : (
                    <div className="flex flex-col gap-6 px-7 pb-8 pt-[22px]">
                        <h1 className="m-0 text-[1.7rem] font-extrabold leading-tight text-ink">
                            {loadingTask ? "Aufgabe wird geladen…" : task?.task ?? "—"}
                        </h1>

                        <div className="flex flex-col gap-2.5">
                            <span className="text-[0.85rem] font-bold tracking-wide text-emerald-600">&lt;/&gt; Editor</span>
                            <div className="overflow-hidden rounded-xl border border-line-soft">
                                <Editor value={code} onChange={setCode} language={language} />
                            </div>
                        </div>

                        {error && <p className="m-0 text-sm font-semibold text-red-500">{error}</p>}

                        <button
                            onClick={handleCheck}
                            disabled={loadingTask || checking || !code.trim()}
                            className="self-center cursor-pointer rounded-full bg-emerald-600 px-14 py-3.5 text-[1.05rem]
                                font-bold tracking-wide text-white transition hover:-translate-y-px hover:bg-emerald-700
                                hover:shadow-[0_6px_18px_rgba(34,158,118,0.32)] disabled:cursor-not-allowed disabled:opacity-55"
                        >
                            {checking ? "Wird geprüft…" : "▶ Check"}
                        </button>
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
                        <div
                            className={`flex h-[60px] w-[60px] items-center justify-center rounded-full text-[1.9rem] text-white
                                ${result.correct ? "bg-emerald-500" : "bg-red-500"}`}
                        >
                            {result.correct ? "✓" : "✕"}
                        </div>
                        <h2 className={`m-0 text-[1.6rem] font-extrabold ${result.correct ? "text-emerald-600" : "text-red-500"}`}>
                            {result.title ?? (result.correct ? "Richtig!" : "Noch nicht ganz")}
                        </h2>

                        <pre className="m-0 max-h-[38vh] w-full overflow-auto whitespace-pre-wrap break-words rounded-[10px]
                            bg-page px-3.5 py-3 text-left font-mono text-[0.9rem] text-ink">
                            {code}
                        </pre>

                        {result.feedback && (
                            <p className="m-0 text-[0.95rem] leading-relaxed text-muted">{result.feedback}</p>
                        )}

                        {result.tips && (
                            <div className="flex w-full gap-2.5 rounded-xl bg-emerald-500/10 px-4 py-3.5 text-left">
                                <span className="text-[1.1rem] leading-snug">💡</span>
                                <div>
                                    <strong className="mb-0.5 block text-[0.9rem] text-emerald-700">Bereich für Tipps</strong>
                                    <p className="m-0 text-[0.88rem] leading-snug text-muted">{result.tips}</p>
                                </div>
                            </div>
                        )}

                        <button
                            onClick={handleContinue}
                            className="mt-1 cursor-pointer rounded-full bg-emerald-600 px-11 py-3 font-bold text-white
                                transition hover:-translate-y-px hover:bg-emerald-700"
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
