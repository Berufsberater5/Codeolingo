// =============================================================
//  Einfache Einstellungen (im localStorage gespeichert)
// =============================================================
//
// Speichert z. B. die zuletzt gewählte Programmiersprache, damit sie
// auf allen Seiten (Home, Lernen, ...) verfügbar ist – auch nach dem
// Wechsel über die untere Tab-Leiste, wo kein Navigations-State mitgeht.

const LANGUAGE_KEY = "codeolingo:language";

export function getLanguage() {
    try {
        return localStorage.getItem(LANGUAGE_KEY) || "JavaScript";
    } catch {
        return "JavaScript";
    }
}

export function setLanguage(language) {
    try {
        localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
        // localStorage nicht verfügbar – ignorieren.
    }
}
