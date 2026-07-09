import { useEffect, useRef, useState } from "react";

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
        <div className="flex items-center gap-3 max-sm:w-full max-sm:max-w-[340px] max-sm:flex-col max-sm:items-stretch">
            {label && (
                <span className="font-semibold whitespace-nowrap text-muted">{label}</span>
            )}
            <div className="relative max-sm:w-full" ref={dropdownRef}>
                <button
                    type="button"
                    onClick={toggleDropdown}
                    onKeyDown={handleTriggerKeyDown}
                    aria-haspopup="listbox"
                    aria-expanded={isOpen}
                    className={`flex min-w-[220px] items-center justify-between gap-3 rounded-xl border
                        bg-surface px-4 py-3 text-base font-semibold transition max-sm:w-full max-sm:min-w-0
                        ${isOpen ? "border-accent shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_18%,transparent)]" : "border-line-soft hover:border-accent"}
                        ${hasValue ? "text-ink" : "font-medium text-soft"}`}
                >
                    <span>{hasValue ? value : placeholder}</span>
                    <span
                        aria-hidden="true"
                        className={`text-sm text-accent transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    >
                        ▾
                    </span>
                </button>

                {isOpen && (
                    <ul
                        role="listbox"
                        className="absolute inset-x-0 top-[calc(100%+6px)] z-50 m-0 list-none rounded-xl
                            border border-line-soft bg-surface p-1.5 shadow-[0_14px_32px_var(--shadow)]"
                    >
                        {options.map((option) => (
                            <li key={option}>
                                <button
                                    type="button"
                                    onClick={() => selectOption(option)}
                                    role="option"
                                    aria-selected={option === value}
                                    className={`w-full rounded-lg px-3 py-2.5 text-left text-[0.98rem] transition
                                        ${option === value
                                            ? "bg-accent font-bold text-white"
                                            : "font-medium text-ink hover:bg-accent/10 hover:text-accent"}`}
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
