# Codeolingo

Eine kleine Lern-App (React + Vite), die mit Hilfe der Google Gemini API
Programmieraufgaben generiert und den eingereichten Code bewertet.

## Architektur

- **Frontend** (`src/`): React-App, gebaut mit Vite.
- **Backend** (`backend/`): kleines Express-Backend, das die KI-Aufrufe
  übernimmt. Dadurch liegt der Gemini-API-Key nur auf dem Server und ist
  **nicht** mehr im ausgelieferten Frontend sichtbar.

Das Frontend spricht nur mit dem Backend (`/api/...`); im Dev-Modus leitet
der Vite-Proxy diese Anfragen automatisch an das Backend weiter.

## Einrichtung

1. Abhängigkeiten installieren:

   ```bash
   npm install
   ```

2. API-Key setzen: Lege im Projekt-Hauptordner eine Datei `.env` an und
   trage deinen Gemini-Key ein:

   ```bash
   GEMINI_API_KEY=dein-gemini-api-key-hier
   # optional:
   GEMINI_MODEL=gemini-3.8-flash
   PORT=3001
   ```

   Die `.env` wird nicht ins Git eingecheckt.

## Starten

Frontend **und** Backend zusammen mit einem Befehl (empfohlen):

```bash
npm run dev
```

Die App ist dann im Browser unter **http://localhost:3000** erreichbar.

Oder beide einzeln in zwei Terminals:

```bash
npm run server   # Backend  -> http://localhost:3001
npm run client   # Frontend -> http://localhost:3000
```

## Produktiv-Build

Im Produktivbetrieb gibt es keinen Vite-Server. Stattdessen wird das
Frontend gebaut und vom Backend mit ausgeliefert:

```bash
npm run build    # erzeugt das Frontend in dist/
npm run server   # Backend liefert dist/ + API aus
```

Die komplette App ist dann unter **http://localhost:3001** erreichbar
(API und Frontend über denselben Port, inkl. SPA-Routing).

## Deployment auf Vercel

Die App ist für Vercel vorbereitet: Das Frontend wird statisch ausgeliefert,
das Express-Backend läuft als **Serverless Function** unter `/api`.

Beteiligte Dateien:

- `backend/app.js` – die reine Express-App (CORS, JSON, `/api`-Routen) **ohne**
  `app.listen`. Wird lokal **und** auf Vercel genutzt.
- `api/[...path].js` – Vercel-Function: exportiert `backend/app.js` als Handler
  und fängt alle `/api/...`-Anfragen ab.
- `vercel.json` – Vite-Build, SPA-Fallback (alles außer `/api` → `index.html`)
  und ein Function-Timeout von 60 s (die KI-Aufrufe können etwas dauern).

`backend/index.js` (lokaler Server mit `dist/`-Auslieferung) wird auf Vercel
**nicht** verwendet.

### Schritte

1. Repository zu GitHub pushen (falls noch nicht geschehen).
2. Auf [vercel.com](https://vercel.com) das Repo importieren. Vercel erkennt
   Vite automatisch (Build `npm run build`, Output `dist`) – nichts anpassen.
3. **Environment Variable setzen** unter *Settings → Environment Variables*:
   - `GEMINI_API_KEY` = dein Key (Pflicht)
   - `GEMINI_MODEL` = z. B. `gemini-3.8-flash` (optional)
4. **Deploy** klicken. Nach dem Build ist die App unter der Vercel-URL
   erreichbar; das Frontend spricht per `/api` automatisch dieselbe Domain an.

> Hinweis: `PORT` wird auf Vercel ignoriert. Der Fortschritt der Nutzer liegt
> im Browser (localStorage) – es wird keine Datenbank benötigt.

## Endpunkte des Backends

- `POST /api/generate-task` – erzeugt eine neue Aufgabe
- `POST /api/generate-gap-task` – Lückentext-Aufgabe
- `POST /api/generate-error-task` – Fehlersuch-Aufgabe
- `POST /api/evaluate-code` – bewertet den Code des Nutzers
- `POST /api/hint` – gibt einen (progressiven) Tipp zur Aufgabe
- `POST /api/explain-topic` – kurze Einführung zu einem Thema
- `POST /api/check-language` – prüft eine Sprache + besondere Themen
- `POST /api/suggest-topics` – schlägt weitere Themen zu einer Sprache vor
- `GET  /api/health` – einfacher Status-Check
