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

// =============================================================
//  XP & Nutzer-Level (Gamification)
// =============================================================
//
// Je mehr Aufgaben man erledigt, desto höher das eigene Level:
//   - jede gelöste Aufgabe gibt XP_PER_TASK (10) XP
//   - jedes Level ist XP_PER_LEVEL (50) XP groß
//
// Level 1 startet bei 0 XP. Beispiel: 120 XP -> Level 3 (2 Level à 50 XP
// voll = 100 XP, plus 20 XP ins Level 3).

const XP_KEY = "codeolingo:xp";
export const XP_PER_TASK = 10;
export const XP_PER_LEVEL = 50;

export function getXp() {
    try {
        return Number(localStorage.getItem(XP_KEY)) || 0;
    } catch {
        return 0;
    }
}

function setXp(xp) {
    try {
        localStorage.setItem(XP_KEY, String(Math.max(0, xp)));
    } catch {
        // localStorage nicht verfügbar – ignorieren.
    }
}

// Vergibt XP für eine gelöste Aufgabe und gibt den neuen Gesamtwert zurück.
export function addXp(amount = XP_PER_TASK) {
    const next = getXp() + amount;
    setXp(next);
    return next;
}

// Setzt XP (und damit das Level) komplett zurück.
export function resetXp() {
    setXp(0);
}

// Berechnet aus den Gesamt-XP das aktuelle Level inkl. Fortschritt im Level.
export function getLevelInfo(totalXp = getXp()) {
    const level = Math.floor(totalXp / XP_PER_LEVEL) + 1;
    const xpIntoLevel = totalXp % XP_PER_LEVEL;
    return {
        totalXp,
        level,
        xpIntoLevel,
        xpForLevel: XP_PER_LEVEL,
        // Fortschritt im aktuellen Level in Prozent (0–100).
        progress: (xpIntoLevel / XP_PER_LEVEL) * 100,
        // Gesamtzahl erledigter Aufgaben (aus den XP abgeleitet).
        tasksDone: Math.floor(totalXp / XP_PER_TASK),
    };
}
