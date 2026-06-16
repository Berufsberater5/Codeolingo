import { useState } from "react";
import { Link } from "react-router-dom";

import TabBar from "../components/TabBar.jsx";
import TopicDropdown from "../components/TopicDropdown.jsx";
import { getLanguageInfo, languageInfo } from "../data/languageInfo.js";
import { getLanguage } from "../utils/settings.js";
import style from "../styles/page.module.css";

const availableLanguages = Object.keys(languageInfo);

function Lernen() {
    // Standardmäßig die zuletzt gewählte Sprache; hier auch umschaltbar.
    const [language, setLanguage] = useState(getLanguage());
    const info = getLanguageInfo(language);

    return (
        <div className={style.container}>
            <header className={style.header}>
                <Link to={'/'} className={style.logo}>
                    Codeolingo <span className={style.logoAi}>AI</span>
                </Link>
                <TopicDropdown
                    label="Sprache:"
                    options={availableLanguages}
                    value={language}
                    onChange={setLanguage}
                />
            </header>

            <div className={style.content}>
                <h1 className={style.pageTitle}>Lernen – {language}</h1>
                <p className={style.pageIntro}>{info.intro}</p>

                {info.sections.map((section) => (
                    <div className={style.card} key={section.title}>
                        <h2 className={style.cardTitle}>{section.title}</h2>
                        <p className={style.cardText}>{section.text}</p>
                        {section.code && <pre className={style.code}>{section.code}</pre>}
                    </div>
                ))}
            </div>

            <TabBar />
        </div>
    );
}

export default Lernen;
