import { Link } from "react-router-dom";

import TabBar from "../components/TabBar.jsx";
import style from "../styles/page.module.css";

function Einstellungen() {
    return (
        <div className={style.container}>
            <header className={style.header}>
                <Link to={'/'} className={style.logo}>
                    Codeolingo <span className={style.logoAi}>AI</span>
                </Link>
                <span className={style.headerMeta}>Einstellungen</span>
            </header>

            <div className={style.content}>
                <h1 className={style.pageTitle}>Einstellungen</h1>
                <p className={style.pageIntro}>
                    Hier kannst du später Einstellungen anpassen. Diese Seite ist
                    aktuell nur ein Platzhalter.
                </p>

                <div className={style.card}>
                    <h2 className={style.cardTitle}>Sprache</h2>
                    <p className={style.cardText}>Platzhalter – noch keine Funktion.</p>
                </div>
                <div className={style.card}>
                    <h2 className={style.cardTitle}>Benachrichtigungen</h2>
                    <p className={style.cardText}>Platzhalter – noch keine Funktion.</p>
                </div>
                <div className={style.card}>
                    <h2 className={style.cardTitle}>Konto</h2>
                    <p className={style.cardText}>Platzhalter – noch keine Funktion.</p>
                </div>
            </div>

            <TabBar />
        </div>
    );
}

export default Einstellungen;
