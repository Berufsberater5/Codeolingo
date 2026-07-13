// =============================================================
//  Express-App (ohne Server-Start)
// =============================================================
// Baut die reine API-App auf: CORS, JSON-Parsing und alle /api-Routen.
// Bewusst OHNE app.listen() und OHNE Ausliefern von dist/ – dadurch ist
// dieselbe App an zwei Stellen nutzbar:
//   - backend/index.js  -> lokaler/eigener Server (mit listen + dist)
//   - api/[...path].js   -> Vercel Serverless Function (nur diese App)

import express from "express";
import cors from "cors";

import apiRoutes from "./routes.js";

const app = express();
app.use(cors());
app.use(express.json());

// Alle KI-Endpunkte hängen unter /api.
app.use("/api", apiRoutes);

export default app;
