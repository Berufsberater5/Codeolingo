// =============================================================
//  JSON-Schemas der KI-Antworten
// =============================================================
// Legt fest, welche Struktur die KI zurückgeben MUSS (strict mode). Pendant
// zu prompts.js: dort steht, WAS gefragt wird – hier, WIE die Antwort
// aussieht. Genutzt von services.js über askAI().

export const schemas = {
    task: {
        type: "object",
        additionalProperties: false,
        properties: {
            task: { type: "string", description: "Der Aufgabentext für den Nutzer." },
            difficulty: {
                type: "integer",
                description: "Gewählter Schwierigkeitsgrad von 1 bis 10.",
            },
        },
        required: ["task", "difficulty"],
    },

    gapTask: {
        type: "object",
        additionalProperties: false,
        properties: {
            task: {
                type: "string",
                description: "Beschreibung, was das fertige Programm tun soll.",
            },
            code: {
                type: "string",
                description: "Vollständiger Code mit Lücken, markiert als [[1]], [[2]], …",
            },
            blocks: {
                type: "array",
                description: "Genau 4 Code-Bausteine (richtige Füllungen + Ablenker).",
                items: { type: "string" },
            },
            solution: {
                type: "string",
                description: "Der vollständig korrekt ausgefüllte Code (ohne Lücken).",
            },
            difficulty: {
                type: "integer",
                description: "Gewählter Schwierigkeitsgrad von 1 bis 10.",
            },
        },
        required: ["task", "code", "blocks", "solution", "difficulty"],
    },

    errorTask: {
        type: "object",
        additionalProperties: false,
        properties: {
            task: {
                type: "string",
                description: "Beschreibung des Ziels + Aufforderung, den Fehler zu beheben.",
            },
            code: {
                type: "string",
                description: "Fehlerhafter Code, der im Editor vorausgefüllt wird.",
            },
            solution: {
                type: "string",
                description: "Der korrigierte, lauffähige Code.",
            },
            difficulty: {
                type: "integer",
                description: "Gewählter Schwierigkeitsgrad von 1 bis 10.",
            },
        },
        required: ["task", "code", "solution", "difficulty"],
    },

    evaluation: {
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

    hint: {
        type: "object",
        additionalProperties: false,
        properties: {
            hint: { type: "string", description: "Der Tipp bzw. die Erklärung für den Nutzer." },
            isSolution: {
                type: "boolean",
                description: "true, wenn der Tipp bereits die komplette Lösung zeigt.",
            },
        },
        required: ["hint", "isSolution"],
    },

    topicExplanation: {
        type: "object",
        additionalProperties: false,
        properties: {
            explanation: {
                type: "string",
                description: "Kurze Einführung zum Thema (2-4 Sätze).",
            },
            example: {
                type: "string",
                description: "Kurzes Code-Beispiel (nur Code, ohne Backticks).",
            },
        },
        required: ["explanation", "example"],
    },

    languageCheck: {
        type: "object",
        additionalProperties: false,
        properties: {
            isLanguage: {
                type: "boolean",
                description: "true, wenn es eine echte Programmiersprache ist.",
            },
            canonicalName: {
                type: "string",
                description: "Korrekter Name der Sprache (leer, wenn keine Sprache).",
            },
            specialTopics: {
                type: "array",
                description: "Besondere Themen dieser Sprache (kann leer sein).",
                items: { type: "string" },
            },
        },
        required: ["isLanguage", "canonicalName", "specialTopics"],
    },

    topicSuggestions: {
        type: "object",
        additionalProperties: false,
        properties: {
            topics: {
                type: "array",
                description: "Vorgeschlagene Themen als kurze Stichworte.",
                items: { type: "string" },
            },
        },
        required: ["topics"],
    },
};
