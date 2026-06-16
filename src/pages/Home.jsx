import {Link, useLocation, useNavigate} from "react-router-dom";

import LevelButton from "../components/LevelButton.jsx";
import TopicDropdown from "../components/TopicDropdown.jsx";
import TabBar from "../components/TabBar.jsx";
import  style from './Home.module.css';
import {useState} from "react";
import { isLevelUnlocked } from "../utils/progress.js";
import { getLanguage } from "../utils/settings.js";
import { BASE_TOPICS } from "../data/exampleTasks.js";

const levels = [1, 2, 3, 4, 5];
const topics = BASE_TOPICS;

function Home() {
    const location = useLocation();
    const language = location.state?.language ?? getLanguage();

    // Besondere Themen der gewählten Sprache (von der Startseite mitgegeben).
    // Sind keine vorhanden, bleibt die Liste bei den Standard-Themen.
    const extraTopics = location.state?.extraTopics ?? [];
    const allTopics = [...topics, ...extraTopics.filter((t) => !topics.includes(t))];

    const navigate = useNavigate();
    // Standardmäßig ist das erste Thema "Variablen" ausgewählt.
    const [currentTopic, setCurrentTopic] = useState(topics[0]);
    const effectiveTopic = currentTopic;

    return (
        <div className={style.homeContainer}>
            <header className={style.homeHeader}>
                <Link to={'/'} className={style.homepageHeaderLogo}>Codeolingo <span className={style.HomepageAiLogo}> AI</span></Link>
                <TopicDropdown
                    label="Thema:"
                    options={allTopics}
                    value={currentTopic}
                    placeholder="Thema wählen"
                    onChange={setCurrentTopic}
                />
            </header>
            <p className={style.homeDescription}>
               Lerne Programmieren mit der Programmiersprache {language}.
                <p>Das Aktuelle Theme ist {currentTopic}</p>
            </p>

            <div className={style.homeLevels}>
                {levels.map((level) => {
                    const unlocked = isLevelUnlocked(effectiveTopic, level);
                    return (
                        <LevelButton
                            key={level}
                            id={level}
                            disabled={!unlocked}
                            className={`${style.levelButton} ${!unlocked ? style.levelButtonLocked : ''}`}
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