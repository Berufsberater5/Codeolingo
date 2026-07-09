// =============================================================
//  Einfache Einstellungen (im localStorage gespeichert)
// =============================================================
//
// Speichert z. B. die zuletzt gewählte Programmiersprache, die besonderen
// Themen JE SPRACHE (als Cache) und das Farbschema (hell/dunkel), damit sie
// auf allen Seiten (Home, Lernen, ...) verfügbar sind – auch nach dem
// Wechsel über die untere Tab-Leiste, wo kein Navigations-State mitgeht.

const LANGUAGE_KEY = "codeolingo:language";
const TOPICS_KEY = "codeolingo:topicsByLanguage";
const THEME_KEY = "codeolingo:theme";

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

// -------------------------------------------------------------
//  Themen-Cache (pro Programmiersprache)
// -------------------------------------------------------------
//
// Die besonderen Themen einer Sprache werden EINMAL per KI geholt und dann
// hier gespeichert, damit sie bei erneutem Start nicht wieder abgefragt
// werden müssen. Struktur:  { "JavaScript": [...], "Rust": [...] }

function readTopicMap() {
    try {
        return JSON.parse(localStorage.getItem(TOPICS_KEY)) || {};
    } catch {
        return {};
    }
}

function writeTopicMap(map) {
    try {
        localStorage.setItem(TOPICS_KEY, JSON.stringify(map ?? {}));
    } catch {
        // localStorage nicht verfügbar – ignorieren.
    }
}

// Gibt die gecachten Themen einer Sprache zurück – oder null, wenn für
// diese Sprache noch nie Themen geholt wurden (dann muss die KI ran).
export function getCachedTopics(language) {
    const map = readTopicMap();
    return Object.prototype.hasOwnProperty.call(map, language)
        ? (map[language] || [])
        : null;
}

// Speichert die Themen einer Sprache im Cache.
export function setCachedTopics(language, topics) {
    if (!language) return;
    const map = readTopicMap();
    map[language] = Array.isArray(topics) ? topics : [];
    writeTopicMap(map);
}

// Prüft, ob für eine Sprache bereits Themen gecacht sind.
export function hasCachedTopics(language) {
    return getCachedTopics(language) !== null;
}

// Besondere Themen der AKTUELLEN Sprache (Backwards-Kompatibilität für Home).
export function getExtraTopics() {
    return getCachedTopics(getLanguage()) || [];
}

export function setExtraTopics(topics) {
    setCachedTopics(getLanguage(), topics);
}

// -------------------------------------------------------------
//  Farbschema (hell / dunkel)
// -------------------------------------------------------------

export function getTheme() {
    try {
        return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
}

export function setTheme(theme) {
    const value = theme === "dark" ? "dark" : "light";
    try {
        localStorage.setItem(THEME_KEY, value);
    } catch {
        // localStorage nicht verfügbar – ignorieren.
    }
    applyTheme(value);
}

// Setzt das Theme am <html>-Element (data-theme + color-scheme). Wird beim
// App-Start und beim Umschalten in den Einstellungen aufgerufen.
export function applyTheme(theme) {
    const value = theme === "dark" ? "dark" : "light";
    const root = document.documentElement;
    root.setAttribute("data-theme", value);
    root.style.colorScheme = value;
}
