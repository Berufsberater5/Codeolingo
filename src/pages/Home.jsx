import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import TopicDropdown from "@/components/TopicDropdown.jsx";
import TabBar from "@/components/TabBar.jsx";
import { isLevelUnlocked, getCompletedLevels, getLevelInfo } from "@/utils/progress.js";
import { getStreak } from "@/utils/streak.js";
import {
    getLanguage,
    getExtraTopics,
    getCurrentTopic as getStoredTopic,
    setCurrentTopic as storeCurrentTopic,
} from "@/utils/settings.js";
import { BASE_TOPICS } from "@/data/exampleTasks.js";
import { useReveal, animateWidth } from "@/lib/animations.js";

const levels = [1, 2, 3, 4, 5];
const topics = BASE_TOPICS;

function Home() {
    const location = useLocation();
    const language = location.state?.language ?? getLanguage();

    // Besondere Themen der gewählten Sprache. Kommen normalerweise per
    // Navigations-State von der Startseite; beim Wechsel über die Tab-Leiste
    // (kein State) werden sie aus dem localStorage geladen.
    const extraTopics = location.state?.extraTopics ?? getExtraTopics();
    const allTopics = [...topics, ...extraTopics.filter((t) => !topics.includes(t))];

    const navigate = useNavigate();
    // Zuletzt gewähltes Thema wiederherstellen (sofern in dieser Sprache
    // vorhanden), sonst mit dem ersten Grundthema starten.
    const [currentTopic, setCurrentTopicState] = useState(() => {
        const stored = getStoredTopic();
        return stored && allTopics.includes(stored) ? stored : topics[0];
    });
    const effectiveTopic = currentTopic;

    // Themenwechsel: State setzen und dauerhaft merken.
    function handleTopicChange(topic) {
        setCurrentTopicState(topic);
        storeCurrentTopic(topic);
    }

    const scope = useReveal(currentTopic);

    // Nutzer-Level & XP (global) für das Stats-Panel.
    const levelInfo = getLevelInfo();
    // Tages-Streak (aufeinanderfolgende aktive Tage).
    const streak = getStreak();
    const xpRef = useRef(null);
    useEffect(() => {
        animateWidth(xpRef.current, levelInfo.progress);
    }, [levelInfo.progress]);

    const completed = getCompletedLevels(effectiveTopic);

    return (
        <div ref={scope} className="flex min-h-screen flex-col items-center gap-6 px-4 pb-[120px]">
            <header
                className="relative z-30 flex w-full max-w-[1000px] flex-wrap items-center justify-between gap-[18px]
                    co-header rounded-[22px] px-[22px] py-[18px]"
            >
                <Link to={'/'} className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-ink-strong">
                    Codeolingo <span className="text-accent">AI</span>
                </Link>
                <TopicDropdown
                    label="Thema:"
                    options={allTopics}
                    value={currentTopic}
                    placeholder="Thema wählen"
                    onChange={handleTopicChange}
                />
            </header>

            {/* ---------- Stats-Panel ---------- */}
            <div data-reveal className="co-card w-full max-w-[760px]">
                <div className="flex flex-wrap items-center gap-5">
                    <div
                        style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-strong))" }}
                        className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl
                            text-white shadow-[0_10px_24px_-6px_var(--accent)]"
                    >
                        <span className="text-[0.6rem] font-bold uppercase tracking-wide opacity-85">Level</span>
                        <span className="text-2xl font-extrabold leading-none">{levelInfo.level}</span>
                    </div>

                    {/* Tages-Streak */}
                    <div
                        style={{ background: "linear-gradient(135deg, #fb923c, #ef4444)" }}
                        className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl
                            text-white shadow-[0_10px_24px_-6px_rgba(239,68,68,0.6)]"
                        title={streak > 0 ? `${streak} Tage in Folge aktiv` : "Löse heute eine Aufgabe, um deine Serie zu starten"}
                    >
                        <span className="text-xl leading-none">🔥</span>
                        <span className="mt-0.5 text-xl font-extrabold leading-none">{streak}</span>
                    </div>

                    <div className="min-w-[180px] flex-1">
                        <div className="mb-1.5 flex justify-between text-sm font-semibold text-muted">
                            <span>{levelInfo.xpIntoLevel} / {levelInfo.xpForLevel} XP</span>
                            <span>{levelInfo.tasksDone} Aufgaben gelöst</span>
                        </div>
                        <div className="h-3 w-full overflow-hidden rounded-full bg-surface-3">
                            <div
                                ref={xpRef}
                                style={{
                                    width: `${levelInfo.progress}%`,
                                    background: "linear-gradient(90deg, var(--accent), var(--accent-strong))",
                                }}
                                className="h-full rounded-full"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                        <span className="co-chip bg-accent/15 text-accent-strong">{language}</span>
                        <span className="text-xs font-semibold text-soft">{allTopics.length} Themen</span>
                    </div>
                </div>
            </div>

            {/* ---------- Lernpfad ---------- */}
            <div data-reveal className="w-full max-w-[760px]">
                <h1 className="m-0 text-[1.4rem] font-extrabold text-ink">Dein Lernpfad</h1>
                <p className="m-0 mt-1 text-muted">
                    Thema: <span className="font-bold text-accent-strong">{currentTopic}</span> · {language}
                </p>
            </div>

            <ul className="m-0 flex w-full max-w-[440px] list-none flex-col gap-8 p-0">
                {levels.map((level, index) => {
                    const isDone = completed.includes(level);
                    const unlocked = isLevelUnlocked(effectiveTopic, level);
                    const state = isDone ? "done" : unlocked ? "current" : "locked";
                    const side = index % 2 === 0 ? "left" : "right";

                    const nodeClasses =
                        state === "done"
                            ? "border-transparent bg-accent text-white shadow-[0_10px_24px_-6px_var(--accent)] cursor-pointer hover:-translate-y-1"
                            : state === "current"
                                ? "border-accent bg-surface-2 text-accent shadow-[0_10px_24px_var(--shadow)] co-animate-glow cursor-pointer hover:-translate-y-1"
                                : "border-line-soft bg-surface-3 text-soft cursor-not-allowed";

                    const note =
                        state === "done" ? "Geschafft ✓" : state === "current" ? "Jetzt dran!" : "Gesperrt";
                    const noteColor =
                        state === "done" ? "text-accent" : state === "current" ? "text-accent-strong" : "text-soft";

                    const infoCard = (
                        <div className="inline-block rounded-2xl border border-line-soft bg-surface px-3.5 py-2 shadow-[0_6px_16px_var(--shadow)]">
                            <div className="text-sm font-extrabold text-ink">Level {level}</div>
                            <div className={`text-xs font-semibold ${noteColor}`}>{note}</div>
                        </div>
                    );

                    return (
                        <li
                            key={level}
                            data-restagger
                            className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-3"
                        >
                            {/* Verbindungslinie zum vorherigen Level (Pfad-Spine) */}
                            {index > 0 && (
                                <span
                                    aria-hidden="true"
                                    className={`absolute left-1/2 -top-8 h-8 w-1.5 -translate-x-1/2 rounded-full
                                        ${unlocked ? "bg-accent/50" : "border-l-2 border-dashed border-line-soft bg-transparent"}`}
                                />
                            )}

                            {/* Info-Karte links (für Knoten auf der linken Seite) */}
                            <div className="justify-self-end text-right">{side === "left" && infoCard}</div>

                            {/* Level-Knoten */}
                            <button
                                disabled={!unlocked}
                                onClick={() => navigate('/task', { state: { level, language, topic: effectiveTopic } })}
                                className={`relative z-10 flex h-[88px] w-[88px] items-center justify-center rounded-full
                                    border-2 text-2xl font-extrabold transition ${nodeClasses}`}
                            >
                                {state === "done" ? "✓" : state === "locked" ? "🔒" : level}
                            </button>

                            {/* Info-Karte rechts (für Knoten auf der rechten Seite) */}
                            <div className="justify-self-start text-left">{side === "right" && infoCard}</div>
                        </li>
                    );
                })}
            </ul>

            <TabBar />
        </div>
    );
}

export default Home;
