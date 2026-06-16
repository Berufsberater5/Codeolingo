// =============================================================
//  KI-Anbindung (OpenAI)
// =============================================================
//
// Hier werden zwei Dinge erledigt:
//   1. generateTask()  -> lässt die KI eine passende Aufgabe erzeugen
//   2. evaluateCode()  -> lässt die KI den Code des Nutzers bewerten
//
// Es wird KEIN eigenes Backend verwendet: Der Aufruf geht direkt aus
// dem Browser an OpenAI (dangerouslyAllowBrowser).

import OpenAI from "openai";
import { OPENAI_API_KEY, OPENAI_MODEL } from "../config/apiKey.js";
import { getExamplesForTopic } from "../data/exampleTasks.js";

const client = new OpenAI({
    apiKey: OPENAI_API_KEY,
    dangerouslyAllowBrowser: true,
});

// Zuordnung: Level -> Bereich der Schwierigkeitsgrade (1-10).
export const LEVEL_DIFFICULTY = {
    1: [1, 2],
    2: [3, 4],
    3: [5, 6],
    4: [7, 8],
    5: [9, 10],
};

function difficultyForLevel(level) {
    return LEVEL_DIFFICULTY[level] ?? [1, 2];
}

// Baut den Beispiel-Text, der der KI mitgegeben wird.
function buildExamplesText(topic) {
    const examples = getExamplesForTopic(topic);
    if (examples.length === 0) return "(Keine Beispiele für dieses Thema vorhanden.)";
    return examples
        .map(
            (e) =>
                `- (Schwierigkeit ${e.difficulty}) ${e.task}` +
                (e.solution ? `\n  Beispiel-Lösung: ${e.solution}` : ""),
        )
        .join("\n");
}

// ----------------------------------------------------------------
//  1. Aufgabe generieren
// ----------------------------------------------------------------
export async function generateTask({ topic, level, language = "JavaScript" }) {
    const [minD, maxD] = difficultyForLevel(level);
    const examplesText = buildExamplesText(topic);

    const system =
        `Du bist ein freundlicher Programmier-Lehrer für die Sprache ${language}. ` +
        `Du erstellst kurze, klar formulierte Programmieraufgaben für Anfänger auf Deutsch.`;

    const userPrompt =
        `Erstelle GENAU EINE neue Programmieraufgabe.\n\n` +
        `Thema: ${topic}\n` +
        `Programmiersprache: ${language}\n` +
        `Level: ${level} (das entspricht Schwierigkeitsgrad ${minD} bis ${maxD} von 10).\n\n` +
        `Hier sind Beispielaufgaben zu diesem Thema (NICHT kopieren, nur als Orientierung nutzen):\n` +
        `${examplesText}\n\n` +
        `Anforderungen:\n` +
        `- Die Aufgabe soll zum Thema und zur Schwierigkeit passen.\n` +
        `- Sie soll mit wenigen Zeilen Code lösbar sein.\n` +
        `- Formuliere sie eindeutig, sodass klar ist, was zu tun ist.`;

    const response = await client.chat.completions.create({
        model: OPENAI_MODEL,
        messages: [
            { role: "system", content: system },
            { role: "user", content: userPrompt },
        ],
        response_format: {
            type: "json_schema",
            json_schema: {
                name: "task",
                strict: true,
                schema: {
                    type: "object",
                    additionalProperties: false,
                    properties: {
                        task: {
                            type: "string",
                            description: "Der Aufgabentext für den Nutzer.",
                        },
                        difficulty: {
                            type: "integer",
                            description: "Gewählter Schwierigkeitsgrad von 1 bis 10.",
                        },
                    },
                    required: ["task", "difficulty"],
                },
            },
        },

    });
    console.log(response);

    return JSON.parse(response.choices[0].message.content);
}

// ----------------------------------------------------------------
//  2. Code des Nutzers bewerten
// ----------------------------------------------------------------
export async function evaluateCode({ task, code, language = "JavaScript" }) {
    const system =
        `Du bist ein fairer, freundlicher Programmier-Lehrer für ${language}. ` +
        `Du bewertest die Lösung eines Anfängers auf Deutsch. Sei ermutigend, ` +
        `aber ehrlich. Akzeptiere auch korrekte Lösungen, die anders aussehen als erwartet.`;

    const userPrompt =
        `Aufgabe:\n${task}\n\n` +
        `Eingereichter Code des Nutzers:\n\`\`\`\n${code}\n\`\`\`\n\n` +
        `Bewerte, ob der Code die Aufgabe korrekt löst.\n` +
        `- "correct": true, wenn die Lösung im Wesentlichen richtig ist, sonst false.\n` +
        `- "title": eine kurze Überschrift ("Richtig!" oder "Noch nicht ganz").\n` +
        `- "feedback": 1-2 Sätze Rückmeldung an den Nutzer.\n` +
        `- "tips": ein kurzer hilfreicher Tipp oder eine Erklärung zum Thema.`;

    const response = await client.chat.completions.create({
        model: OPENAI_MODEL,
        messages: [
            { role: "system", content: system },
            { role: "user", content: userPrompt },
        ],
        response_format: {
            type: "json_schema",
            json_schema: {
                name: "evaluation",
                strict: true,
                schema: {
                    type: "object",
                    additionalProperties: false,
                    properties: {
                        correct: { type: "boolean" },
                        title: { type: "string" },
                        feedback: { type: "string" },
                        tips: { type: "string" },
                    },
                    required: ["correct", "title", "feedback", "tips"],
                },
            },
        },
    });
    console.log(response);

    return JSON.parse(response.choices[0].message.content);
}
