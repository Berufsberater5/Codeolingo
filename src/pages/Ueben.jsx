import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import TabBar from "../components/TabBar.jsx";
import { getPracticeTasks, removePracticeTask } from "../utils/practice.js";
import style from "../styles/page.module.css";
import ownStyle from "./Ueben.module.css";

function Ueben() {
    const navigate = useNavigate();
    // Liste im State halten, damit sie sich nach dem Löschen aktualisiert.
    const [tasks, setTasks] = useState(() => getPracticeTasks());

    function openTask(practiceTask) {
        // Öffnet die Task-Seite mit genau dieser Aufgabe. Der Check läuft
        // dort wie gewohnt über die KI.
        navigate('/task', { state: { practiceTask } });
    }

    // Löscht eine Übungsaufgabe (nach kurzer Rückfrage) und aktualisiert die Liste.
    function deleteTask(id) {
        if (!window.confirm("Diese Übungsaufgabe wirklich löschen?")) return;
        removePracticeTask(id);
        setTasks(getPracticeTasks());
    }

    return (
        <div className={style.container}>
            <header className={style.header}>
                <Link to={'/'} className={style.logo}>
                    Codeolingo <span className={style.logoAi}>AI</span>
                </Link>
                <span className={style.headerMeta}>Üben</span>
            </header>

            <div className={style.content}>
                <h1 className={style.pageTitle}>Üben</h1>
                <p className={style.pageIntro}>
                    Hier findest du Aufgaben, die du beim ersten Versuch nicht
                    geschafft hast. Übe sie, bis du sie sicher kannst.
                </p>

                {tasks.length === 0 ? (
                    <div className={`${style.card} ${style.placeholder}`}>
                        🎉 Super! Aktuell hast du keine offenen Übungsaufgaben.
                    </div>
                ) : (
                    <ul className={ownStyle.list}>
                        {tasks.map((t) => (
                            <li key={t.id} className={ownStyle.row}>
                                <button
                                    className={ownStyle.item}
                                    onClick={() => openTask(t)}
                                >
                                    <span className={ownStyle.itemMeta}>
                                        {t.topic} · Level {t.level} · {t.language}
                                    </span>
                                    <span className={ownStyle.itemTask}>{t.task}</span>
                                    <span className={ownStyle.itemArrow} aria-hidden="true">›</span>
                                </button>
                                <button
                                    className={ownStyle.deleteButton}
                                    onClick={() => deleteTask(t.id)}
                                    aria-label="Aufgabe löschen"
                                    title="Aufgabe löschen"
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
