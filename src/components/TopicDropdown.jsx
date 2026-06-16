import { useEffect, useRef, useState } from "react";
import style from "./TopicDropdown.module.css";

// Eigenes (nicht-natives) Dropdown – sieht schöner aus als <select>
// und folgt dem gleichen Muster wie das Dropdown auf der Start-Seite.
function TopicDropdown({ label, options, value, placeholder = "Bitte wählen", onChange }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const hasValue = value && value !== placeholder;

    useEffect(() => {
        function handleOutsideClick(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    function toggleDropdown() {
        setIsOpen((previous) => !previous);
    }

    function selectOption(option) {
        onChange(option);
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
        <div className={style.wrapper}>
            {label && <span className={style.label}>{label}</span>}
            <div className={style.dropdown} ref={dropdownRef}>
                <button
                    type="button"
                    className={`${style.trigger} ${isOpen ? style.isOpen : ""} ${hasValue ? "" : style.placeholder}`}
                    onClick={toggleDropdown}
                    onKeyDown={handleTriggerKeyDown}
                    aria-haspopup="listbox"
                    aria-expanded={isOpen}
                >
                    <span>{hasValue ? value : placeholder}</span>
                    <span className={style.chevron} aria-hidden="true">▾</span>
                </button>

                {isOpen && (
                    <ul className={style.menu} role="listbox">
                        {options.map((option) => (
                            <li key={option}>
                                <button
                                    type="button"
                                    className={`${style.item} ${option === value ? style.itemActive : ""}`}
                                    onClick={() => selectOption(option)}
                                    role="option"
                                    aria-selected={option === value}
                                >
                                    {option}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default TopicDropdown;
