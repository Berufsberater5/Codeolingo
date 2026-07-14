# Ablaufplan der Webapp

Dieses Dokument beschreibt, **wie Codeolingo AI aufgebaut ist** und **welchen Weg der
Nutzer durch die App nimmt** – von der Startseite bis zur gelösten Aufgabe. Es ist
als Überblick gedacht; die Details der KI-Anbindung stehen im zweiten Dokument
[„Erklärung der KI-Aufgaben"](./KI-Aufgaben.md).

---

## 1. Architektur auf einen Blick

Codeolingo besteht aus zwei Teilen:

| Teil | Technik | Aufgabe |
| --- | --- | --- |
| **Frontend** | React (Vite), React Router, Tailwind | Die eigentliche App im Browser: Lernpfad, Editor, Aufgaben, Fortschritt |
| **Backend** | Node.js + Express | Dünner Proxy vor der OpenAI-API. Hält den API-Key geheim und liefert strukturierte KI-Antworten |

Wichtig: **Alle KI-Aufrufe laufen über das Backend**, nie direkt aus dem Browser.
So bleibt der `OPENAI_API_KEY` auf dem Server (siehe `src/api/openai.js`, Kommentar
oben, und `backend/openai.js`).

```
┌─────────────────────────┐        HTTPS/JSON        ┌────────────────────┐      ┌──────────────┐
│   Browser (React SPA)    │  ───────────────────▶    │  Backend (Express) │ ───▶ │  OpenAI API  │
│  - Lernpfad / Editor     │      POST /api/...       │  - Prompts         │      │ (gpt-5-nano) │
│  - Fortschritt (Storage) │  ◀───────────────────    │  - JSON-Schemas    │ ◀─── │              │
└─────────────────────────┘     strukturiertes JSON   │  - Fachlogik       │      └──────────────┘
                                                       └────────────────────┘
```

### Wo läuft was? (zwei Betriebsarten)

- **Lokal / Selbst-Hosting:** `backend/index.js` startet einen Express-Server, der
  zusätzlich das gebaute Frontend aus `dist/` ausliefert (`npm run server`). Im
  Dev-Modus läuft das Frontend separat über Vite (Port 3000); der Vite-Proxy leitet
  `/api` an das Backend (Port 3001) weiter.
- **Vercel:** Vercel liefert das statische Frontend selbst aus und startet die API
  als Serverless Function (`api/[...path].js`). Beide Betriebsarten teilen sich
  dieselbe Express-App aus `backend/app.js`.

---

## 2. Seiten & Routing

Das Routing wird in `src/main.jsx` mit `createBrowserRouter` definiert:

| Pfad | Seite | Zweck |
| --- | --- | --- |
| `/` | `Start.jsx` | Einstieg: Programmiersprache wählen |
| `/home` | `Home.jsx` | Lernpfad: Themen-Auswahl + Level-Knoten |
| `/task` | `Task.jsx` | **Herzstück:** Einführung, Aufgabe, Editor, Bewertung |
| `/lernen` | `Lernen.jsx` | Lern-/Theorie-Bereich |
| `/ueben` | `Ueben.jsx` | Wiederholung nicht bestandener Aufgaben |
| `/statistiken` | `Lernstatistiken.jsx` | Fortschritt, XP, Streak |
| `/einstellungen` | `Einstellungen.jsx` | Sprache, Themen, Theme, Export/Import |
| `*` | `NotFoundPage.jsx` | 404 |

Die App ist eine **Single Page Application (SPA)**: Navigation wechselt nur die
Komponente, kein voller Seiten-Reload. Beim Selbst-Hosten sorgt ein SPA-Fallback in
`backend/index.js` dafür, dass auch ein direkter Aufruf/Reload von z. B. `/home`
funktioniert.

---

## 3. Der Nutzerfluss (End-to-End)

```mermaid
flowchart TD
    A[Start /] -->|Sprache wählen| B[Home /home]
    B -->|Thema wählen| B
    B -->|Freies Level anklicken| C[Task /task]
    C --> D[Einführung zum Thema]
    D -->|"Los geht's"| E{Leveltyp?}
    E -->|standard| F[Editor: Code schreiben]
    E -->|gap| G[Lückentext: Bausteine einsetzen]
    E -->|error| H[Editor: fehlerhaften Code korrigieren]
    F --> I[Check]
    G --> I
    H --> I
    I -->|KI bewertet| J{Korrekt?}
    J -->|Ja| K[XP + Level als bestanden + evtl. Level-Up]
    J -->|Nein, 1. Versuch| L[In Übungsaufgaben speichern]
    K -->|Weiter| M{Letztes Level?}
    M -->|Nein| C
    M -->|Ja| B
    L --> C
```

### Schritt für Schritt

1. **Start (`/`)** – Der Nutzer wählt eine Programmiersprache. Ist es keine
   Standard-Sprache, prüft die KI sie und schlägt sprachtypische Themen vor
   (`checkLanguage`).

2. **Home / Lernpfad (`/home`)** – Anzeige der Themen (7 Grundthemen aus
   `BASE_TOPICS` + evtl. sprachspezifische). Pro Thema gibt es **10 Level**
   (`LEVEL_COUNT`), dargestellt als Knoten auf einem geschwungenen Pfad. Jeder Knoten
   hat einen von drei Zuständen:
   - **`done`** – bereits bestanden (Häkchen)
   - **`current`** – freigeschaltet, spielbar
   - **`locked`** – gesperrt (voriges Level noch nicht bestanden)

   Ein Level ist genau dann frei, wenn das **vorherige Level desselben Themas**
   bestanden wurde (`isLevelUnlocked`); Level 1 ist immer frei.

3. **Task – Einführung (`/task`)** – Vor der eigentlichen Aufgabe wird eine kurze
   Themen-Einführung (Erklärung + Code-Beispiel) gezeigt. Für Grundthemen ist sie
   **hartcodiert** (`src/data/topicIntros.js`) und sofort da; sonst kommt sie aus dem
   Cache oder von der KI (`explainTopic`).

4. **Task – Aufgabe** – Je nach **Leveltyp** wird eine andere Aufgabe von der KI
   geladen und anders dargestellt. Die Zuordnung Level → Typ steht in `LEVEL_TYPES`
   (`src/data/exampleTasks.js`):

   | Level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | Typ | standard | standard | **gap** | standard | **error** | standard | **gap** | standard | **error** | standard |

   - **standard** → freier Code-Editor (`CodeEditor.jsx`)
   - **gap** → Lückentext mit klickbaren Bausteinen (`GapExercise.jsx`)
   - **error** → fehlerhafter Code wird vorausgefüllt und soll korrigiert werden

   > Was der Code für jeden Typ genau tut und wie die KI ihn erzeugt, steht im
   > Dokument [KI-Aufgaben](./KI-Aufgaben.md).

5. **Check** – Der eingereichte Code (bzw. der zusammengesetzte Lückentext) wird von
   der KI bewertet (`evaluateCode`). Das Ergebnis erscheint als Popup mit Titel,
   Feedback und Tipp.

6. **Ergebnis**
   - **Korrekt:** +10 XP (`addXp`), Aktivität für die Tages-Streak wird notiert
     (`recordActivity`), das Level wird als bestanden markiert
     (`markLevelCompleted`). Steigt dabei das Nutzer-Level, gibt es ein Level-Up mit
     Konfetti. „Weiter" führt zum nächsten Level (oder zurück ins Menü, wenn es das
     letzte war).
   - **Falsch (erster Versuch):** Die Aufgabe wird in die Übungsaufgaben gelegt
     (`addPracticeTask`), damit sie später auf `/ueben` wiederholt werden kann.
     „Nochmal versuchen" schließt das Popup.

7. **Hilfe während der Aufgabe** – Der **Tipp-Button** liefert progressive Hilfe
   (`getHint`): 1. Klick = dezenter Denkanstoß, 2. Klick = konkreter Ansatz, 3. Klick
   = komplette Lösung. Der **🔄 Neue-Aufgabe-Button** verwirft die aktuelle Aufgabe
   und lässt eine neue generieren.

---

## 4. Fortschritt & Gamification (localStorage)

Es gibt **keine Nutzer-Datenbank** – der gesamte Fortschritt liegt lokal im Browser
unter dem Präfix `codeolingo:`.

| Key | Inhalt | Datei |
| --- | --- | --- |
| `codeolingo:completedLevels` | Bestandene Level je Thema, z. B. `{"Variablen":[1,2]}` | `src/utils/progress.js` |
| `codeolingo:xp` | Gesammelte XP (10 pro gelöster Aufgabe, 50 pro Nutzer-Level) | `src/utils/progress.js` |
| `codeolingo:practiceTasks` | Nicht bestandene Aufgaben zum Wiederholen | `src/utils/practice.js` |
| `codeolingo:*` (Streak, Einstellungen, Intro-Cache …) | weitere Zustände | `src/utils/streak.js`, `settings.js` |

### Export / Import / Backup

`src/utils/backup.js` bündelt **alle** `codeolingo:`-Keys in eine JSON-Datei
(Export) und stellt sie wieder her (Import – ersetzt den Fortschritt vollständig).
Genau dieses Format nutzt auch die Datei `Documentation/master.json`, um alle Level
freizuschalten.

---

## 5. Datenfluss eines KI-Aufrufs (Beispiel „Check")

```
Task.jsx  handleCheck()
   │  evaluateCode({ task, code, language, solution })
   ▼
src/api/openai.js  postJson("/api/evaluate-code", …)   ──POST──▶  backend/routes.js
                                                                      │  evaluateCode(...)
                                                                      ▼
                                                              backend/services.js
                                                                 prompts.evaluateCode(...)   → System-/User-Text
                                                                 schemas.evaluation          → erwartete JSON-Struktur
                                                                 askAI(...)                  → OpenAI (strict JSON-Schema)
                                                                      │
   Popup mit Ergebnis  ◀──JSON { correct, title, feedback, tips }──── zurück
```

Jeder KI-Endpunkt folgt demselben Muster: **Frontend-Funktion → `/api`-Route →
Service → `askAI()` → OpenAI → strukturiertes JSON zurück.** Details dazu im
nächsten Dokument.

---

## 6. Wichtige Dateien (Kurzreferenz)

**Frontend**
- `src/main.jsx` – Routing & App-Start
- `src/pages/Task.jsx` – Aufgaben-Ablauf (Einführung, Aufgabe, Check, Ergebnis)
- `src/pages/Home.jsx` – Lernpfad
- `src/components/GapExercise.jsx` – Lückentext-Interaktion
- `src/api/openai.js` – KI-Aufrufe ans Backend
- `src/utils/progress.js` / `practice.js` / `backup.js` – Fortschritt & Speicher
- `src/data/exampleTasks.js` – Level-Anzahl, Leveltypen, Grundthemen

**Backend**
- `backend/app.js` / `index.js` – Express-App & Server-Start
- `backend/routes.js` – alle `/api`-Endpunkte
- `backend/services.js` – Fachlogik pro Aufgabe
- `backend/prompts.js` – die Prompts (WAS die KI gefragt wird)
- `backend/schemas.js` – Antwort-Struktur (WIE die KI antwortet)
- `backend/openai.js` – OpenAI-Client + `askAI()`
- `backend/config.js` – `.env`, Port, Model, API-Key
