// =============================================================
//  KI-Services – die eigentliche Fachlogik
// =============================================================
// Jede Funktion kombiniert einen Prompt (prompts.js) mit einem Antwort-
// Schema (schemas.js), ruft die KI auf (openai.js) und übernimmt kleine
// Nachbearbeitungen der Antwort.

import { BASE_TOPICS } from "../src/data/exampleTasks.js";
import { prompts } from "./prompts.js";
import { schemas } from "./schemas.js";
import { askAI } from "./openai.js";

//  Aufgabe generieren
export function generateTask({ topic, level, language = "JavaScript" }) {
    const { system, user } = prompts.generateTask({ topic, level, language });
    return askAI({ system, user, schemaName: "task", schema: schemas.task });
}

//  Code des Nutzers bewerten
export function evaluateCode({ task, code, language = "JavaScript" }) {
    const { system, user } = prompts.evaluateCode({ task, code, language });
    return askAI({ system, user, schemaName: "evaluation", schema: schemas.evaluation });
}

//  Tipp zur Aufgabe geben (progressiv)
export async function getHint({ task, code = "", language = "JavaScript", hintsUsed = 0 }) {
    const { system, user, isSolution } = prompts.hint({ task, code, language, hintsUsed });
    const result = await askAI({ system, user, schemaName: "hint", schema: schemas.hint });
    // Sicherheitsnetz: In den frühen Stufen niemals als Lösung markieren.
    result.isSolution = Boolean(result.isSolution) && isSolution;
    return result;
}

//  Kurze Einführung zu einem Thema (Erklärung + Code-Beispiel)
export function explainTopic({ topic, language = "JavaScript" }) {
    const { system, user } = prompts.explainTopic({ topic, language });
    return askAI({
        system,
        user,
        schemaName: "topic_explanation",
        schema: schemas.topicExplanation,
    });
}

//  Programmiersprache prüfen + besondere Themen ermitteln
export async function checkLanguage({ language }) {
    const { system, user } = prompts.checkLanguage({ language });
    const result = await askAI({
        system,
        user,
        schemaName: "language_check",
        schema: schemas.languageCheck,
    });
    // Sicherheitshalber hart auf maximal 2 besondere Themen begrenzen.
    if (Array.isArray(result.specialTopics)) {
        result.specialTopics = result.specialTopics.slice(0, 2);
    }
    return result;
}

//  Weitere Themen zu einer Sprache vorschlagen (für die Einstellungen)
export async function suggestTopics({ language, existing = [] }) {
    const { system, user } = prompts.suggestTopics({ language, existing });
    const result = await askAI({
        system,
        user,
        schemaName: "topic_suggestions",
        schema: schemas.topicSuggestions,
    });

    let topics = Array.isArray(result.topics) ? result.topics : [];
    // Sicherheitsnetz: Grundlagen und bereits vorhandene Themen herausfiltern,
    // Duplikate entfernen, auf 6 begrenzen.
    const exclude = new Set(
        [...BASE_TOPICS, ...existing].map((t) => String(t).toLowerCase().trim()),
    );
    topics = topics
        .map((t) => String(t).trim())
        .filter((t) => t && !exclude.has(t.toLowerCase()));
    topics = [...new Set(topics)].slice(0, 6);

    return { topics };
}
