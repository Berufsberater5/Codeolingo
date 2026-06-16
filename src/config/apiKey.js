// =============================================================
//  OpenAI API Key
// =============================================================
//
// Hier wird der API-Key für die KI (OpenAI) hinterlegt.
//
// Es gibt zwei Möglichkeiten, den Key zu setzen:
//
//  1. EMPFOHLEN (wird NICHT mit eingecheckt):
//     Lege im Projekt-Hauptordner eine Datei namens ".env.local" an
//     und schreibe dort hinein:
//
//         VITE_OPENAI_API_KEY=sk-dein-key-hier
//
//     (Dateien mit ".local" stehen bereits in der .gitignore und
//      landen damit nicht im Git-Repository.)
//
//  2. SCHNELL ZUM TESTEN:
//     Trage den Key direkt unten als Fallback ein. ACHTUNG: bitte
//     keinen echten Key in Git committen!
//
// Hinweis: Da hier kein Backend verwendet wird, läuft der Aufruf
// direkt aus dem Browser. Der Key ist damit im ausgelieferten
// Frontend sichtbar. Für eine echte Veröffentlichung sollte der
// Aufruf über ein kleines Backend / eine Serverless-Funktion laufen.

export const OPENAI_API_KEY =
    import.meta.env.VITE_OPENAI_API_KEY || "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";

// Das Modell, das für Aufgaben-Generierung und Bewertung genutzt wird.
// gpt-4o-mini ist günstig und für diese Aufgaben gut geeignet.
// Alternativen: "gpt-4o" (stärker, teurer).
export const OPENAI_MODEL = "gpt-5-nano";
