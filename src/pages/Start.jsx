import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { setLanguage, setExtraTopics as persistExtraTopics } from "../utils/settings.js";
import { checkLanguage } from "../api/openai.js";
import style from './Start.module.css';

const languages = ["JavaScript", "Python", "Java", "C#"];

function Start() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
    const [customLanguage, setCustomLanguage] = useState("");
    // Besondere Themen der gewählten Sprache (für das Dropdown im Hauptmenü).
    const [extraTopics, setExtraTopics] = useState([]);
    // Für welche Sprache die extraTopics gelten – verhindert doppelte Abrufe.
    const [topicsForLanguage, setTopicsForLanguage] = useState(null);
    const [checking, setChecking] = useState(false);
    const [checkError, setCheckError] = useState(null);
    const [starting, setStarting] = useState(false);
    const dropdownRef = useRef(null);

    const navigate = useNavigate();

    useEffect(() => {
        function handleOutsideClick(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            //test
        };
    }, []);

    function toggleDropdown() {
        setIsOpen((previous) => !previous);
    }

    // Eine der fest vorgegebenen Sprachen wählen. Die besonderen Themen
    // werden erst beim Klick auf "Start" geholt (siehe handleStart).
    function selectLanguage(language) {
        setSelectedLanguage(language);
        setExtraTopics([]);
        setTopicsForLanguage(null);
        setCheckError(null);
        setIsOpen(false);
    }

    // Übernimmt eine selbst eingegebene Sprache: prüft per KI, ob es eine
    // echte Programmiersprache ist, und holt deren besondere Themen.
    async function applyCustomLanguage() {
        const value = customLanguage.trim();
        if (!value || checking) return;

        setChecking(true);
        setCheckError(null);
        try {
            const result = await checkLanguage(value);
            if (!result.isLanguage) {
                setCheckError(`„${value}" ist keine bekannte Programmiersprache.`);
                return;
            }
            const canonical = result.canonicalName || value;
            setSelectedLanguage(canonical);
            setExtraTopics(Array.isArray(result.specialTopics) ? result.specialTopics : []);
            setTopicsForLanguage(canonical);
            setCustomLanguage("");
            setIsOpen(false);
        } catch (err) {
            console.error(err);
            setCheckError("Prüfung fehlgeschlagen. Bitte erneut versuchen.");
        } finally {
            setChecking(false);
        }
    }

    function handleCustomKeyDown(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            applyCustomLanguage();
        }

        if (event.key === "Escape") {
            setIsOpen(false);
        }
    }

    function handleTriggerKeyDown(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleDropdown();
        }

        if (event.key === "Escape") {
            setIsOpen(false);
        }
    }

    // "Start": Sprache merken und ins Hauptmenü wechseln. Falls die
    // besonderen Themen für diese Sprache noch nicht geholt wurden
    // (z. B. eine der Standard-Sprachen), werden sie hier per KI abgerufen.
    async function handleStart() {
        if (starting) return;
        setLanguage(selectedLanguage);

        let topics = extraTopics;
        if (topicsForLanguage !== selectedLanguage) {
            setStarting(true);
            try {
                const result = await checkLanguage(selectedLanguage);
                topics = Array.isArray(result.specialTopics) ? result.specialTopics : [];
            } catch (err) {
                console.error(err);
                topics = []; // Bei Fehler einfach ohne besondere Themen weiter.
            } finally {
                setStarting(false);
            }
        }

        // Themen dauerhaft speichern, damit sie auch beim Wechsel über die
        // Tab-Leiste (ohne Navigations-State) im Home-Dropdown bleiben.
        persistExtraTopics(topics);
        navigate('/home', { state: { language: selectedLanguage, extraTopics: topics } });
    }

    return (
        <div className={style.startpageContainer}>
            <div className={style.startpageHeadline}>Codeolingo <span className={style.startpageAi}>AI</span></div>
            <div className={style.startpageDropdownContainer}>
                <span className={style.startpageDropdownLabel}>Programmiersprache:</span>
                <div className={style.startpageDropdown} ref={dropdownRef}>
                    <button
                        type="button"
                        className={`${style.startpageDropdownTrigger} ${isOpen ? style.isOpen : ''}`}
                        onClick={toggleDropdown}
                        onKeyDown={handleTriggerKeyDown}
                    >
                        {selectedLanguage}
                    </button>

                    {isOpen && (
                        <ul className={style.startpageDropdownMenu} role="listbox">
                            {languages.map((language) => (
                                <li key={language}>
                                    <button
                                        type="button"
                                        className={style.startpageDropdownItem}
                                        onClick={() => selectLanguage(language)}
                                    >
                                        {language}
                                    </button>
                                </li>
                            ))}

                            <li className={style.startpageDropdownDivider} aria-hidden="true" />

                            <li className={style.startpageCustomRow}>
                                <input
                                    type="text"
                                    className={style.startpageCustomInput}
                                    placeholder="Andere Sprache…"
                                    value={customLanguage}
                                    onChange={(event) => setCustomLanguage(event.target.value)}
                                    onKeyDown={handleCustomKeyDown}
                                    disabled={checking}
                                    aria-label="Andere Programmiersprache eingeben"
                                />
                                <button
                                    type="button"
                                    className={style.startpageCustomButton}
                                    onClick={applyCustomLanguage}
                                    disabled={!customLanguage.trim() || checking}
                                >
                                    {checking ? "…" : "OK"}
                                </button>
                            </li>

                            {checking && (
                                <li className={style.startpageCustomHint}>Sprache wird geprüft…</li>
                            )}
                            {checkError && (
                                <li className={style.startpageCustomError}>{checkError}</li>
                            )}
                        </ul>
                    )}
                </div>
            </div>
            <button
                className={style.startpageButton}
                onClick={handleStart}
                disabled={starting}
            >
                {starting ? "Themen werden geladen…" : "Start"}
            </button>
        </div>
    );
}
export default Start;