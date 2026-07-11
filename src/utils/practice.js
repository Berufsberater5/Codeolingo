// =============================================================
//  Übungsaufgaben (nicht beim ersten Versuch bestanden)
// =============================================================
//
// Aufgaben, die der Nutzer NICHT im ersten Versuch gelöst hat, werden
// hier gespeichert (im localStorage des Browsers, da es kein Backend
// gibt). So bleiben sie dauerhaft erhalten und können auf der Seite
// "Üben" jederzeit erneut geöffnet werden.
//
// Ein Eintrag sieht so aus:
//   {
//     id:        eindeutige ID
//     topic:     Thema
//     level:     Level (1 bis LEVEL_COUNT)
//     language:  Programmiersprache
//     task:      der vollständige Aufgabentext
//     type:      Leveltyp ("standard" | "gap" | "error")
//     code:      Ausgangs-Code (bei "gap" die Vorlage mit Lücken,
//                bei "error" der fehlerhafte Code; sonst leer)
//     blocks:    Bausteine (nur bei "gap", sonst null)
//     createdAt: Zeitstempel
//   }

const STORAGE_KEY = "codeolingo:practiceTasks";

function readAll() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function writeAll(list) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
        // localStorage nicht verfügbar – ignorieren.
    }
}

// Gibt alle gespeicherten Übungsaufgaben zurück (neueste zuerst).
export function getPracticeTasks() {
    return readAll().sort((a, b) => b.createdAt - a.createdAt);
}

// Fügt eine Aufgabe hinzu (verhindert Duplikate mit gleichem Text/Thema/Level).
export function addPracticeTask({
    topic,
    level,
    language,
    task,
    type = "standard",
    code = "",
    blocks = null,
}) {
    const list = readAll();
    const exists = list.some(
        (t) => t.task === task && t.topic === topic && t.level === level,
    );
    if (exists) return;

    list.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        topic,
        level,
        language,
        task,
        type,
        code,
        blocks,
        createdAt: Date.now(),
    });
    writeAll(list);
}

// Entfernt eine Aufgabe anhand ihrer ID (z. B. wenn sie im Üben-Modus gelöst wurde).
export function removePracticeTask(id) {
    writeAll(readAll().filter((t) => t.id !== id));
}
