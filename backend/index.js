// =============================================================
//  Kleines Backend für Codeolingo
// =============================================================
// Startpunkt des Servers. Bindet die API-Routen ein und liefert in
// Produktion zusätzlich das gebaute Frontend (dist/) mit aus. Der
// OpenAI-API-Key bleibt so auf dem Server (nicht im Browser).
//
// Aufbau des Backends:
//   config.js    -> .env laden + Einstellungen (PORT, Model, Key)
//   openai.js    -> OpenAI-Client + askAI()-Helfer
//   prompts.js   -> die Prompts (WAS die KI gefragt wird)
//   schemas.js   -> Antwort-Struktur der KI (JSON-Schemas)
//   services.js  -> Fachlogik (Prompt + Schema + KI-Aufruf)
//   routes.js    -> HTTP-Schicht (alle /api-Routen)
//
// Endpunkte (Details siehe routes.js):
//   POST /api/generate-task   -> erzeugt eine neue Aufgabe
//   POST /api/evaluate-code   -> bewertet den Code des Nutzers
//   POST /api/hint            -> gibt einen (progressiven) Tipp zur Aufgabe
//   POST /api/explain-topic   -> kurze Einführung zu einem Thema
//   POST /api/check-language  -> prüft Sprache + besondere Themen
//   POST /api/suggest-topics  -> schlägt weitere Themen zu einer Sprache vor
//   GET  /api/health          -> einfacher Status-Check

import path from "node:path";
import express from "express";
import cors from "cors";

import { PORT, rootDir } from "./config.js";
import apiRoutes from "./routes.js";

const app = express();
app.use(cors());
app.use(express.json());

// Alle KI-Endpunkte hängen unter /api.
app.use("/api", apiRoutes);

// -------------------------------------------------------------
//  Production: gebautes Frontend ausliefern
// -------------------------------------------------------------
// Im Dev-Modus läuft das Frontend separat über Vite (Port 3000) und der
// Vite-Proxy leitet /api hierher. In Produktion gibt es keinen Vite-Server:
// Nach "npm run build" liegt das fertige Frontend in "dist/" und wird von
// diesem Backend mit ausgeliefert – dann genügt "npm run server".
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
