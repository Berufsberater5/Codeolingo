# Codeolingo

Eine kleine Lern-App (React + Vite), die mit Hilfe der OpenAI-API
Programmieraufgaben generiert und den eingereichten Code bewertet.

## Architektur

- **Frontend** (`src/`): React-App, gebaut mit Vite.
- **Backend** (`backend/`): kleines Express-Backend, das die KI-Aufrufe
  übernimmt. Dadurch liegt der OpenAI-API-Key nur auf dem Server und ist
  **nicht** mehr im ausgelieferten Frontend sichtbar.

Das Frontend spricht nur mit dem Backend (`/api/...`); im Dev-Modus leitet
der Vite-Proxy diese Anfragen automatisch an das Backend weiter.

## Einrichtung

1. Abhängigkeiten installieren:

   ```bash
   npm install
   ```

2. API-Key setzen: Lege im Projekt-Hauptordner eine Datei `.env` an und
   trage deinen OpenAI-Key ein:

   ```bash
   OPENAI_API_KEY=sk-dein-key-hier
   # optional:
   OPENAI_MODEL=gpt-5-nano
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

## Endpunkte des Backends

- `POST /api/generate-task` – erzeugt eine neue Aufgabe
- `POST /api/evaluate-code` – bewertet den Code des Nutzers
- `POST /api/hint` – gibt einen (progressiven) Tipp zur Aufgabe
- `POST /api/explain-topic` – kurze Einführung zu einem Thema
- `POST /api/check-language` – prüft eine Sprache + besondere Themen
- `POST /api/suggest-topics` – schlägt weitere Themen zu einer Sprache vor
- `GET  /api/health` – einfacher Status-Check
