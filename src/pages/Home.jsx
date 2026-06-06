import {Link, useLocation} from "react-router-dom";

import LevelButton from "../components/LevelButton.jsx";
import  style from './Home.module.css';
import {useState} from "react";

const levels = [1, 2, 3, 4, 5];

function Home() {
    const topics = ["","Variablen", "Schleifen", "Funktionen", "Objekte", "Arrays"];
    const location = useLocation();
    const language = location.state?.language ?? "JavaScript";

    const [currentTopic, setCurrentTopic] = useState("noch nicht ausgewählt");

    function updateCurrentTopic (event){
        const c = event.target.value;
        if (c === topics[0]) {
            setCurrentTopic("noch nicht ausgewählt");
        } else {
            setCurrentTopic(c)
        }
    }

    return (

        <div className={style.homeContainer}>
            <header className={style.homeHeader}>
                <Link to={'/'} className={style.homepageHeaderLogo}>Codeolingo <span className={style.HomepageAiLogo}> AI</span></Link>
                <div className={style.homeTopicContainer}>
                    <label htmlFor="homeTopicSelect" className={style.homeTopicLabel}>Thema:</label>
                    <select className={style.homeTopicSelect} onChange={updateCurrentTopic}>
                        {topics.map((topic) => (
                            <option value={topic} key={topic}>
                                {topic}
                            </option>
                        ))}
                    </select>
                </div>
            </header>
            <p className={style.homeDescription}>
               Lerne Programmieren mit der Programmiersprache {language}.
                <p>Das Aktuelle Theme ist {currentTopic}</p>
            </p>

            <div className={style.homeLevels}>
                {levels.map((level) => (
                    <LevelButton key={level} id={level} language={language} className={style.levelButton} />
                ))}
            </div>
            <div className={style.homeTabber}>
                <button className={style.homeTabberButton}>Home</button>
                <button className={style.homeTabberButton}>Lernen</button>
                <button className={style.homeTabberButton}>Üben</button>
                <button className={style.homeTabberButton}>Einstellungen</button>
            </div>
        </div>
    );
}

export default Home;