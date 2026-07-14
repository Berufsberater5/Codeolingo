# Beispiel-Aufrufe je KI-Abfrage (Structured Output)

Dieses Dokument zeigt für **jede der 8 KI-Abfragen** einen konkreten Beispiel-Aufruf:
- den **Request**, so wie ihn `askAI()` (`backend/openai.js`) an OpenAI schickt –
  inklusive `response_format` mit dem JSON-Schema (**Structured Output**), und
- eine passende **strukturierte Antwort**, wie sie zurückkommt.

Konzeptueller Hintergrund steht in [KI-Aufgaben.md](./KI-Aufgaben.md); der App-Ablauf
in [Ablaufplan-Webapp.md](./Ablaufplan-Webapp.md).

> **So liest du die Beispiele:** Jeder Request ist das Objekt, das an
> `client.chat.completions.create({...})` übergeben wird. `model` kommt aus der `.env`
> (`OPENAI_MODEL`, Standard `gpt-5-nano`). `strict: true` erzwingt, dass die Antwort
> exakt dem `schema` entspricht. Lange Prompt-Texte sind mit `…` gekürzt; die
> vollständigen Vorlagen stehen in `backend/prompts.js`, die Schemas in
> `backend/schemas.js`.

---

## 1. Aufgabe generieren — `POST /api/generate-task`  ·  schemaName `task`

**Request**
```js
{
  model: "gpt-5-nano",
  messages: [
    {
      role: "system",
      content:
        "Du bist ein freundlicher Programmier-Lehrer für die Sprache JavaScript. " +
        "Du erstellst kurze, klar formulierte Programmieraufgaben für Anfänger auf Deutsch."
    },
    {
      role: "user",
      content:
        "Erstelle GENAU EINE neue Programmieraufgabe.\n\n" +
        "Thema: Schleifen\n" +
        "Programmiersprache: JavaScript\n" +
        "Level: 4 (das entspricht Schwierigkeitsgrad 4 von 10).\n\n" +
        "Hier sind Beispielaufgaben zu diesem Thema (NICHT kopieren, nur als Orientierung nutzen):\n" +
        "- (Schwierigkeit 4) Gib mit einer for-Schleife die Zahlen 1 bis 10 aus.\n  Beispiel-Lösung: for (let i = 1; i <= 10; i++) { console.log(i); }\n" +
        "… (weitere Beispiele) …\n\n" +
        "Anforderungen:\n" +
        "- Die Aufgabe muss das Konzept „Schleifen\" zwingend erfordern …\n" +
        "- Sie muss eine EINDEUTIGE, überprüfbare Anforderung haben …\n" +
        "- Verrate die Lösung NICHT im Aufgabentext …\n\n" +
        "Antwortfelder: \"task\", \"solution\", \"difficulty\"."
    }
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "task",
      strict: true,
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          task:       { type: "string",  description: "Der Aufgabentext für den Nutzer." },
          solution:   { type: "string",  description: "Eine korrekte Beispiel-Lösung (nur zur internen Bewertung, wird dem Nutzer NICHT gezeigt)." },
          difficulty: { type: "integer", description: "Gewählter Schwierigkeitsgrad von 1 bis 10." }
        },
        required: ["task", "solution", "difficulty"]
      }
    }
  }
}
```

**Antwort (strukturiert)**
```json
{
  "task": "Berechne mit einer Schleife die Summe aller Zahlen von 1 bis 50 und gib das Ergebnis mit console.log aus. Erwartete Ausgabe: 1275.",
  "solution": "let summe = 0;\nfor (let i = 1; i <= 50; i++) {\n  summe += i;\n}\nconsole.log(summe);",
  "difficulty": 4
}
```

---

## 2. Lückentext-Aufgabe — `POST /api/generate-gap-task`  ·  schemaName `gap_task`

**Request**
```js
{
  model: "gpt-5-nano",
  messages: [
    {
      role: "system",
      content:
        "Du bist ein freundlicher Programmier-Lehrer für die Sprache JavaScript. " +
        "Du erstellst Lückentext-Aufgaben für Anfänger auf Deutsch."
    },
    {
      role: "user",
      content:
        "Erstelle GENAU EINE Lückentext-Aufgabe.\n\n" +
        "Thema: Schleifen\nProgrammiersprache: JavaScript\nLevel: 3 (Schwierigkeitsgrad 3 von 10).\n\n" +
        "… Beispielaufgaben …\n\n" +
        "So baust du die Aufgabe auf:\n" +
        "- \"task\": Kurze Beschreibung, WAS das Programm tun soll …\n" +
        "- \"code\": Vollständiger, KORREKTER Code mit 2–3 Lücken [[1]], [[2]], [[3]] …\n" +
        "- \"answers\": exakte Füllung JE Lücke, in Reihenfolge …\n" +
        "- \"distractors\": 1–3 plausible, aber FALSCHE Bausteine …\n\n" +
        "WICHTIGE REGELN: kein nackter Literalwert als Lücke, keine Überlappung, " +
        "kein bloßer Deklarationsname, genau eine richtige Lösung je Lücke … " +
        "Beispiel: code \"for (let i = [[1]]; i <= 20; i [[2]]) { … }\", " +
        "answers [\"2\", \"+= 2\"], distractors [\"1\", \"-= 2\"]."
    }
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "gap_task",
      strict: true,
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          task:        { type: "string", description: "Beschreibung, was das fertige Programm tun soll." },
          code:        { type: "string", description: "Vollständiger Code mit Lücken, markiert als [[1]], [[2]], …" },
          answers:     { type: "array",  items: { type: "string" }, description: "Für jede Lücke die exakte Füllung, in Reihenfolge (answers[0] gehört in [[1]])." },
          distractors: { type: "array",  items: { type: "string" }, description: "Plausible, aber falsche Bausteine (gleiche Kategorie wie die richtigen Füllungen)." },
          difficulty:  { type: "integer", description: "Gewählter Schwierigkeitsgrad von 1 bis 10." }
        },
        required: ["task", "code", "answers", "distractors", "difficulty"]
      }
    }
  }
}
```

**Antwort (strukturiert)**
```json
{
  "task": "Gib mit einer for-Schleife alle geraden Zahlen von 2 bis 20 aus.",
  "code": "for (let i = 2; i <= 20; i [[1]]) {\n  console.log(i);\n}",
  "answers": ["+= 2"],
  "distractors": ["-= 2", "++"],
  "difficulty": 3
}
```

> Aus dieser Antwort baut `services.generateGapTask` deterministisch die spielbare
> Aufgabe: `blocks` (gemischt aus answers + distractors) und `solution`
> (Antworten in die `[[i]]` eingesetzt). Zusätzlich wird geprüft, dass der
> zusammengesetzte Code gültig ist – sonst neuer Versuch.

---

## 3. Fehlersuch-Aufgabe — `POST /api/generate-error-task`  ·  schemaName `error_task`

**Request**
```js
{
  model: "gpt-5-nano",
  messages: [
    {
      role: "system",
      content:
        "Du bist ein freundlicher Programmier-Lehrer für die Sprache JavaScript. " +
        "Du erstellst \"Finde den Fehler\"-Aufgaben für Anfänger auf Deutsch."
    },
    {
      role: "user",
      content:
        "Erstelle GENAU EINE Fehlersuch-Aufgabe.\n\n" +
        "Thema: Bedingungen\nProgrammiersprache: JavaScript\nLevel: 5 (Schwierigkeitsgrad 5 von 10).\n\n" +
        "… Beispielaufgaben …\n\n" +
        "- \"task\": WAS der Code tun soll (mit erwartetem Ergebnis) + Aufforderung, " +
        "die Fehler zu finden. Verrate NICHT, wo der Fehler steckt.\n" +
        "- \"code\": Kurzer Code mit MINDESTENS 2 echten Fehlern …\n" +
        "- \"solution\": derselbe Code mit ALLEN behobenen Fehlern, unterscheidet sich " +
        "an mind. 2 Stellen …\n" +
        "- \"difficulty\": 1 bis 10."
    }
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "error_task",
      strict: true,
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          task:       { type: "string",  description: "Beschreibung des Ziels + Aufforderung, den Fehler zu beheben." },
          code:       { type: "string",  description: "Fehlerhafter Code, der im Editor vorausgefüllt wird." },
          solution:   { type: "string",  description: "Der korrigierte, lauffähige Code." },
          difficulty: { type: "integer", description: "Gewählter Schwierigkeitsgrad von 1 bis 10." }
        },
        required: ["task", "code", "solution", "difficulty"]
      }
    }
  }
}
```

**Antwort (strukturiert)**
```json
{
  "task": "Die Funktion soll für gerade Zahlen \"gerade\" und sonst \"ungerade\" zurückgeben. Finde und behebe die Fehler.",
  "code": "function pruefe(n) {\n  if (n % 2 = 0) {\n    return \"ungerade\";\n  }\n  return \"gerade\";\n}",
  "solution": "function pruefe(n) {\n  if (n % 2 === 0) {\n    return \"gerade\";\n  }\n  return \"ungerade\";\n}",
  "difficulty": 5
}
```

> `services.generateErrorTask` zählt per `countCodeDifferences` die abweichenden
> Zeilen (hier 2) und akzeptiert erst ab **mindestens 2** Unterschieden.

---

## 4. Code bewerten — `POST /api/evaluate-code`  ·  schemaName `evaluation`

**Request**
```js
{
  model: "gpt-5-nano",
  messages: [
    {
      role: "system",
      content:
        "Du bist ein fairer, freundlicher Programmier-Lehrer für JavaScript. " +
        "Du bewertest die Lösung eines Anfängers auf Deutsch. Sei ermutigend, aber ehrlich."
    },
    {
      role: "user",
      content:
        "Aufgabe:\nBerechne die Summe aller Zahlen von 1 bis 50 …\n\n" +
        "Referenzlösung (eine mögliche korrekte Lösung …):\n```\nlet summe = 0;\nfor (let i = 1; i <= 50; i++) summe += i;\nconsole.log(summe);\n```\n\n" +
        "Eingereichter Code des Nutzers:\n```\nlet s = 0;\nfor (let i = 1; i <= 50; i++) { s += i; }\nconsole.log(s);\n```\n\n" +
        "Bewerte, ob der Code die Aufgabe löst. Felder: \"correct\", \"title\", \"feedback\", \"tips\". " +
        "Reine Stil-/Namensfragen dürfen \"correct\" NICHT auf false setzen …"
    }
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "evaluation",
      strict: true,
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          correct:  { type: "boolean" },
          title:    { type: "string" },
          feedback: { type: "string" },
          tips:     { type: "string" }
        },
        required: ["correct", "title", "feedback", "tips"]
      }
    }
  }
}
```

**Antwort (strukturiert)**
```json
{
  "correct": true,
  "title": "Richtig!",
  "feedback": "Deine Schleife addiert korrekt alle Zahlen von 1 bis 50 und gibt 1275 aus. Der andere Variablenname ist völlig in Ordnung.",
  "tips": "Für solche Summen gibt es auch die Formel n*(n+1)/2 – praktisch, um das Ergebnis schnell zu prüfen."
}
```

---

## 5. Tipp geben (progressiv) — `POST /api/hint`  ·  schemaName `hint`

**Request** (Beispiel: `hintsUsed = 0` → dezenter Denkanstoß)
```js
{
  model: "gpt-5-nano",
  messages: [
    {
      role: "system",
      content:
        "Du bist ein geduldiger, freundlicher Programmier-Lehrer für JavaScript. " +
        "Du hilfst einem Anfänger auf Deutsch weiter, ohne ihn zu entmutigen."
    },
    {
      role: "user",
      content:
        "Aufgabe:\nBerechne die Summe aller Zahlen von 1 bis 50 …\n\n" +
        "Bisheriger Code des Nutzers:\n```\nlet summe = 0;\n```\n\n" +
        "Gib nur EINEN kleinen, dezenten Denkanstoß in ein bis zwei Sätzen. " +
        "Verrate die Lösung NICHT und schreibe keinen Lösungscode.\n" +
        "Antworte kurz und ermutigend."
    }
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "hint",
      strict: true,
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          hint:       { type: "string",  description: "Der Tipp bzw. die Erklärung für den Nutzer." },
          isSolution: { type: "boolean", description: "true, wenn der Tipp bereits die komplette Lösung zeigt." }
        },
        required: ["hint", "isSolution"]
      }
    }
  }
}
```

**Antwort (strukturiert)**
```json
{
  "hint": "Guter Anfang! Überlege, wie du mit einer Schleife nacheinander jede Zahl zu deiner Variable summe dazuzählen kannst.",
  "isSolution": false
}
```

> Die Stufe steuert `hintsUsed`: `0` = Denkanstoß, `1` = konkreter Ansatz, `2` =
> komplette Lösung (`isSolution: true`, Referenzlösung wird dann mitgeschickt).
> `services.getHint` erzwingt zusätzlich, dass `isSolution` in frühen Stufen nie
> `true` wird.

---

## 6. Themen-Einführung — `POST /api/explain-topic`  ·  schemaName `topic_explanation`

**Request**
```js
{
  model: "gpt-5-nano",
  messages: [
    {
      role: "system",
      content:
        "Du bist ein freundlicher Programmier-Lehrer für JavaScript. " +
        "Du erklärst Anfängern Konzepte kurz und verständlich auf Deutsch."
    },
    {
      role: "user",
      content:
        "Erkläre das Thema \"Rekursion\" in der Programmiersprache JavaScript " +
        "als kurze Einführung für einen Anfänger.\n" +
        "- \"explanation\": 2 bis 4 Sätze, NUR Fließtext, kein Code.\n" +
        "- \"example\": ein kurzes Code-Beispiel (1-4 Zeilen), NUR reiner Code, ohne Backticks."
    }
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "topic_explanation",
      strict: true,
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          explanation: { type: "string", description: "Kurze Einführung zum Thema (2-4 Sätze)." },
          example:     { type: "string", description: "Kurzes Code-Beispiel (nur Code, ohne Backticks)." }
        },
        required: ["explanation", "example"]
      }
    }
  }
}
```

**Antwort (strukturiert)**
```json
{
  "explanation": "Rekursion bedeutet, dass eine Funktion sich selbst aufruft, um ein Problem in kleinere Teilprobleme zu zerlegen. Wichtig ist immer eine Abbruchbedingung, damit sie nicht endlos läuft. Man nutzt sie z. B. für Fakultät oder das Durchlaufen von Bäumen.",
  "example": "function fakultaet(n) {\n  if (n <= 1) return 1;\n  return n * fakultaet(n - 1);\n}"
}
```

---

## 7. Sprache prüfen — `POST /api/check-language`  ·  schemaName `language_check`

**Request**
```js
{
  model: "gpt-5-nano",
  messages: [
    {
      role: "system",
      content:
        "Du bist ein Experte für Programmiersprachen. Du antwortest knapp und korrekt auf Deutsch."
    },
    {
      role: "user",
      content:
        "Prüfe die folgende Eingabe: \"Rust\"\n\n" +
        "1. Ist das eine echte, existierende Programmiersprache? …\n" +
        "2. Falls ja: Gib den korrekten, üblichen Namen der Sprache an.\n" +
        "3. Falls ja: Nenne GENAU die 2 wichtigsten, charakteristischen Themen …\n" +
        "   - Nenne NICHT die allgemeinen Grundlagen Variablen, Datentypen, Operatoren, " +
        "Bedingungen, Schleifen, Funktionen, Ausgabe."
    }
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "language_check",
      strict: true,
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          isLanguage:    { type: "boolean", description: "true, wenn es eine echte Programmiersprache ist." },
          canonicalName: { type: "string",  description: "Korrekter Name der Sprache (leer, wenn keine Sprache)." },
          specialTopics: { type: "array",   items: { type: "string" }, description: "Besondere Themen dieser Sprache (kann leer sein)." }
        },
        required: ["isLanguage", "canonicalName", "specialTopics"]
      }
    }
  }
}
```

**Antwort (strukturiert)**
```json
{
  "isLanguage": true,
  "canonicalName": "Rust",
  "specialTopics": ["Ownership & Borrowing", "Pattern Matching"]
}
```

> `services.checkLanguage` kürzt `specialTopics` sicherheitshalber hart auf max. 2.

---

## 8. Themen vorschlagen — `POST /api/suggest-topics`  ·  schemaName `topic_suggestions`

**Request**
```js
{
  model: "gpt-5-nano",
  messages: [
    {
      role: "system",
      content:
        "Du bist ein Experte für Programmiersprachen und Didaktik. " +
        "Du antwortest knapp und korrekt auf Deutsch."
    },
    {
      role: "user",
      content:
        "Schlage 6 lernenswerte, für die Programmiersprache \"Python\" charakteristische " +
        "Themen/Konzepte vor. Jeweils als kurzes Stichwort (1-3 Wörter).\n" +
        "- Nenne NICHT die allgemeinen Grundlagen: Variablen, Datentypen, Operatoren, " +
        "Bedingungen, Schleifen, Funktionen, Ausgabe.\n" +
        "- Nenne NICHT bereits vorhandene Themen: List Comprehensions.\n" +
        "- Gib abwechslungsreiche, konkrete Themen ohne Dopplungen zurück."
    }
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "topic_suggestions",
      strict: true,
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          topics: { type: "array", items: { type: "string" }, description: "Vorgeschlagene Themen als kurze Stichworte." }
        },
        required: ["topics"]
      }
    }
  }
}
```

**Antwort (strukturiert)**
```json
{
  "topics": ["Dictionaries", "Generatoren", "Decorators", "Slicing", "Exceptions", "Module & Pakete"]
}
```

> `services.suggestTopics` filtert die Liste danach noch über
> `filterSuggestedTopics` (Grundthemen/Duplikate/Vorhandenes raus, max. 6).

---

## Kurzreferenz

| # | Endpunkt | `schemaName` | Schema-Pflichtfelder |
| --- | --- | --- | --- |
| 1 | `/api/generate-task` | `task` | `task, solution, difficulty` |
| 2 | `/api/generate-gap-task` | `gap_task` | `task, code, answers, distractors, difficulty` |
| 3 | `/api/generate-error-task` | `error_task` | `task, code, solution, difficulty` |
| 4 | `/api/evaluate-code` | `evaluation` | `correct, title, feedback, tips` |
| 5 | `/api/hint` | `hint` | `hint, isSolution` |
| 6 | `/api/explain-topic` | `topic_explanation` | `explanation, example` |
| 7 | `/api/check-language` | `language_check` | `isLanguage, canonicalName, specialTopics` |
| 8 | `/api/suggest-topics` | `topic_suggestions` | `topics` |

Alle Aufrufe teilen sich denselben Wrapper `askAI({ system, user, schemaName, schema })`
in `backend/openai.js` und damit dasselbe `response_format: { type: "json_schema",
json_schema: { name, strict: true, schema } }`.
