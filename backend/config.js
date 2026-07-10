// =============================================================
//  Konfiguration & Umgebungsvariablen
// =============================================================
// Lädt die .env aus dem Projekt-Root (egal, aus welchem Verzeichnis der
// Server gestartet wird) und stellt die Einstellungen zentral bereit.
//
// WICHTIG: Dieses Modul wird u. a. von openai.js importiert. Dadurch ist
// über den Import-Graphen garantiert, dass die .env geladen ist, BEVOR der
// OpenAI-Client erzeugt wird.

import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Projekt-Root (eine Ebene über backend/).
export const rootDir = path.resolve(__dirname, "..");

dotenv.config({ path: path.join(rootDir, ".env") });

export const PORT = process.env.PORT || 3001;
export const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-5-nano";
export const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
    console.warn(
        "[WARN] Kein OPENAI_API_KEY gesetzt. Trage ihn in der .env-Datei " +
            "ein, sonst schlagen die KI-Aufrufe fehl.",
    );
}
