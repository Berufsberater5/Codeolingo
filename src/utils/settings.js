// =============================================================
//  Einfache Einstellungen (im localStorage gespeichert)
// =============================================================
//
// Speichert z. B. die zuletzt gewählte Programmiersprache, damit sie
// auf allen Seiten (Home, Lernen, ...) verfügbar ist – auch nach dem
// Wechsel über die untere Tab-Leiste, wo kein Navigations-State mitgeht.

const LANGUAGE_KEY = "codeolingo:language";
const EXTRA_TOPICS_KEY = "codeolingo:extraTopics";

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

// Besondere Themen der gewählten Sprache. Werden gespeichert, damit sie
// auch beim Wechsel über die Tab-Leiste (ohne Navigations-State) im
// Home-Dropdown erhalten bleiben.
export function getExtraTopics() {
    try {
        return JSON.parse(localStorage.getItem(EXTRA_TOPICS_KEY)) || [];
    } catch {
        return [];
    }
}

export function setExtraTopics(topics) {
    try {
        localStorage.setItem(EXTRA_TOPICS_KEY, JSON.stringify(topics ?? []));
    } catch {
        // localStorage nicht verfügbar – ignorieren.
    }
}
