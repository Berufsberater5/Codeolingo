# Erklärung der KI-Aufgaben

Dieses Dokument erklärt, **wie die KI in Codeolingo eingebunden ist** und **was bei
jeder einzelnen KI-Aufgabe passiert** – vom Prompt über die Antwort-Struktur bis zur
Nachbearbeitung im Code. Der allgemeine App-Ablauf steht im Dokument
[„Ablaufplan der Webapp"](./Ablaufplan-Webapp.md).

---

## 1. Wie die KI überhaupt eingebunden ist

### Der Weg jeder Anfrage

Das Frontend ruft **nie direkt** OpenAI auf, sondern immer das eigene Backend. Damit
bleibt der API-Key auf dem Server. Jeder KI-Vorgang läuft über dieselbe Kette:

```
Frontend (src/api/openai.js)
   → POST /api/…            (backend/routes.js  – prüft Eingaben)
   → Service               (backend/services.js – Fachlogik)
   → askAI()               (backend/openai.js   – OpenAI-Aufruf)
   → OpenAI-Modell
   → strukturiertes JSON zurück
```

Getrennt werden dabei bewusst drei Dinge:

| Datei | Verantwortung | Merksatz |
| --- | --- | --- |
| `prompts.js` | **Was** wird gefragt? (System- + User-Text) | Der Inhalt |
| `schemas.js` | **Wie** muss die Antwort aussehen? (JSON-Schema) | Die Form |
| `services.js` | Prompt + Schema zusammenführen, aufrufen, Antwort nachbearbeiten | Die Logik |

### Structured Output statt „Text parsen"

Der zentrale Helfer ist `askAI()` in `backend/openai.js`:

```js
const response = await client.chat.completions.create({
    model: OPENAI_MODEL,
    messages: [
        { role: "system", content: system },
        { role: "user", content: user },
    ],
    response_format: {
        type: "json_schema",
        json_schema: { name: schemaName, strict: true, schema },
    },
});
return JSON.parse(response.choices[0].message.content);
```

Der Knackpunkt ist `response_format: { type: "json_schema", strict: true }` –
**Structured Output**. Statt freien Fließtext zurückzugeben, **zwingt** das Modell
sich, ein JSON zu liefern, das exakt dem übergebenen Schema entspricht:

- **`strict: true`** → das Modell darf keine zusätzlichen Felder erfinden und keine
  Pflichtfelder weglassen. Die Struktur ist garantiert.
- Dadurch können wir die Antwort einfach mit `JSON.parse(...)` einlesen und direkt
  weiterverwenden – **kein fragiles Text-Parsing, keine Regex-Bastelei**.
- Beispiel: Für die Bewertung ist immer `{ correct, title, feedback, tips }`
  garantiert vorhanden (siehe `schemas.evaluation`).

#### Verhältnis zu „Function Calling"

Structured Output ist eng verwandt mit **Function Calling / Tool Use**:

- Bei **Function Calling** beschreibt man dem Modell eine Funktion samt Parameter-
  Schema; das Modell entscheidet, ob/wie es sie aufruft, und liefert die Argumente
  als JSON nach diesem Schema.
- **Structured Output** nutzt denselben Schema-Mechanismus (JSON-Schema), aber ohne
  den Umweg „Funktion". Man sagt direkt: „Antworte in genau dieser Form."

Codeolingo braucht keine Funktionen, die die KI *ausführt* – es braucht nur
**verlässlich strukturierte Daten**. Deshalb wird bewusst der direkte Weg
(`json_schema`) statt Function Calling verwendet. Man kann es so sehen: Jeder
Endpunkt ist quasi eine „Funktion", deren Rückgabe-Schema in `schemas.js` steht –
nur dass das Backend die Auswertung übernimmt, nicht das Modell.

### Modell & Konfiguration

Das Modell kommt aus der `.env` (`OPENAI_MODEL`, Standard `gpt-5-nano`, siehe
`backend/config.js`). `GET /api/health` zeigt zur Kontrolle, ob ein Key gesetzt ist
und welches Modell aktiv ist.

---

## 2. Überblick: alle KI-Endpunkte

Alle Routen liegen unter `/api` (`backend/routes.js`). Jede hat einen Prompt
(`prompts.js`) und ein Antwort-Schema (`schemas.js`).

| Endpunkt | Service | Antwort-Schema | Zweck |
| --- | --- | --- | --- |
| `POST /generate-task` | `generateTask` | `task` | Standard-Aufgabe (freier Code) |
| `POST /generate-gap-task` | `generateGapTask` | `gapTask` | Lückentext-Aufgabe |
| `POST /generate-error-task` | `generateErrorTask` | `errorTask` | Fehlersuch-Aufgabe |
| `POST /evaluate-code` | `evaluateCode` | `evaluation` | Nutzer-Code bewerten |
| `POST /hint` | `getHint` | `hint` | Progressiver Tipp |
| `POST /explain-topic` | `explainTopic` | `topicExplanation` | Kurze Themen-Einführung |
| `POST /check-language` | `checkLanguage` | `languageCheck` | Sprache prüfen + Sonderthemen |
| `POST /suggest-topics` | `suggestTopics` | `topicSuggestions` | Weitere Themen vorschlagen |

---

## 3. Die drei Aufgaben-Typen im Detail

Jedes Level hat einen Typ (`LEVEL_TYPES` in `src/data/exampleTasks.js`). Alle drei
Typen bekommen als Eingabe **Thema, Level und Sprache** und liefern die Aufgabe als
strukturiertes JSON. Die Beispiele im Prompt zieht `buildExamplesText()` zufällig aus
`src/data/examples/*` – passend zur Schwierigkeit des Levels, damit sich Aufgaben
nicht wiederholen.

### 3.1 Standard-Aufgabe (`generateTask`)

**Ziel:** Der Nutzer liest eine Aufgabenstellung und schreibt selbst Code im Editor.

- **Prompt** (`prompts.generateTask`): Bittet um genau eine Anfänger-Aufgabe zum
  Thema, mit **eindeutiger, überprüfbarer** Anforderung (konkrete Werte + erwartetes
  Ergebnis). Die Lösung darf im Aufgabentext **nicht** verraten werden.
- **Schema** (`schemas.task`): `{ task, solution, difficulty }`. Die `solution` wird
  dem Nutzer **nie gezeigt** – sie dient nur der späteren Bewertung als Referenz.
- **Nachbearbeitung:** keine – das JSON geht direkt zurück.
- **Frontend:** `task.task` als Überschrift, darunter der Code-Editor.

### 3.2 Lückentext-Aufgabe (`generateGapTask`, Typ `gap`)

**Ziel:** Fertiger Code mit Lücken; der Nutzer setzt aus klickbaren Bausteinen die
richtigen ein.

- **Prompt** (`prompts.generateGapTask`): Die KI liefert **korrekten** Code, in dem
  2–3 zentrale Stellen als `[[1]]`, `[[2]]`, `[[3]]` markiert sind, dazu die exakten
  Antworten und 1–3 falsche Ablenker (Distraktoren). Wie groß die Lücken sein sollen,
  hängt vom Level ab (`blockSizeHint`: kleine Bausteine unten, ganze Ausdrücke oben).

  Der Prompt enthält mehrere **harte Regeln**, damit die Aufgabe lösbar ist:
  - **Keine Überlappung:** Ein Wert, der zur Lücke gehört, darf nicht zusätzlich
    außerhalb stehen (sonst z. B. `% 2 === 0 0`).
  - **Kein nackter Literalwert** als Lücke (keine bloße Zahl `5`) – auch nicht, wenn
    die Aufgabe den Wert nennt.
  - **Nicht bloß der Deklarationsname** (`let [[1]] = 5`), weil der nur ein Etikett
    ist. Die Lücke soll ein **logiktragender** Baustein sein (Ausdruck, Operator,
    Schlüsselwort).
  - Jeder Ablenker muss **echt falsch** sein.

- **Schema** (`schemas.gapTask`): `{ task, code, answers, distractors, difficulty }`.

- **Nachbearbeitung** (`services.generateGapTask`): Das Backend baut die Aufgabe
  **deterministisch** zusammen, damit alles garantiert zueinander passt:
  - `normalizeCode()` – wörtliche `\n`/`\t` in echte Zeilenumbrüche wandeln.
  - `buildGapSolution(code, answers)` – die Musterlösung durch Einsetzen der
    Antworten in die `[[i]]`-Marker.
  - `buildGapBlocks(answers, distractors)` + `shuffle()` – die klickbaren Bausteine
    (alle Antworten + Ablenker, gemischt).
  - **Retry-Schleife (bis zu 3 Versuche):** akzeptiert nur, wenn (a) die Zahl der
    Lücken zur Zahl der Antworten passt (`countGapMarkers`), (b) **keine** Antwort
    ein nackter Literalwert ist (`isBareLiteral`), (c) **keine** Lücke bloß den
    Deklarationsnamen ausblendet (`hasDeclarationNameBlank`) und (d) der mit den
    Antworten **zusammengesetzte Code syntaktisch gültig** ist
    (`assembledCodeLooksValid` – kompiliert JS per `new Function`, ohne es
    auszuführen). Punkt (d) fängt kaputte Lückentexte ab (z. B. `% 2 === 0 0`,
    doppelte Klammern). So werden schlechte Lücken deterministisch aussortiert,
    nicht nur per Prompt.

- **Frontend** (`GapExercise.jsx`): `parseTemplate()` zerlegt den Code in Text +
  Lücken. Klickt der Nutzer einen Baustein, füllt er die nächste offene Lücke; sind
  alle gefüllt, wird der zusammengesetzte Code über `onAssemble()` gemeldet und dann
  **ganz normal** über `evaluateCode` geprüft.

### 3.3 Fehlersuch-Aufgabe (`generateErrorTask`, Typ `error`)

**Ziel:** Fehlerhafter Code ist vorausgefüllt; der Nutzer findet und behebt die
Fehler.

- **Prompt** (`prompts.generateErrorTask`): Kurzer Code mit **mindestens 2 echten
  Fehlern** (Syntax-, Logik- oder Ausgabefehler), die tatsächlich verhindern, dass
  der Code das gewünschte Ergebnis liefert – keine Scheinfehler. Wo der Fehler steckt,
  wird nicht verraten.
- **Schema** (`schemas.errorTask`): `{ task, code, solution, difficulty }`. `code`
  ist die fehlerhafte Fassung (kommt in den Editor), `solution` die korrigierte.
- **Nachbearbeitung** (`services.generateErrorTask`):
  - `normalizeCode()` für `code` und `solution`.
  - **Retry-Schleife (bis zu 3 Versuche):** `countCodeDifferences(code, solution)`
    zählt die abweichenden Zeilen als Näherung für die Fehlerzahl. Akzeptiert wird
    erst, wenn sich beide an **mindestens 2 Zeilen** unterscheiden – sonst wäre „der
    Fehler nicht da". Das jeweils beste Ergebnis bleibt als Fallback erhalten.
- **Frontend:** Der fehlerhafte `code` wird direkt in den Editor gelegt
  (`Task.jsx`, `levelType === "error"`), der Nutzer korrigiert und drückt Check.

---

## 4. Bewertung, Tipps und weitere KI-Dienste

### 4.1 Code bewerten (`evaluateCode`)

Bei jedem „Check" – egal welcher Aufgaben-Typ – wird der eingereichte Code bewertet.

- **Prompt** (`prompts.evaluateCode`): Bekommt Aufgabe, (optional) Referenzlösung und
  den Nutzer-Code. Wichtige Vorgaben: **inhaltlich** bewerten, nicht nach Stil;
  gleichwertige Lösungen akzeptieren; leerer/themenfremder Code = `correct: false`.
- **Schema** (`schemas.evaluation`): `{ correct, title, feedback, tips }`.
- **Frontend:** `correct` steuert das Erfolgs-/Fehler-Popup, vergibt XP und schaltet
  ggf. das nächste Level frei.

### 4.2 Progressiver Tipp (`getHint`)

- **Prompt** (`prompts.hint`): Drei Stufen über `hintsUsed` gesteuert
  (`HINT_INSTRUCTIONS`): `0` = kleiner Denkanstoß, `1` = konkreter Ansatz, `2` =
  komplette Lösung mit Code. Die Referenzlösung wird der KI **nur in der letzten
  Stufe** mitgegeben, damit der finale Tipp passt.
- **Schema** (`schemas.hint`): `{ hint, isSolution }`.
- **Sicherheitsnetz** (`services.getHint`): `isSolution` wird serverseitig nur dann
  auf `true` gelassen, wenn die Stufe das erlaubt – die Lösung kann so nicht zu früh
  „durchrutschen".

### 4.3 Themen-Einführung (`explainTopic`)

- **Prompt** (`prompts.explainTopic`): Kurze, ermutigende Erklärung (2–4 Sätze) plus
  ein Mini-Code-Beispiel.
- **Schema** (`schemas.topicExplanation`): `{ explanation, example }`.
- **Nur bei Bedarf:** Für Grundthemen sind Einführungen hartcodiert
  (`src/data/topicIntros.js`) und werden gecacht – die KI wird nur für unbekannte
  Themen/Sprachen gefragt.

### 4.4 Sprache prüfen (`checkLanguage`)

- **Prompt** (`prompts.checkLanguage`): Prüft, ob die Eingabe eine echte
  Programmiersprache ist, nennt den korrekten Namen und **genau 2** sprachtypische
  Themen (ohne die allgemeinen `BASE_TOPICS` doppelt zu nennen).
- **Schema** (`schemas.languageCheck`): `{ isLanguage, canonicalName, specialTopics }`.

### 4.5 Themen vorschlagen (`suggestTopics`)

- **Prompt** (`prompts.suggestTopics`): Schlägt 6 sprachtypische Themen vor – ohne
  Grundthemen und ohne bereits vorhandene.
- **Schema** (`schemas.topicSuggestions`): `{ topics: [...] }`.
- **Nachbearbeitung:** `filterSuggestedTopics()` entfernt Grundthemen, Duplikate und
  bereits vorhandene und begrenzt auf 6.

---

## 5. Warum dieser Aufbau? (Design-Entscheidungen)

- **Structured Output überall:** Jede KI-Antwort ist maschinenlesbar garantiert – die
  App muss nie „raten", ob ein Feld da ist. Das macht die UI robust gegen
  KI-Ausreißer.
- **Prompt + Schema + Service getrennt:** Prompts lassen sich anpassen, ohne die
  Antwort-Struktur oder die Logik anzufassen (und umgekehrt).
- **Deterministische Nachbearbeitung statt blindem Vertrauen:** Gerade bei Gap- und
  Error-Aufgaben reicht der Prompt allein nicht. Die Retry-/Validierungslogik in
  `services.js` (`isBareLiteral`, `hasDeclarationNameBlank`, `assembledCodeLooksValid`,
  `countCodeDifferences`, `countGapMarkers`) fängt schlechte KI-Ausgaben **im Code**
  ab – dafür gibt es auch Tests in `backend/services.test.js`.
- **Key bleibt serverseitig:** Alle Aufrufe über das Backend, der Browser sieht den
  OpenAI-Key nie.
