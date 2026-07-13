import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import TabBar from "@/components/TabBar.jsx";
import { getStatsSummary } from "@/utils/stats.js";
import { useReveal, animateWidth } from "@/lib/animations.js";

// Kleine Kennzahl-Kachel (Wert groß, Label darunter).
function StatTile({ value, label, accent = false }) {
    return (
        <div data-reveal className="co-card flex flex-col items-center gap-1 text-center">
            <span
                className={`text-[1.9rem] font-extrabold leading-none ${
                    accent ? "text-accent" : "text-ink"
                }`}
            >
                {value}
            </span>
            <span className="text-[0.85rem] font-semibold text-muted">{label}</span>
        </div>
    );
}

function Lernstatistiken() {
    const scope = useReveal();
    const [stats] = useState(() => getStatsSummary());
    const xpRef = useRef(null);

    // XP-Balken beim Öffnen animiert füllen (gleiches Muster wie Einstellungen).
    useEffect(() => {
        animateWidth(xpRef.current, stats.progress);
    }, [stats.progress]);

    const practiceLabels = { standard: "Standard", gap: "Lückentext", error: "Fehler finden" };

    return (
        <div ref={scope} className="flex min-h-screen flex-col items-center gap-6 px-4 pb-[130px]">
            <header
                className="mt-6 flex w-full max-w-[1000px] flex-wrap items-center justify-between gap-[18px]
                    co-header rounded-[22px] px-[22px] py-[18px]"
            >
                <Link to={"/"} className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-ink-strong">
                    Codeolingo <span className="text-accent">AI</span>
                </Link>
                <span className="font-semibold text-muted">Statistik</span>
            </header>

            <div className="flex w-full max-w-[760px] flex-col gap-[18px]">
                <h1 data-reveal className="m-0 text-[1.6rem] font-extrabold text-ink">
                    Deine Statistik
                </h1>
                <p data-reveal className="m-0 text-[1.05rem] leading-relaxed text-muted">
                    Dein Lernstand auf einen Blick – für {stats.language}.
                </p>

                {/* Kennzahl-Kacheln */}
                <div className="grid grid-cols-2 gap-[18px] sm:grid-cols-4">
                    <StatTile value={stats.level} label="Level" accent />
                    <StatTile value={stats.totalXp} label="Gesamt-XP" />
                    <StatTile value={stats.tasksDone} label="Aufgaben gelöst" />
                    <StatTile value={`${stats.streak} 🔥`} label="Streak (Tage)" />
                </div>

                {/* XP-Fortschritt im aktuellen Level */}
                <div data-reveal className="co-card">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h2 className="text-[1.15rem] font-bold text-accent-strong">
                            Fortschritt zu Level {stats.level + 1}
                        </h2>
                        <span className="shrink-0 rounded-full bg-accent px-3.5 py-1.5 text-sm font-extrabold text-white">
                            Level {stats.level}
                        </span>
                    </div>
                    <div className="mt-3.5 h-4 w-full overflow-hidden rounded-full bg-surface-3">
                        <div
                            ref={xpRef}
                            style={{
                                width: `${stats.progress}%`,
                                background: "linear-gradient(90deg, var(--accent), var(--accent-strong))",
                            }}
                            className="h-full rounded-full"
                        />
                    </div>
                    <div className="mt-2 text-[0.9rem] font-semibold text-muted">
                        {stats.xpIntoLevel} / {stats.xpForLevel} XP
                    </div>
                </div>

                {/* Fortschritt pro Thema */}
                <div data-reveal className="co-card">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h2 className="text-[1.15rem] font-bold text-accent-strong">Themen</h2>
                        <span className="text-[0.9rem] font-semibold text-muted">
                            {stats.levelsCompleted} / {stats.levelsPossible} Level · {stats.topicsMastered}{" "}
                            gemeistert
                        </span>
                    </div>

                    <ul className="mt-3.5 flex list-none flex-col gap-3 p-0">
                        {stats.perTopic.map((t) => (
                            <li key={t.topic}>
                                <div className="mb-1 flex items-center justify-between gap-3 text-[0.92rem]">
                                    <span className="font-semibold text-ink">
                                        {t.topic} {t.mastered && "✓"}
                                    </span>
                                    <span className="font-semibold text-muted">
                                        {t.completed} / {t.total}
                                    </span>
                                </div>
                                <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-3">
                                    <div
                                        style={{
                                            width: `${t.percent}%`,
                                            background:
                                                "linear-gradient(90deg, var(--accent), var(--accent-strong))",
                                        }}
                                        className="h-full rounded-full"
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Übungsaufgaben */}
                <div data-reveal className="co-card">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h2 className="text-[1.15rem] font-bold text-accent-strong">Übungsaufgaben</h2>
                        <Link to="/ueben" className="text-[0.9rem] font-semibold text-accent hover:underline">
                            Zum Üben →
                        </Link>
                    </div>

                    {stats.practiceTotal === 0 ? (
                        <p className="mt-2 leading-relaxed text-soft">
                            🎉 Keine offenen Übungsaufgaben.
                        </p>
                    ) : (
                        <>
                            <p className="mt-2 leading-relaxed text-muted">
                                {stats.practiceTotal} offene{" "}
                                {stats.practiceTotal === 1 ? "Aufgabe" : "Aufgaben"} zum Wiederholen.
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {Object.entries(stats.practiceByType)
                                    .filter(([, count]) => count > 0)
                                    .map(([type, count]) => (
                                        <span key={type} className="co-chip bg-surface-3 text-muted">
                                            {practiceLabels[type] || type}: {count}
                                        </span>
                                    ))}
                            </div>
                        </>
                    )}
                </div>
            </div>

            <TabBar />
        </div>
    );
}

export default Lernstatistiken;
