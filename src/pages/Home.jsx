import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

import LevelButton from "@/components/LevelButton.jsx";
import TopicDropdown from "@/components/TopicDropdown.jsx";
import TabBar from "@/components/TabBar.jsx";
import { isLevelUnlocked } from "@/utils/progress.js";
import { getLanguage, getExtraTopics } from "@/utils/settings.js";
import { BASE_TOPICS } from "@/data/exampleTasks.js";
import { useReveal } from "@/lib/animations.js";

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
    const [currentTopic, setCurrentTopic] = useState(topics[0]);
    const effectiveTopic = currentTopic;

    const scope = useReveal(currentTopic);

    return (
        <div
            ref={scope}
            className="flex min-h-screen flex-col items-center gap-6 pb-[120px]"
        >
            <header
                className="flex w-full max-w-[1000px] flex-wrap items-center justify-between gap-[18px]
                    rounded-[22px] bg-glass px-[22px] py-[18px] shadow-[0_12px_28px_var(--shadow)]"
            >
                <Link to={'/'} className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-ink-strong">
                    Codeolingo <span className="text-accent">AI</span>
                </Link>
                <TopicDropdown
                    label="Thema:"
                    options={allTopics}
                    value={currentTopic}
                    placeholder="Thema wählen"
                    onChange={setCurrentTopic}
                />
            </header>

            <p data-reveal className="m-0 max-w-[760px] text-center text-[1.15rem] leading-relaxed text-muted">
                Lerne Programmieren mit der Programmiersprache {language}.
                <span className="mt-1 block">Das aktuelle Thema ist {currentTopic}</span>
            </p>

            <div className="flex w-full flex-col items-center gap-[50px]">
                {levels.map((level) => {
                    const unlocked = isLevelUnlocked(effectiveTopic, level);
                    return (
                        <LevelButton
                            key={level}
                            id={level}
                            disabled={!unlocked}
                            data-restagger
                            className={`h-[100px] w-[100px] rounded-full border text-2xl font-extrabold transition
                                ${unlocked
                                    ? "cursor-pointer border-line bg-surface-2 text-ink shadow-[0_10px_24px_var(--shadow)] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(66,103,255,0.16)]"
                                    : "cursor-not-allowed border-line-soft bg-surface-3 text-soft opacity-70"}`}
                            onClick={() => navigate('/task', { state: { level, language, topic: effectiveTopic } })}
                        />
                    );
                })}
            </div>
            <TabBar />
        </div>
    );
}

export default Home;
