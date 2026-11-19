// =============================================================
//  Konfiguration & Umgebungsvariablen
// =============================================================
// Lädt die .env aus dem Projekt-Root (egal, aus welchem Verzeichnis der
// Server gestartet wird) und stellt die Einstellungen zentral bereit.
//
// WICHTIG: Dieses Modul wird u. a. von gemini.js importiert. Dadurch ist
// über den Import-Graphen garantiert, dass die .env geladen ist, BEVOR der
// Gemini-Client erzeugt wird.

import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Projekt-Root (eine Ebene über backend/).
export const rootDir = path.resolve(__dirname, "..");

dotenv.config({ path: path.join(rootDir, ".env") });

export const PORT = process.env.PORT || 3001;
export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
export const GEMINI_API_KEY =
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.OPENAI_API_KEY;

// Abwärtskompatibilitäts-Aliase
export const OPENAI_MODEL = GEMINI_MODEL;
export const OPENAI_API_KEY = GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    console.warn(
        "[WARN] Kein GEMINI_API_KEY gesetzt. Trage ihn in der .env-Datei " +
            "ein, sonst schlagen die KI-Aufrufe fehl.",
    );
}
