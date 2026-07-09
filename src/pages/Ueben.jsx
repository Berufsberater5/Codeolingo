import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import TabBar from "@/components/TabBar.jsx";
import { getPracticeTasks, removePracticeTask } from "@/utils/practice.js";
import { useReveal } from "@/lib/animations.js";

function Ueben() {
    const navigate = useNavigate();
    // Liste im State halten, damit sie sich nach dem Löschen aktualisiert.
    const [tasks, setTasks] = useState(() => getPracticeTasks());

    const scope = useReveal();

    function openTask(practiceTask) {
        navigate('/task', { state: { practiceTask } });
    }

    function deleteTask(id) {
        if (!window.confirm("Diese Übungsaufgabe wirklich löschen?")) return;
        removePracticeTask(id);
        setTasks(getPracticeTasks());
    }

    return (
        <div ref={scope} className="flex min-h-screen flex-col items-center gap-6 px-4 pb-[130px]">
            <header
                className="mt-6 flex w-full max-w-[1000px] flex-wrap items-center justify-between gap-[18px]
                    rounded-[22px] bg-glass px-[22px] py-[18px] shadow-[0_12px_28px_var(--shadow)]"
            >
                <Link to={'/'} className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-ink-strong">
                    Codeolingo <span className="text-accent">AI</span>
                </Link>
                <span className="font-semibold text-muted">Üben</span>
            </header>

            <div className="flex w-full max-w-[760px] flex-col gap-[18px]">
                <h1 data-reveal className="m-0 text-[1.6rem] font-extrabold text-ink">Üben</h1>
                <p data-reveal className="m-0 text-[1.05rem] leading-relaxed text-muted">
                    Hier findest du Aufgaben, die du beim ersten Versuch nicht
                    geschafft hast. Übe sie, bis du sie sicher kannst.
                </p>

                {tasks.length === 0 ? (
                    <div data-reveal className="co-card text-center leading-relaxed text-soft">
                        🎉 Super! Aktuell hast du keine offenen Übungsaufgaben.
                    </div>
                ) : (
                    <ul className="m-0 flex list-none flex-col gap-3 p-0">
                        {tasks.map((t) => (
                            <li key={t.id} data-reveal className="flex items-stretch gap-2.5">
                                <button
                                    onClick={() => openTask(t)}
                                    className="flex flex-1 cursor-pointer items-center gap-3 rounded-2xl border
                                        border-line-soft bg-surface px-[18px] py-4 text-left shadow-[0_6px_16px_var(--shadow)]
                                        transition hover:-translate-y-px hover:border-accent
                                        hover:shadow-[0_10px_22px_rgba(66,103,255,0.14)]"
                                >
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-xs font-bold tracking-wide text-accent">
                                            {t.topic} · Level {t.level} · {t.language}
                                        </span>
                                        <span className="mt-1 block font-semibold leading-snug text-ink">{t.task}</span>
                                    </span>
                                    <span className="text-2xl text-soft" aria-hidden="true">›</span>
                                </button>
                                <button
                                    onClick={() => deleteTask(t.id)}
                                    aria-label="Aufgabe löschen"
                                    title="Aufgabe löschen"
                                    className="w-[52px] shrink-0 cursor-pointer rounded-2xl border border-line-soft
                                        bg-surface text-[1.2rem] text-red-500 shadow-[0_6px_16px_var(--shadow)]
                                        transition hover:-translate-y-px hover:border-red-400 hover:bg-red-500/10"
                                >
                                    🗑
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <TabBar />
        </div>
    );
}

export default Ueben;
