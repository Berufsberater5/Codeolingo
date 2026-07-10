// =============================================================
//  Streak (Tages-Serie) – gespeichert im localStorage
// =============================================================
//
// Zählt, an wie vielen aufeinanderfolgenden TAGEN der Nutzer aktiv war
// (mindestens eine Aufgabe gelöst hat). Klassisches Duolingo-Feature.
//
// Gespeichert wird:  { count: number, lastDate: "YYYY-MM-DD" }
//   - lastDate ist der lokale Kalendertag der letzten Aktivität.
//   - Wird an einem neuen Tag direkt nach dem Vortag weitergezählt,
//     bei einer Lücke von einem Reset auf 1 gestartet.

const STREAK_KEY = "codeolingo:streak";

// Lokaler Kalendertag als "YYYY-MM-DD" (nicht UTC, damit Mitternacht passt).
function dayStr(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return dayStr(d);
}

function read() {
    try {
        const data = JSON.parse(localStorage.getItem(STREAK_KEY));
        if (data && typeof data.count === "number" && typeof data.lastDate === "string") {
            return data;
        }
    } catch {
        // ungültig / nicht verfügbar
    }
    return { count: 0, lastDate: null };
}

function write(data) {
    try {
        localStorage.setItem(STREAK_KEY, JSON.stringify(data));
    } catch {
        // localStorage nicht verfügbar – ignorieren.
    }
}

// Aktuelle Streak für die Anzeige. Ist die letzte Aktivität weder heute
// noch gestern gewesen, ist die Serie gerissen -> 0.
export function getStreak() {
    const { count, lastDate } = read();
    if (!lastDate) return 0;
    if (lastDate === dayStr() || lastDate === yesterdayStr()) return count;
    return 0;
}

// Wird nach einer gelösten Aufgabe aufgerufen. Gibt die neue Streak zurück
// und ob sich der Wert gerade erhöht hat (für eine kleine Feier-Animation).
export function recordActivity() {
    const { count, lastDate } = read();
    const today = dayStr();

    // Heute schon gezählt -> nichts ändern.
    if (lastDate === today) {
        return { count, increased: false };
    }

    // Direkt am Vortag aktiv gewesen -> weiterzählen, sonst neu bei 1 starten.
    const nextCount = lastDate === yesterdayStr() ? count + 1 : 1;
    write({ count: nextCount, lastDate: today });
    return { count: nextCount, increased: true };
}
