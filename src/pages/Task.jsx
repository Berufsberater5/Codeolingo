import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Editor from "../components/CodeEditor.jsx";
import { generateTask, evaluateCode } from "../api/openai.js";
import { isLevelUnlocked, markLevelCompleted } from "../utils/progress.js";
import { addPracticeTask, removePracticeTask } from "../utils/practice.js";
import { getLanguage } from "../utils/settings.js";
import style from './Task.module.css';

const LEVELS = [1, 2, 3, 4, 5];

function Task() {
    const location = useLocation();
    const navigate = useNavigate();

    // Übungsmodus: Aufgabe kommt von der "Üben"-Seite und wird direkt
    // verwendet (statt eine neue Aufgabe von der KI generieren zu lassen).
    const practiceTask = location.state?.practiceTask ?? null;

    const language = practiceTask?.language ?? location.state?.language ?? getLanguage();
    const rawTopic = practiceTask?.topic ?? location.state?.topic;
    // "noch nicht ausgewählt" ist der Platzhalter aus der Home-Seite.
    const topic = (!rawTopic || rawTopic === "noch nicht ausgewählt") ? "Variablen" : rawTopic;

    const [selectedLevel, setSelectedLevel] = useState(practiceTask?.level ?? location.state?.level ?? null);
    const [task, setTask] = useState(null);
    const [code, setCode] = useState("");

    // Zählt die Versuche für die aktuelle Aufgabe (für "nicht first try bestanden").
    const attemptsRef = useRef(0);

    const [loadingTask, setLoadingTask] = useState(false);
    const [checking, setChecking] = useState(false);
    const [error, setError] = useState(null);

    // Ergebnis der Bewertung -> steuert das Popup. null = kein Popup.
    const [result, setResult] = useState(null);

    // Aufgabe (neu) laden, sobald ein freigeschaltetes Level aktiv ist.
    // Das "ignore"-Flag sorgt dafür, dass nur die zuletzt gestartete
    // Anfrage angezeigt wird. Veraltete oder doppelte Anfragen (z. B. der
    // doppelte Effect-Aufruf im React StrictMode während der Entwicklung)
    // werden verworfen, damit nicht mehrere Aufgaben nacheinander aufblitzen.
    useEffect(() => {
        attemptsRef.current = 0;

        // Übungsmodus: vorhandene Aufgabe direkt anzeigen, nicht neu generieren.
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

    // "Check"-Button: Code an die KI zur Bewertung senden.
    async function handleCheck() {
        if (!task || !code.trim()) return;
        setChecking(true);
        setError(null);
        attemptsRef.current += 1;
        const isFirstAttempt = attemptsRef.current === 1;
        try {
            const evaluation = await evaluateCode({ task: task.task, code, language });
            if (evaluation.correct) {
                if (practiceTask) {
                    // Im Üben-Modus gelöst -> aus der Übungsliste entfernen.
                    removePracticeTask(practiceTask.id);
                } else {
                    // Level als bestanden speichern -> schaltet das nächste Level frei.
                    markLevelCompleted(topic, selectedLevel);
                }
            } else if (isFirstAttempt && !practiceTask) {
                // Beim ersten Versuch nicht geschafft -> zum späteren Üben speichern.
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

    // "Weiter"-Button im Popup.
    function handleContinue() {
        const wasCorrect = result?.correct;
        setResult(null);

        if (practiceTask) {
            // Im Üben-Modus zurück zur Übungsliste, wenn gelöst.
            if (wasCorrect) navigate('/ueben');
            return;
        }

        if (wasCorrect && selectedLevel < LEVELS.length) {
            setSelectedLevel(selectedLevel + 1);
        }
        // Bei falscher Lösung bleibt die Aufgabe für einen weiteren Versuch stehen.
    }

    const progress = selectedLevel ? (selectedLevel / LEVELS.length) * 100 : 0;
    // Im Übungsmodus sind keine Level-Sperren aktiv.
    const unlocked = practiceTask ? true : (selectedLevel ? isLevelUnlocked(topic, selectedLevel) : false);

    return (
        <div className={style.taskContainer}>
            <div className={style.taskCard}>
                <header className={style.taskHeader}>
                    <span className={style.taskProgressLabel}>Fortschritt</span>
                    <div className={style.taskProgressBar}>
                        <div
                            className={style.taskProgressFill}
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <span className={style.taskProgressPercent}>{Math.round(progress)}%</span>
                    <button
                        className={style.taskCloseBtn}
                        aria-label="Schließen"
                        onClick={() => navigate(-1)}
                    >
                        ✕
                    </button>
                </header>

                {!selectedLevel ? (
                    <div className={style.taskPlaceholder}>
                        Kein Level ausgewählt.{" "}
                        <button className={style.taskLinkButton} onClick={() => navigate('/home')}>
                            Zurück zur Übersicht
                        </button>
                    </div>
                ) : !unlocked ? (
                    <div className={style.taskPlaceholder}>
                        🔒 Dieses Level ist noch gesperrt. Schließe zuerst das vorherige Level ab.
                        <br />
                        <button className={style.taskLinkButton} onClick={() => navigate('/home')}>
                            Zurück zur Übersicht
                        </button>
                    </div>
                ) : (
                    <div className={style.taskBody}>
                        <h1 className={style.taskTaskText}>
                            {loadingTask
                                ? "Aufgabe wird geladen…"
                                : task?.task ?? "—"}
                        </h1>

                        <div className={style.taskEditorSection}>
                            <span className={style.taskEditorLabel}>&lt;/&gt; Editor</span>
                            <div className={style.taskEditorWrapper}>
                                <Editor value={code} onChange={setCode} language={language} />
                            </div>
                        </div>

                        {error && <p className={style.taskError}>{error}</p>}

                        <button
                            className={style.taskCheckButton}
                            onClick={handleCheck}
                            disabled={loadingTask || checking || !code.trim()}
                        >
                            {checking ? "Wird geprüft…" : "▶ Check"}
                        </button>
                    </div>
                )}
            </div>

            {/* Ergebnis-Popup */}
            {result && (
                <div className={style.taskModalOverlay} onClick={handleContinue}>
                    <div className={style.taskModal} onClick={(e) => e.stopPropagation()}>
                        <div
                            className={`${style.taskModalIcon} ${result.correct ? style.taskModalIconOk : style.taskModalIconBad}`}
                        >
                            {result.correct ? "✓" : "✕"}
                        </div>
                        <h2
                            className={`${style.taskModalTitle} ${result.correct ? style.taskModalTitleOk : style.taskModalTitleBad}`}
                        >
                            {result.title ?? (result.correct ? "Richtig!" : "Noch nicht ganz")}
                        </h2>

                        <pre className={style.taskModalCode}>{code}</pre>

                        {result.feedback && (
                            <p className={style.taskModalFeedback}>{result.feedback}</p>
                        )}

                        {result.tips && (
                            <div className={style.taskModalTips}>
                                <span className={style.taskModalTipsIcon}>💡</span>
                                <div>
                                    <strong>Bereich für Tipps</strong>
                                    <p>{result.tips}</p>
                                </div>
                            </div>
                        )}

                        <button className={style.taskModalButton} onClick={handleContinue}>
                            {result.correct ? "Weiter" : "Nochmal versuchen"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Task;
