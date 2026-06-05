import { useEffect, useRef, useState } from "react";

const languages = ["JavaScript", "Python", "Java", "C#"];

function Startpage() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
    const dropdownRef = useRef(null);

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
        <div className="startpage-container">
            <div className="startpage-headline">Codeolingo <span className="startpage-ai">AI</span></div>
            <div className="startpage-dropdownContainer">
                <span className="startpage-dropdownLabel">Programmiersprache:</span>
                <div className="startpage-dropdown" ref={dropdownRef}>
                    <button
                        type="button"
                        className={`startpage-dropdownTrigger ${isOpen ? "is-open" : ""}`}
                        onClick={toggleDropdown}
                        onKeyDown={handleTriggerKeyDown}
                    >
                        {selectedLanguage}
                    </button>

                    {isOpen && (
                        <ul className="startpage-dropdownMenu" role="listbox">
                            {languages.map((language) => (
                                <li key={language}>
                                    <button
                                        type="button"
                                        className="startpage-dropdownItem"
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
            <button className="startpage-button">Start</button>
        </div>
    );
}
export default Startpage;