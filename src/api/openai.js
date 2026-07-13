// =============================================================
//  KI-Anbindung (über das Backend)
// =============================================================
// Hier liegen alle KI-Aufrufe des Frontends:
//   1. generateTask()  -> lässt die KI eine passende Aufgabe erzeugen
//   2. evaluateCode()  -> lässt die KI den Code des Nutzers bewerten
//   3. getHint()       -> holt einen (progressiven) Tipp zur Aufgabe
//   4. explainTopic()  -> holt eine kurze Einführung zu einem Thema
//   5. checkLanguage() -> prüft eine Sprache + besondere Themen
//   6. suggestTopics() -> schlägt weitere Themen zu einer Sprache vor
//
// Die eigentlichen KI-Aufrufe laufen NICHT mehr im Browser, sondern
// im kleinen Backend (siehe backend/index.js). Dadurch bleibt der
// OpenAI-API-Key auf dem Server und ist nicht im Frontend sichtbar.

// Basis-Adresse des Backends. Im Dev-Modus leitet der Vite-Proxy
// "/api" an das Backend weiter (siehe vite.config.js). In Produktion
// kann eine andere Adresse über VITE_API_BASE gesetzt werden.
const API_BASE = import.meta.env.VITE_API_BASE || "";

async function postJson(path, body) {
    const response = await fetch(`${API_BASE}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        let message = `Anfrage fehlgeschlagen (${response.status}).`;
        try {
            const data = await response.json();
            if (data?.error) message = data.error;
        } catch {
            // Antwort war kein JSON -> Standardmeldung verwenden.
        }
        throw new Error(message);
    }

    return response.json();
}

//  1. Aufgabe generieren
export async function generateTask({ topic, level, language = "JavaScript" }) {
    return postJson("/api/generate-task", { topic, level, language });
}

//  1b. Lückentext-Aufgabe generieren (Leveltyp "gap")
// Liefert { task, code (mit [[n]]-Lücken), blocks: [4], solution, difficulty }.
export async function generateGapTask({ topic, level, language = "JavaScript" }) {
    return postJson("/api/generate-gap-task", { topic, level, language });
}

//  1c. Fehlerfinden-Aufgabe generieren (Leveltyp "error")
// Liefert { task, code (fehlerhaft), solution, difficulty }.
export async function generateErrorTask({ topic, level, language = "JavaScript" }) {
    return postJson("/api/generate-error-task", { topic, level, language });
}

//  2. Code des Nutzers bewerten (solution = optionale Referenzlösung)
export async function evaluateCode({ task, code, language = "JavaScript", solution = "" }) {
    return postJson("/api/evaluate-code", { task, code, language, solution });
}

//  3. Tipp zur Aufgabe holen (progressiv, je nach hintsUsed)
// Liefert { hint, isSolution }. solution = optionale Referenzlösung (Endstufe).
export async function getHint({ task, code = "", language = "JavaScript", hintsUsed = 0, solution = "" }) {
    return postJson("/api/hint", { task, code, language, hintsUsed, solution });
}

//  4. Kurze Einführung zu einem Thema holen (für nicht hartcodierte Themen)
// Liefert { explanation, example }.
export async function explainTopic({ topic, language = "JavaScript" }) {
    return postJson("/api/explain-topic", { topic, language });
}

//  5. Programmiersprache prüfen + besondere Themen ermitteln
// Liefert { isLanguage, canonicalName, specialTopics }.
export async function checkLanguage(language) {
    return postJson("/api/check-language", { language });
}

//  6. Weitere Themen zu einer Sprache vorschlagen (für die Einstellungen)
// Liefert { topics: [...] }. `existing` verhindert doppelte Vorschläge.
export async function suggestTopics({ language, existing = [] }) {
    return postJson("/api/suggest-topics", { language, existing });
}
