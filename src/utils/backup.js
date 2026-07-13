// =============================================================
//  Fortschritt sichern (Export / Import)
// =============================================================
//
// Der gesamte Nutzerfortschritt liegt im localStorage unter dem Präfix
// "codeolingo:". Diese Funktionen bündeln alle diese Keys in eine JSON-Datei
// (Export) und stellen sie wieder her (Import) – z. B. für ein Backup oder
// den Umzug auf ein anderes Gerät/einen anderen Browser.
//
// Import ersetzt den Fortschritt VOLLSTÄNDIG: vorhandene "codeolingo:"-Keys
// werden zuerst entfernt, dann die importierten geschrieben.

const KEY_PREFIX = "codeolingo:";
const BACKUP_APP = "codeolingo";
const BACKUP_VERSION = 1;

// -------------------------------------------------------------
//  Pure Kernfunktionen (ohne localStorage – gut testbar)
// -------------------------------------------------------------

// Baut aus einem { key: rawStringValue }-Objekt das Backup-Objekt.
export function serializeBackup(entries) {
    return {
        app: BACKUP_APP,
        version: BACKUP_VERSION,
        exportedAt: new Date().toISOString(),
        data: { ...entries },
    };
}

// Parst + validiert einen Backup-Text. Wirft NICHT, sondern liefert
// { ok: true, data } oder { ok: false, error }.
export function parseBackup(text) {
    let parsed;
    try {
        parsed = JSON.parse(text);
    } catch {
        return { ok: false, error: "Die Datei ist kein gültiges JSON." };
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { ok: false, error: "Unerwartetes Dateiformat." };
    }
    if (parsed.app !== BACKUP_APP) {
        return { ok: false, error: "Das ist keine Codeolingo-Sicherung." };
    }
    if (!parsed.data || typeof parsed.data !== "object" || Array.isArray(parsed.data)) {
        return { ok: false, error: "Die Sicherung enthält keine Fortschrittsdaten." };
    }

    // Nur echte "codeolingo:"-Keys mit String-Werten übernehmen.
    const data = {};
    for (const [key, value] of Object.entries(parsed.data)) {
        if (key.startsWith(KEY_PREFIX) && typeof value === "string") {
            data[key] = value;
        }
    }
    if (Object.keys(data).length === 0) {
        return { ok: false, error: "Die Sicherung enthält keine Fortschrittsdaten." };
    }

    return { ok: true, data };
}

// -------------------------------------------------------------
//  localStorage-Anbindung
// -------------------------------------------------------------

// Sammelt alle "codeolingo:"-Keys als { key: rawString }. Neue Keys werden
// dank Präfix-Scan automatisch mit exportiert.
export function readAllProgress() {
    const entries = {};
    try {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(KEY_PREFIX)) {
                entries[key] = localStorage.getItem(key);
            }
        }
    } catch {
        // localStorage nicht verfügbar – dann eben leerer Export.
    }
    return entries;
}

// Kompletter Export als hübsch formatierter JSON-String.
export function exportProgress() {
    return JSON.stringify(serializeBackup(readAllProgress()), null, 2);
}

// Löst im Browser den Download der Sicherungsdatei aus.
export function downloadProgress() {
    const json = exportProgress();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const date = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const a = document.createElement("a");
    a.href = url;
    a.download = `codeolingo-fortschritt-${date}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

// Stellt den Fortschritt aus einem Backup-Text wieder her (vollständig
// ersetzend). Liefert { ok: true } oder { ok: false, error }.
export function importProgress(text) {
    const result = parseBackup(text);
    if (!result.ok) return result;

    try {
        // Erst alle bestehenden "codeolingo:"-Keys entfernen …
        const toRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(KEY_PREFIX)) toRemove.push(key);
        }
        toRemove.forEach((key) => localStorage.removeItem(key));

        // … dann die importierten schreiben.
        for (const [key, value] of Object.entries(result.data)) {
            localStorage.setItem(key, value);
        }
    } catch {
        return { ok: false, error: "Speichern nicht möglich (localStorage nicht verfügbar)." };
    }

    return { ok: true };
}
