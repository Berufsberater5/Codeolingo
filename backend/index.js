// =============================================================
//  Lokaler / eigener Server für Codeolingo
// =============================================================
// Startpunkt beim lokalen Entwickeln und beim Selbst-Hosten (VPS o. Ä.).
// Nutzt die Express-App aus app.js und ergänzt zwei Dinge, die es nur bei
// einem dauerhaft laufenden Server braucht:
//   1. das gebaute Frontend (dist/) mit ausliefern
//   2. den Server tatsächlich starten (app.listen)
//
// Auf Vercel wird DIESE Datei NICHT verwendet – dort liefert Vercel das
// statische Frontend selbst aus und startet die API als Serverless Function
// (siehe api/[...path].js). Der OpenAI-API-Key bleibt in beiden Fällen auf
// dem Server (nicht im Browser).
//
// Aufbau des Backends:
//   config.js    -> .env laden + Einstellungen (PORT, Model, Key)
//   openai.js    -> OpenAI-Client + askAI()-Helfer
//   prompts.js   -> die Prompts (WAS die KI gefragt wird)
//   schemas.js   -> Antwort-Struktur der KI (JSON-Schemas)
//   services.js  -> Fachlogik (Prompt + Schema + KI-Aufruf)
//   routes.js    -> HTTP-Schicht (alle /api-Routen)
//   app.js       -> Express-App (CORS, JSON, /api) – ohne listen
//
// Endpunkte (Details siehe routes.js):
//   POST /api/generate-task        -> erzeugt eine neue Aufgabe
//   POST /api/generate-gap-task    -> Lückentext-Aufgabe
//   POST /api/generate-error-task  -> Fehlersuch-Aufgabe
//   POST /api/evaluate-code        -> bewertet den Code des Nutzers
//   POST /api/hint                 -> gibt einen (progressiven) Tipp
//   POST /api/explain-topic        -> kurze Einführung zu einem Thema
//   POST /api/check-language       -> prüft Sprache + besondere Themen
//   POST /api/suggest-topics       -> schlägt weitere Themen vor
//   GET  /api/health               -> einfacher Status-Check

import path from "node:path";
import express from "express";

import { PORT, rootDir } from "./config.js";
import app from "./app.js";

// -------------------------------------------------------------
//  Production (Selbst-Hosting): gebautes Frontend ausliefern
// -------------------------------------------------------------
// Im Dev-Modus läuft das Frontend separat über Vite (Port 3000) und der
// Vite-Proxy leitet /api hierher. Beim Selbst-Hosten gibt es keinen
// Vite-Server: Nach "npm run build" liegt das fertige Frontend in "dist/"
// und wird von diesem Server mit ausgeliefert – dann genügt "npm run server".
const distPath = path.join(rootDir, "dist");

app.use(express.static(distPath));

// SPA-Fallback: alle übrigen GET-Anfragen (keine /api-Routen) liefern die
// index.html aus, damit das clientseitige Routing (z. B. ein direkter Aufruf
// von /home oder ein Reload) funktioniert.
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
