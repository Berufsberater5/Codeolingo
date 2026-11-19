// =============================================================
//  Gemini-Client + Helfer für strukturierte Antworten
// =============================================================
// Kapselt den Zugriff auf die Google-Gemini-API. Der Rest des Backends nutzt
// nur askAI(), muss also nichts über das SDK oder die Response-Struktur wissen.

import { GoogleGenAI } from "@google/genai";
import { GEMINI_API_KEY, GEMINI_MODEL } from "./config.js";

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

// Schickt System-/User-Prompt an die KI und gibt die per JSON-Schema
// strukturierte Antwort bereits geparst zurück.
export async function askAI({ system, user, schema }) {
    const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: user,
        config: {
            ...(system ? { systemInstruction: system } : {}),
            responseMimeType: "application/json",
            responseSchema: schema,
        },
    });

    const raw = (response.text || "").trim();
    const cleaned = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
    return JSON.parse(cleaned);
}
