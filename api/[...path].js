// =============================================================
//  Vercel Serverless Function – API-Einstiegspunkt
// =============================================================
// Auf Vercel gibt es keinen dauerhaft laufenden Server. Stattdessen wird
// jede Anfrage an /api/... an diese Function weitergereicht (der Dateiname
// "[...path].js" ist ein Catch-all und fängt /api/generate-task,
// /api/health usw. ab).
//
// Wir exportieren einfach die bestehende Express-App als Handler – Vercel
// ruft sie mit (req, res) auf, genau wie ein normaler Node-Server. Die App
// selbst enthält ihre Routen weiterhin unter "/api", daher passt die
// eingehende URL (z. B. /api/hint) ohne weitere Umschreibung.

export { default } from "../backend/app.js";
