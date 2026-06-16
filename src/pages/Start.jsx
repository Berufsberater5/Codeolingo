import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { setLanguage } from "../utils/settings.js";
import style from './Start.module.css';

const languages = ["JavaScript", "Python", "Java", "C#"];

function Start() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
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
        };
    }, []);

    function toggleDropdown() {
        setIsOpen((previous) => !previous);
    }

    function selectLanguage(language) {
        setSelectedLanguage(language);
        setIsOpen(false);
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
                        </ul>
                    )}
                </div>
            </div>
            <button
                className={style.startpageButton}
                onClick={() => {
                    setLanguage(selectedLanguage);
                    navigate('/home', { state: { language: selectedLanguage } });
                }}
            >
                Start
            </button>
        </div>
    );
}
export default Start;