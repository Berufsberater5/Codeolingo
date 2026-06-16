// =============================================================
//  Fortschritt (bestandene Level) – gespeichert im localStorage
// =============================================================
//
// Bestandene Level werden PRO THEMA gespeichert, z. B.:
//   { "Variablen": [1, 2], "Schleifen": [1] }
//
// Ein Level ist nur dann freigeschaltet, wenn das vorherige Level
// des gleichen Themas bestanden wurde (Level 1 ist immer frei).

const STORAGE_KEY = "codeolingo:completedLevels";

function readAll() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
}

function writeAll(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
        // localStorage nicht verfügbar (z. B. privater Modus) – ignorieren.
    }
}

// Gibt die Liste der bestandenen Level für ein Thema zurück.
export function getCompletedLevels(topic) {
    return readAll()[topic] || [];
}

// Markiert ein Level als bestanden.
export function markLevelCompleted(topic, level) {
    const all = readAll();
    const levels = new Set(all[topic] || []);
    levels.add(level);
    all[topic] = [...levels].sort((a, b) => a - b);
    writeAll(all);
}

// Prüft, ob ein Level freigeschaltet (spielbar) ist.
export function isLevelUnlocked(topic, level) {
    if (level <= 1) return true;
    return getCompletedLevels(topic).includes(level - 1);
}
