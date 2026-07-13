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
import { BASE_TOPICS, LEVELS } from "@/data/exampleTasks.js";
import { useReveal, animateWidth } from "@/lib/animations.js";

const levels = LEVELS;
const topics = BASE_TOPICS;

// --- Layout des geschwungenen Lernpfads (Snake, links <-> rechts) ---
const NODE = 76;            // Durchmesser eines Level-Knotens (px)
const V_GAP = 168;          // vertikaler Abstand zweier Knotenmittelpunkte
const PATH_W = 288;         // feste Breite des Pfad-Bereichs (passt auf 320px-Screens)
const CX = PATH_W / 2;      // horizontale Mitte
const AMP = 74;             // seitlicher Ausschlag der Schlangenlinie
const TOP = NODE / 2 + 10;  // Abstand oben bis zum ersten Knotenmittelpunkt

// Mittelpunkt eines Knotens anhand seines Index im Pfad. sin() sorgt für das
// sanfte Hin- und Herpendeln von links nach rechts.
function nodeCenter(index) {
    return {
        x: CX + Math.sin(index * 0.9) * AMP,
        y: TOP + index * V_GAP,
    };
}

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
                className="relative z-30 mt-6 flex w-full max-w-[1000px] flex-wrap items-center justify-between gap-[18px]
                    co-header rounded-[22px] px-[22px] py-[18px]"
            >
                <Link to={'/'} className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-ink-strong">
                    Codeolingo <span className="text-accent">AI</span>
                </Link>

                {/* Kompakte Fortschritts-Anzeige (Level · Streak · XP) – bewusst
                    oben in der Kopfleiste, damit die zentrale Spalte ganz dem
                    Lernpfad gehört und die XP-Leiste nicht im Weg ist. */}
                <div className="flex flex-wrap items-center gap-2.5">
                    <div
                        style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-strong))" }}
                        className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-white
                            shadow-[0_6px_14px_-4px_var(--accent)]"
                        title={`Level ${levelInfo.level}`}
                    >
                        <span className="text-[0.6rem] font-bold uppercase tracking-wide opacity-85">Lv</span>
                        <span className="text-sm font-extrabold leading-none">{levelInfo.level}</span>
                    </div>

                    <div
                        style={{ background: "linear-gradient(135deg, #fb923c, #ef4444)" }}
                        className="flex items-center gap-1 rounded-full px-3 py-1.5 text-white
                            shadow-[0_6px_14px_-4px_rgba(239,68,68,0.6)]"
                        title={streak > 0 ? `${streak} Tage in Folge aktiv` : "Löse heute eine Aufgabe, um deine Serie zu starten"}
                    >
                        <span className="text-sm leading-none">🔥</span>
                        <span className="text-sm font-extrabold leading-none">{streak}</span>
                    </div>

                    <div className="min-w-[128px]" title={`${levelInfo.tasksDone} Aufgaben gelöst`}>
                        <div className="mb-1 flex justify-between text-[0.68rem] font-semibold text-muted">
                            <span>{levelInfo.xpIntoLevel} / {levelInfo.xpForLevel} XP</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-3">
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
                </div>

                <TopicDropdown
                    label="Thema:"
                    options={allTopics}
                    value={currentTopic}
                    placeholder="Thema wählen"
                    onChange={handleTopicChange}
                />
            </header>

            {/* ---------- Lernpfad ---------- */}
            <div data-reveal className="w-full max-w-[760px]">
                <h1 className="m-0 text-[1.4rem] font-extrabold text-ink">Dein Lernpfad</h1>
                <p className="m-0 mt-1 text-muted">
                    Thema: <span className="font-bold text-accent-strong">{currentTopic}</span> · {language}
                </p>
                <p className="m-0 mt-0.5 text-sm font-semibold text-soft">
                    {levelInfo.tasksDone} Aufgaben gelöst · {allTopics.length} Themen ·{" "}
                    <Link to="/statistiken" className="text-accent hover:underline">
                        📊 Statistik
                    </Link>
                </p>
            </div>

            {(() => {
                const centers = levels.map((_, i) => nodeCenter(i));
                const height = TOP + (levels.length - 1) * V_GAP + NODE / 2 + 48;
                const states = levels.map((level) =>
                    completed.includes(level)
                        ? "done"
                        : isLevelUnlocked(effectiveTopic, level)
                            ? "current"
                            : "locked",
                );

                return (
                    <div className="relative" style={{ width: PATH_W, height }}>
                        {/* Geschwungene Weg-Linie (SVG) hinter den Knoten. Jedes
                            Segment leuchtet auf, sobald das folgende Level erreichbar
                            ist – der schon "gegangene" Weg wird so sichtbar. */}
                        <svg
                            className="absolute inset-0"
                            width={PATH_W}
                            height={height}
                            viewBox={`0 0 ${PATH_W} ${height}`}
                            fill="none"
                            aria-hidden="true"
                        >
                            {centers.slice(1).map((b, i) => {
                                const a = centers[i];
                                const my = (a.y + b.y) / 2;
                                const d = `M ${a.x} ${a.y} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`;
                                const lit = states[i + 1] !== "locked";
                                return (
                                    <path
                                        key={i}
                                        d={d}
                                        stroke={lit ? "var(--accent)" : "var(--border-soft)"}
                                        strokeOpacity={lit ? 0.6 : 1}
                                        strokeWidth={lit ? 6 : 3}
                                        strokeLinecap="round"
                                        strokeDasharray={lit ? undefined : "1 11"}
                                    />
                                );
                            })}
                        </svg>

                        {/* Level-Knoten + kleine Status-Pille darunter */}
                        {levels.map((level, index) => {
                            const state = states[index];
                            const { x, y } = centers[index];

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

                            return (
                                <div key={level}>
                                    <button
                                        data-restagger
                                        disabled={state === "locked"}
                                        onClick={() =>
                                            navigate('/task', { state: { level, language, topic: effectiveTopic } })
                                        }
                                        style={{ left: x - NODE / 2, top: y - NODE / 2, width: NODE, height: NODE }}
                                        className={`absolute z-10 flex items-center justify-center rounded-full border-2
                                            text-xl font-extrabold transition ${nodeClasses}`}
                                    >
                                        {state === "done" ? "✓" : state === "locked" ? "🔒" : level}
                                    </button>

                                    <span
                                        style={{ left: x, top: y + NODE / 2 + 8 }}
                                        className="pointer-events-none absolute z-10 flex -translate-x-1/2 items-baseline gap-1.5
                                            whitespace-nowrap rounded-full border border-line-soft bg-surface px-2.5 py-1
                                            shadow-[0_4px_12px_var(--shadow)]"
                                    >
                                        <span className="text-[0.72rem] font-extrabold text-ink">Level {level}</span>
                                        <span className={`text-[0.68rem] font-semibold ${noteColor}`}>{note}</span>
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                );
            })()}

            <TabBar />
        </div>
    );
}

export default Home;
