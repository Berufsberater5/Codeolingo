// =============================================================
//  Kleines Backend für Codeolingo
// =============================================================
// Dieses Backend nimmt die KI-Aufrufe ab, damit der OpenAI-API-Key
// NICHT mehr im Browser/Frontend landet. Das Frontend spricht nur
// noch mit diesem Server (siehe src/api/openai.js).
//
// Endpunkte:
//   POST /api/generate-task   -> erzeugt eine neue Aufgabe
//   POST /api/evaluate-code   -> bewertet den Code des Nutzers
//   POST /api/check-language  -> prüft Sprache + besondere Themen
//   POST /api/suggest-topics  -> schlägt weitere Themen zu einer Sprache vor
//   GET  /api/health          -> einfacher Status-Check

import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import express from "express";

// .env immer aus dem Projekt-Root laden – egal aus welchem Verzeichnis
// der Server gestartet wird (backend/index.js liegt eine Ebene tiefer).
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

import cors from "cors";
import OpenAI from "openai";
import { getExamplesForTopic, difficultyForLevel, BASE_TOPICS } from "../src/data/exampleTasks.js";

const PORT = process.env.PORT || 3001;
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-5-nano";

if (!process.env.OPENAI_API_KEY) {
    console.warn(
        "[WARN] Kein OPENAI_API_KEY gesetzt. Trage ihn in der .env-Datei " +
            "ein, sonst schlagen die KI-Aufrufe fehl.",
    );
}

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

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

//  1. Aufgabe generieren
async function generateTask({ topic, level, language = "JavaScript" }) {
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
        `- Bitte verrate die Lösung nicht in der Aufgabenstellung\n` +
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

    return JSON.parse(response.choices[0].message.content);
}

//  2. Code des Nutzers bewerten
async function evaluateCode({ task, code, language = "JavaScript" }) {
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

    return JSON.parse(response.choices[0].message.content);
}

//  3. Programmiersprache prüfen + besondere Themen ermitteln
// BASE_TOPICS = die universellen Grundlagen-Themen (kommen aus exampleTasks.js).
// Diese soll die KI NICHT als "besondere Themen" doppelt vorschlagen.
async function checkLanguage({ language }) {
    const system =
        "Du bist ein Experte für Programmiersprachen. Du antwortest knapp und korrekt auf Deutsch.";

    const userPrompt =
        `Prüfe die folgende Eingabe: "${language}"\n\n` +
        `1. Ist das eine echte, existierende Programmiersprache? ` +
        `(Tippfehler bekannter Sprachen zählen als gültig.)\n` +
        `2. Falls ja: Gib den korrekten, üblichen Namen der Sprache an.\n` +
        `3. Falls ja: Nenne GENAU die 2 wichtigsten, für genau diese Sprache ` +
        `charakteristischen Themen/Konzepte (z. B. bei Rust "Ownership", bei ` +
        `Python "List Comprehensions"). Als kurze Stichworte.\n` +
        `   - Nenne NICHT die allgemeinen Grundlagen ${BASE_TOPICS.join(", ")}.\n` +
        `   - Gibt es keine besonderen Themen, gib eine leere Liste zurück.\n` +
        `Falls es KEINE Programmiersprache ist: isLanguage = false und leere Liste.`;

    const response = await client.chat.completions.create({
        model: OPENAI_MODEL,
        messages: [
            { role: "system", content: system },
            { role: "user", content: userPrompt },
        ],
        response_format: {
            type: "json_schema",
            json_schema: {
                name: "language_check",
                strict: true,
                schema: {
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
            },
        },
    });

    const result = JSON.parse(response.choices[0].message.content);
    // Sicherheitshalber hart auf maximal 2 besondere Themen begrenzen.
    if (Array.isArray(result.specialTopics)) {
        result.specialTopics = result.specialTopics.slice(0, 2);
    }
    return result;
}

//  4. Weitere Themen zu einer Sprache vorschlagen (für die Einstellungen)
// Liefert { topics: [...] } – charakteristische Themen dieser Sprache, ohne
// die Grundlagen und ohne bereits vorhandene Themen.
async function suggestTopics({ language, existing = [] }) {
    const system =
        "Du bist ein Experte für Programmiersprachen und Didaktik. Du antwortest knapp und korrekt auf Deutsch.";

    const existingText = existing.length > 0 ? existing.join(", ") : "(keine)";

    const userPrompt =
        `Schlage 6 lernenswerte, für die Programmiersprache "${language}" charakteristische ` +
        `Themen/Konzepte vor. Jeweils als kurzes Stichwort (1-3 Wörter).\n` +
        `- Nenne NICHT die allgemeinen Grundlagen: ${BASE_TOPICS.join(", ")}.\n` +
        `- Nenne NICHT bereits vorhandene Themen: ${existingText}.\n` +
        `- Gib abwechslungsreiche, konkrete Themen ohne Dopplungen zurück.`;

    const response = await client.chat.completions.create({
        model: OPENAI_MODEL,
        messages: [
            { role: "system", content: system },
            { role: "user", content: userPrompt },
        ],
        response_format: {
            type: "json_schema",
            json_schema: {
                name: "topic_suggestions",
                strict: true,
                schema: {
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
            },
        },
    });

    const result = JSON.parse(response.choices[0].message.content);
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

// -------------------------------------------------------------
//  Express-Server
// -------------------------------------------------------------
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ ok: true, hasKey: Boolean(process.env.OPENAI_API_KEY) });
});

app.post("/api/generate-task", async (req, res) => {
    try {
        const { topic, level, language } = req.body ?? {};
        const result = await generateTask({ topic, level, language });
        res.json(result);
    } catch (err) {
        console.error("generate-task fehlgeschlagen:", err);
        res.status(500).json({ error: "Aufgabe konnte nicht generiert werden." });
    }
});

app.post("/api/evaluate-code", async (req, res) => {
    try {
        const { task, code, language } = req.body ?? {};
        const result = await evaluateCode({ task, code, language });
        res.json(result);
    } catch (err) {
        console.error("evaluate-code fehlgeschlagen:", err);
        res.status(500).json({ error: "Bewertung fehlgeschlagen." });
    }
});

app.post("/api/check-language", async (req, res) => {
    try {
        const { language } = req.body ?? {};
        if (typeof language !== "string" || !language.trim()) {
            return res.status(400).json({ error: "Kein Sprachname angegeben." });
        }
        const result = await checkLanguage({ language: language.trim() });
        res.json(result);
    } catch (err) {
        console.error("check-language fehlgeschlagen:", err);
        res.status(500).json({ error: "Sprache konnte nicht geprüft werden." });
    }
});

app.post("/api/suggest-topics", async (req, res) => {
    try {
        const { language, existing } = req.body ?? {};
        if (typeof language !== "string" || !language.trim()) {
            return res.status(400).json({ error: "Kein Sprachname angegeben." });
        }
        const result = await suggestTopics({
            language: language.trim(),
            existing: Array.isArray(existing) ? existing : [],
        });
        res.json(result);
    } catch (err) {
        console.error("suggest-topics fehlgeschlagen:", err);
        res.status(500).json({ error: "Themenvorschläge konnten nicht geladen werden." });
    }
});

// -------------------------------------------------------------
//  Production: gebautes Frontend ausliefern
// -------------------------------------------------------------
// Im Dev-Modus läuft das Frontend separat über Vite (Port 3000) und
// der Vite-Proxy leitet /api hierher. In Produktion gibt es keinen
// Vite-Server: Nach "npm run build" liegt das fertige Frontend in
// "dist/" und wird von diesem Backend mit ausgeliefert. Dann genügt
// "npm run server" und die ganze App ist unter diesem Port erreichbar.
const distPath = path.join(__dirname, "..", "dist");

app.use(express.static(distPath));

// SPA-Fallback: alle übrigen GET-Anfragen (keine /api-Routen) liefern
// die index.html aus, damit das clientseitige Routing (z. B. ein
// direkter Aufruf von /home oder ein Reload) funktioniert.
app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next();
    res.sendFile(path.join(distPath, "index.html"), (err) => {
        // dist/ existiert noch nicht (kein Build gelaufen) -> weiterreichen.
        if (err) next();
    });
});

app.listen(PORT, () => {
    console.log(`Codeolingo-Backend läuft auf http://localhost:${PORT}`);
});
