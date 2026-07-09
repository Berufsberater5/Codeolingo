import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { setLanguage, getCachedTopics, setCachedTopics } from "@/utils/settings.js";
import { checkLanguage } from "@/api/openai.js";
import { useReveal } from "@/lib/animations.js";

const languages = ["JavaScript", "Python", "Java", "C#"];

function Start() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
    const [customLanguage, setCustomLanguage] = useState("");
    const [checking, setChecking] = useState(false);
    const [checkError, setCheckError] = useState(null);
    const [starting, setStarting] = useState(false);
    const dropdownRef = useRef(null);

    const navigate = useNavigate();
    const scope = useReveal();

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

    // Eine der fest vorgegebenen Sprachen wählen. Die besonderen Themen
    // werden erst beim Klick auf "Start" geholt (siehe handleStart).
    function selectLanguage(language) {
        setSelectedLanguage(language);
        setCheckError(null);
        setIsOpen(false);
    }

    // Übernimmt eine selbst eingegebene Sprache: prüft per KI, ob es eine
    // echte Programmiersprache ist, und holt deren besondere Themen.
    async function applyCustomLanguage() {
        const value = customLanguage.trim();
        if (!value || checking) return;

        // Bereits im Cache? Dann ohne KI-Abfrage direkt übernehmen.
        const cached = getCachedTopics(value);
        if (cached !== null) {
            setSelectedLanguage(value);
            setCustomLanguage("");
            setIsOpen(false);
            return;
        }

        setChecking(true);
        setCheckError(null);
        try {
            const result = await checkLanguage(value);
            if (!result.isLanguage) {
                setCheckError(`„${value}" ist keine bekannte Programmiersprache.`);
                return;
            }
            const canonical = result.canonicalName || value;
            const topics = Array.isArray(result.specialTopics) ? result.specialTopics : [];
            setSelectedLanguage(canonical);
            // Themen dieser Sprache dauerhaft cachen -> keine erneute Abfrage.
            setCachedTopics(canonical, topics);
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

    // "Start": Sprache merken und ins Hauptmenü wechseln. Themen zuerst aus
    // dem Cache – nur bei einer noch unbekannten Sprache wird die KI befragt.
    async function handleStart() {
        if (starting) return;
        setLanguage(selectedLanguage);

        let topics = getCachedTopics(selectedLanguage);
        if (topics === null) {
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
            setCachedTopics(selectedLanguage, topics);
        }

        navigate('/home', { state: { language: selectedLanguage, extraTopics: topics } });
    }

    return (
        <div
            ref={scope}
            className="flex min-h-screen flex-col items-center justify-center gap-7 px-4 py-10"
        >
            <div
                data-reveal
                className="text-center text-[clamp(2.5rem,10vw,4.5rem)] font-extrabold text-ink-strong"
            >
                Codeolingo <span className="text-accent">AI</span>
            </div>

            <div
                data-reveal
                className="flex items-center justify-center gap-3 text-lg max-sm:w-full max-sm:flex-col"
            >
                <span className="font-extrabold text-ink">Programmiersprache:</span>
                <div className="relative w-[210px] max-sm:w-full max-sm:max-w-[340px]" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={toggleDropdown}
                        onKeyDown={handleTriggerKeyDown}
                        className={`relative w-full cursor-pointer rounded-2xl bg-surface px-4 py-3 pr-11
                            text-center text-[1.2rem] font-bold text-accent-strong shadow-[0_10px_22px_var(--shadow)]
                            transition ${isOpen ? "ring-2 ring-accent/40" : ""}`}
                    >
                        {selectedLanguage}
                        <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-accent
                                transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        >
                            ▾
                        </span>
                    </button>

                    {isOpen && (
                        <ul
                            role="listbox"
                            className="absolute inset-x-0 top-[calc(100%+8px)] z-50 list-none rounded-2xl
                                bg-surface p-1 shadow-[0_14px_32px_var(--shadow)]"
                        >
                            {languages.map((language) => (
                                <li key={language}>
                                    <button
                                        type="button"
                                        onClick={() => selectLanguage(language)}
                                        className="w-full cursor-pointer rounded-xl p-2 text-center text-base
                                            text-accent-strong transition hover:bg-accent/10 hover:text-accent"
                                    >
                                        {language}
                                    </button>
                                </li>
                            ))}

                            <li className="mx-2 my-1 h-px bg-line-soft" aria-hidden="true" />

                            <li className="flex gap-1.5 p-1">
                                <input
                                    type="text"
                                    className="co-input min-w-0 flex-1 text-[0.95rem]"
                                    placeholder="Andere Sprache…"
                                    value={customLanguage}
                                    onChange={(event) => setCustomLanguage(event.target.value)}
                                    onKeyDown={handleCustomKeyDown}
                                    disabled={checking}
                                    aria-label="Andere Programmiersprache eingeben"
                                />
                                <button
                                    type="button"
                                    onClick={applyCustomLanguage}
                                    disabled={!customLanguage.trim() || checking}
                                    className="cursor-pointer rounded-xl bg-accent px-3.5 py-2 font-bold text-white
                                        transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-55"
                                >
                                    {checking ? "…" : "OK"}
                                </button>
                            </li>

                            {checking && (
                                <li className="px-2 pb-1.5 pt-0.5 text-sm text-muted">
                                    Sprache wird geprüft…
                                </li>
                            )}
                            {checkError && (
                                <li className="px-2 pb-1.5 pt-0.5 text-sm text-red-500">{checkError}</li>
                            )}
                        </ul>
                    )}
                </div>
            </div>

            <button
                data-reveal
                onClick={handleStart}
                disabled={starting}
                className="co-btn-primary h-[60px] w-[220px] text-[1.2rem] max-sm:w-full max-sm:max-w-[340px]"
            >
                {starting ? "Themen werden geladen…" : "Start"}
            </button>
        </div>
    );
}

export default Start;
