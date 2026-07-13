// =============================================================
//  API-Routen (/api/...)
// =============================================================
// Dünne HTTP-Schicht: Eingaben prüfen, den passenden Service aufrufen und
// Ergebnis bzw. Fehler zurückgeben. Wird in index.js unter "/api" eingebunden.

import { Router } from "express";

import { OPENAI_API_KEY, OPENAI_MODEL } from "./config.js";
import {
    generateTask,
    generateGapTask,
    generateErrorTask,
    evaluateCode,
    getHint,
    explainTopic,
    checkLanguage,
    suggestTopics,
} from "./services.js";

const router = Router();

router.get("/health", (req, res) => {
    res.json({ ok: true, hasKey: Boolean(OPENAI_API_KEY), model: OPENAI_MODEL });
});

router.post("/generate-task", async (req, res) => {
    try {
        const { topic, level, language } = req.body ?? {};
        res.json(await generateTask({ topic, level, language }));
    } catch (err) {
        console.error("generate-task fehlgeschlagen:", err);
        res.status(500).json({ error: "Aufgabe konnte nicht generiert werden." });
    }
});

router.post("/generate-gap-task", async (req, res) => {
    try {
        const { topic, level, language } = req.body ?? {};
        res.json(await generateGapTask({ topic, level, language }));
    } catch (err) {
        console.error("generate-gap-task fehlgeschlagen:", err);
        res.status(500).json({ error: "Lückentext-Aufgabe konnte nicht generiert werden." });
    }
});

router.post("/generate-error-task", async (req, res) => {
    try {
        const { topic, level, language } = req.body ?? {};
        res.json(await generateErrorTask({ topic, level, language }));
    } catch (err) {
        console.error("generate-error-task fehlgeschlagen:", err);
        res.status(500).json({ error: "Fehlersuch-Aufgabe konnte nicht generiert werden." });
    }
});

router.post("/evaluate-code", async (req, res) => {
    try {
        const { task, code, language, solution } = req.body ?? {};
        res.json(await evaluateCode({ task, code, language, solution }));
    } catch (err) {
        console.error("evaluate-code fehlgeschlagen:", err);
        res.status(500).json({ error: "Bewertung fehlgeschlagen." });
    }
});

router.post("/hint", async (req, res) => {
    try {
        const { task, code, language, hintsUsed, solution } = req.body ?? {};
        if (typeof task !== "string" || !task.trim()) {
            return res.status(400).json({ error: "Keine Aufgabe angegeben." });
        }
        res.json(await getHint({ task, code, language, hintsUsed, solution }));
    } catch (err) {
        console.error("hint fehlgeschlagen:", err);
        res.status(500).json({ error: "Tipp konnte nicht geladen werden." });
    }
});

router.post("/explain-topic", async (req, res) => {
    try {
        const { topic, language } = req.body ?? {};
        if (typeof topic !== "string" || !topic.trim()) {
            return res.status(400).json({ error: "Kein Thema angegeben." });
        }
        res.json(await explainTopic({ topic: topic.trim(), language }));
    } catch (err) {
        console.error("explain-topic fehlgeschlagen:", err);
        res.status(500).json({ error: "Einführung konnte nicht geladen werden." });
    }
});

router.post("/check-language", async (req, res) => {
    try {
        const { language } = req.body ?? {};
        if (typeof language !== "string" || !language.trim()) {
            return res.status(400).json({ error: "Kein Sprachname angegeben." });
        }
        res.json(await checkLanguage({ language: language.trim() }));
    } catch (err) {
        console.error("check-language fehlgeschlagen:", err);
        res.status(500).json({ error: "Sprache konnte nicht geprüft werden." });
    }
});

router.post("/suggest-topics", async (req, res) => {
    try {
        const { language, existing } = req.body ?? {};
        if (typeof language !== "string" || !language.trim()) {
            return res.status(400).json({ error: "Kein Sprachname angegeben." });
        }
        res.json(
            await suggestTopics({
                language: language.trim(),
                existing: Array.isArray(existing) ? existing : [],
            }),
        );
    } catch (err) {
        console.error("suggest-topics fehlgeschlagen:", err);
        res.status(500).json({ error: "Themenvorschläge konnten nicht geladen werden." });
    }
});

export default router;
