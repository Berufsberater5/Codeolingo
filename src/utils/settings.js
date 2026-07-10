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
const INTROS_KEY = "codeolingo:topicIntros";
const CURRENT_TOPIC_KEY = "codeolingo:currentTopic";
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

// Besondere Themen der AKTUELLEN Sprache (wird auf der Home-Seite genutzt,
// wenn kein Navigations-State vorhanden ist – z. B. nach Tab-Wechsel).
export function getExtraTopics() {
    return getCachedTopics(getLanguage()) || [];
}

// -------------------------------------------------------------
//  Themen-Einführungen (Cache pro Sprache + Thema)
// -------------------------------------------------------------
//
// Für besondere Themen (nicht in den hartcodierten Grundthemen) wird die
// kurze Einführung EINMAL per KI geholt und hier gecacht, damit sie beim
// erneuten Öffnen eines Levels nicht wieder abgefragt werden muss.
// Struktur:  { "JavaScript|Ownership": { text: "…", example: "…" } }

function introKey(language, topic) {
    return `${language}|${topic}`;
}

function readIntroMap() {
    try {
        return JSON.parse(localStorage.getItem(INTROS_KEY)) || {};
    } catch {
        return {};
    }
}

// Gibt die gecachte Einführung { text, example } zu Sprache+Thema zurück –
// oder null, wenn dafür noch nie eine geholt wurde (dann muss die KI ran).
// Ältere String-Einträge (ohne Beispiel) werden verträglich umgewandelt.
export function getCachedIntro(language, topic) {
    const map = readIntroMap();
    const key = introKey(language, topic);
    if (!Object.prototype.hasOwnProperty.call(map, key)) return null;
    const value = map[key];
    if (typeof value === "string") return { text: value, example: "" };
    return value;
}

// Speichert die Einführung { text, example } zu Sprache+Thema im Cache.
export function setCachedIntro(language, topic, intro) {
    if (!language || !topic) return;
    const map = readIntroMap();
    map[introKey(language, topic)] = {
        text: String(intro?.text ?? ""),
        example: String(intro?.example ?? ""),
    };
    try {
        localStorage.setItem(INTROS_KEY, JSON.stringify(map));
    } catch {
        // localStorage nicht verfügbar – ignorieren.
    }
}

// -------------------------------------------------------------
//  Zuletzt gewähltes Thema (für die Home-Seite)
// -------------------------------------------------------------
//
// Merkt sich das auf Home gewählte Thema, damit es nach dem Öffnen eines
// Levels (und Zurückkehren) erhalten bleibt und nicht auf das erste
// Grundthema zurückspringt.

export function getCurrentTopic() {
    try {
        return localStorage.getItem(CURRENT_TOPIC_KEY) || null;
    } catch {
        return null;
    }
}

export function setCurrentTopic(topic) {
    if (!topic) return;
    try {
        localStorage.setItem(CURRENT_TOPIC_KEY, topic);
    } catch {
        // localStorage nicht verfügbar – ignorieren.
    }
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
