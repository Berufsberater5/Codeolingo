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

// Wandelt wörtliche "\n"/"\t"-Sequenzen in echte Zeilenumbrüche um.
// Manche KI-Antworten liefern den Code in EINER Zeile mit wörtlichen
// "\n" statt echten Umbrüchen. Nur dann umwandeln, wenn noch KEIN echter
// Umbruch enthalten ist – so bleiben absichtliche \n in String-Literalen
// (z. B. console.log("a\nb")) bei bereits mehrzeiligem Code unangetastet.
export function normalizeCode(code) {
    if (typeof code !== "string") return code;
    if (!code.includes("\n") && /\\[nt]/.test(code)) {
        return code.replace(/\\r\\n|\\r|\\n/g, "\n").replace(/\\t/g, "\t");
    }
    return code;
}

// Mischt ein Array (Fisher-Yates) – für die Reihenfolge der Bausteine.
export function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

//  Lückentext-Aufgabe generieren (Leveltyp "gap")
export async function generateGapTask({ topic, level, language = "JavaScript" }) {
    const { system, user } = prompts.generateGapTask({ topic, level, language });
    const result = await askAI({
        system,
        user,
        schemaName: "gap_task",
        schema: schemas.gapTask,
    });
    // Sicherheitsnetz: echte Zeilenumbrüche im Code, Bausteine als Strings
    // (genau 4 Stück, gemischt).
    result.code = normalizeCode(result.code);
    result.solution = normalizeCode(result.solution);
    let blocks = Array.isArray(result.blocks) ? result.blocks.map((b) => String(b)) : [];
    blocks = shuffle(blocks).slice(0, 4);
    result.blocks = blocks;
    return result;
}

//  Fehlerfinden-Aufgabe generieren (Leveltyp "error")
export async function generateErrorTask({ topic, level, language = "JavaScript" }) {
    const { system, user } = prompts.generateErrorTask({ topic, level, language });
    const result = await askAI({
        system,
        user,
        schemaName: "error_task",
        schema: schemas.errorTask,
    });
    // Sicherheitsnetz: echte Zeilenumbrüche im (fehlerhaften) Code + Lösung.
    result.code = normalizeCode(result.code);
    result.solution = normalizeCode(result.solution);
    return result;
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

// Sicherheitsnetz für Themenvorschläge: Grundlagen und bereits vorhandene
// Themen herausfiltern, Duplikate entfernen, auf 6 begrenzen. Pure Funktion
// (ohne KI-Aufruf), damit sie isoliert getestet werden kann.
export function filterSuggestedTopics(topics, { existing = [] } = {}) {
    const list = Array.isArray(topics) ? topics : [];
    const exclude = new Set(
        [...BASE_TOPICS, ...existing].map((t) => String(t).toLowerCase().trim()),
    );
    const cleaned = list
        .map((t) => String(t).trim())
        .filter((t) => t && !exclude.has(t.toLowerCase()));
    return [...new Set(cleaned)].slice(0, 6);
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

    return { topics: filterSuggestedTopics(result.topics, { existing }) };
}
