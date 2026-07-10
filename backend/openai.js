// =============================================================
//  OpenAI-Client + Helfer für strukturierte Antworten
// =============================================================
// Kapselt den Zugriff auf die OpenAI-API. Der Rest des Backends nutzt nur
// askAI(), muss also nichts über das SDK oder die Response-Struktur wissen.

import OpenAI from "openai";
import { OPENAI_API_KEY, OPENAI_MODEL } from "./config.js";

const client = new OpenAI({ apiKey: OPENAI_API_KEY });

// Schickt System-/User-Prompt an die KI und gibt die per JSON-Schema
// strukturierte Antwort bereits geparst zurück.
export async function askAI({ system, user, schemaName, schema }) {
    const response = await client.chat.completions.create({
        model: OPENAI_MODEL,
        messages: [
            { role: "system", content: system },
            { role: "user", content: user },
        ],
        response_format: {
            type: "json_schema",
            json_schema: { name: schemaName, strict: true, schema },
        },
    });
    return JSON.parse(response.choices[0].message.content);
}
