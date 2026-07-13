# Codeolingo AI – Projektplanung (Update)

> **Stand:** 13. Juli 2026
> **Zweck:** Aktualisierte Fassung der ursprünglichen `Codeolingo_AI ProjektPlanung.pdf`.
> Dieses Dokument beschreibt die Webapp so, wie sie **tatsächlich umgesetzt**
> ist – mit allen Features, den echten Abläufen und der realen technischen
> Architektur. Die ursprüngliche PDF beschrieb den Planungsstand; hier steht,
> was daraus geworden ist (inkl. Erweiterungen, die über die PDF hinausgehen).

---

## Inhaltsverzeichnis

1. [Projektübersicht](#1-projektübersicht)
2. [Zielgruppe & Projektziele](#2-zielgruppe--projektziele)
3. [Seitenübersicht (Sitemap)](#3-seitenübersicht-sitemap)
4. [Feature-Katalog](#4-feature-katalog)
5. [Lernstruktur: Themen, Level & Aufgabentypen](#5-lernstruktur-themen-level--aufgabentypen)
6. [Ablaufpläne (Flows)](#6-ablaufpläne-flows)
7. [Technische Architektur](#7-technische-architektur)
8. [KI-Integration & Backend-Endpunkte](#8-ki-integration--backend-endpunkte)
9. [Datenhaltung (localStorage)](#9-datenhaltung-localstorage)
10. [Gamification](#10-gamification)
11. [Abgleich mit der ursprünglichen Planung](#11-abgleich-mit-der-ursprünglichen-planung)
12. [Mögliche Erweiterungen](#12-mögliche-erweiterungen)

---

## 1. Projektübersicht

**Codeolingo AI** ist eine KI-gestützte Lernplattform zum Erlernen von
Programmiersprachen (JavaScript, Python, Java, C# – und beliebige weitere per
KI-Prüfung). Der Nutzer arbeitet sich durch einen festen Lernpfad aus **10
Leveln pro Thema**. Die Themen sind vorgegeben (strukturierter Lernpfad), die
**konkreten Aufgaben werden dynamisch per KI generiert** – dadurch entsteht
Abwechslung und beliebige Wiederholbarkeit.

Nach jeder Abgabe wird der Code **von der KI analysiert und bewertet**
(richtig/falsch, Feedback, Tipps). Bei Erfolg wird das nächste Level
freigeschaltet; bei einem Fehlversuch landet die Aufgabe automatisch im
**Übungsbereich**.

Die App ist eine moderne, browserbasierte Single-Page-App (React + Vite) mit
Fokus auf interaktives Lernen, direktes Feedback, spielerische Motivation
(XP, Level, Streak) und einfache Bedienung.

---

## 2. Zielgruppe & Projektziele

**Zielgruppe:** Schüler, Studenten, Programmieranfänger und Nutzer, die gezielt
einzelne Themen üben möchten.

**Ziele:**
- Programmieren spielerisch und interaktiv vermitteln
- Individuelles Lernen durch dynamisch generierte Aufgaben
- Direktes, verständliches Feedback auf den eigenen Code
- Typische Fehler nachvollziehbar erklären
- Besonders anfängerfreundlich

---

## 3. Seitenübersicht (Sitemap)

Die App nutzt clientseitiges Routing (React Router). Es gibt **7 Routen**:

| Route | Seite | Zweck | Navigation über |
|-------|-------|-------|-----------------|
| `/` | **Start** | Sprachauswahl + Einstieg | Startbildschirm |
| `/home` | **Home** | Lernpfad (Levelübersicht) eines Themas + Fortschrittsanzeige | Tab-Leiste |
| `/task` | **Task** | Einführung, Aufgabe, Editor, Prüfung, Feedback | Klick auf Level / Übungsaufgabe |
| `/lernen` | **Lernen** | Statisches Nachschlagewerk pro Sprache | Tab-Leiste |
| `/ueben` | **Üben** | Gesammelte, noch nicht gemeisterte Aufgaben | Tab-Leiste |
| `/einstellungen` | **Einstellungen** | Darkmode, Themenverwaltung, XP-Reset | Tab-Leiste |
| `*` | **NotFound** | 404-Fallback | – |

Auf `/home`, `/lernen`, `/ueben` und `/einstellungen` ist unten die
**Tab-Leiste** (`TabBar`) eingeblendet: Home · Lernen · Üben · Einstellungen.
Die Seiten `/` und `/task` sind fokussierte Vollbild-Ansichten ohne Tab-Leiste.

```
                         ┌──────────────┐
                         │   /  Start   │  Sprache wählen → Start
                         └──────┬───────┘
                                │ navigate(state: language, extraTopics)
                                ▼
   ┌─────────────────────────────────────────────────────────┐
   │                     Tab-Navigation                       │
   │  ┌────────┐  ┌────────┐  ┌────────┐  ┌───────────────┐    │
   │  │ /home  │  │/lernen │  │ /ueben │  │/einstellungen │    │
   │  └───┬────┘  └────────┘  └───┬────┘  └───────────────┘    │
   └──────┼───────────────────────┼──────────────────────────┘
          │ Level-Klick           │ Übungsaufgabe-Klick
          ▼                       ▼
      ┌───────────────────────────────┐
      │   /task  (Aufgabe lösen)       │
      └───────────────────────────────┘
```

---

## 4. Feature-Katalog

Sauber getrennt nach Funktionsbereich.

### 4.1 Sprachauswahl (Start)
- Dropdown mit vordefinierten Sprachen: **JavaScript, Python, Java, C#**.
- **Freitextfeld „Andere Sprache…"**: Eingabe einer beliebigen Sprache.
  Die KI prüft (`check-language`), ob es eine echte Programmiersprache ist,
  korrigiert den Namen (kanonische Schreibweise) und ermittelt bis zu **2
  charakteristische Sonderthemen** der Sprache.
- Ergebnis wird **pro Sprache gecacht** → keine erneute KI-Abfrage.
- Tastatursteuerung (Enter/Escape), Klick-außerhalb schließt das Dropdown.

### 4.2 Lernpfad / Levelübersicht (Home)
- **Geschwungener „Snake"-Pfad** (SVG) mit 10 Level-Knoten, ähnlich Duolingo.
- Drei Knoten-Zustände: **erledigt** (✓), **aktuell** (leuchtet/glow),
  **gesperrt** (🔒). Verbindungslinien leuchten auf, sobald erreichbar.
- **Themen-Dropdown** in der Kopfzeile: Wechsel zwischen Grund- und
  Sonderthemen der aktiven Sprache; zuletzt gewähltes Thema wird gemerkt.
- **Kompakte Fortschritts-Anzeige** im Header: Nutzer-Level · Streak 🔥 · XP-Balken.

### 4.3 Aufgaben-Bearbeitung (Task)
- **Themen-Einführung** vor dem ersten Aufgabenschritt (kurzer Erklärtext +
  Code-Beispiel). Grundthemen haben hartcodierte Einführungen (sofort da),
  Sonderthemen werden per KI geholt und gecacht.
- **Drei Aufgabentypen** (siehe Abschnitt 5.3): Standard-Editor, Lückentext,
  Fehler finden.
- **Code-Editor** (CodeMirror) mit Syntax-Highlighting je Sprache
  (JS/Python/Java; Fallback JS), Dark-Theme „One Dark".
- **„▶ Check"**: sendet Code zur KI-Bewertung.
- **Progressive Tipps** (💡): 1. Denkanstoß → 2. konkreter Ansatz → 3. komplette
  Lösung (🔑). Maximal 3 Stufen.
- **„🔄 Neue Aufgabe"**: verwirft die aktuelle und generiert eine neue.
- **Ergebnis-Popup**: animierter Haken/Kreuz, Feedback, Tipp-Bereich, der
  eingereichte Code, +XP-Zähler und ggf. Level-Up-Banner mit Konfetti.
- **Fortschrittsbalken** oben (Level x von 10).

### 4.4 Nachschlagewerk (Lernen)
- Statische, kuratierte Lerninhalte pro Sprache (`languageInfo.js`):
  Einführung + mehrere Abschnitte mit Erklärtext und Code-Beispielen.
- Sprache über Dropdown umschaltbar (unabhängig von der aktiven Lern-Sprache).

### 4.5 Übungsbereich (Üben)
- Sammelt automatisch alle Aufgaben, die **beim ersten Versuch nicht** gelöst
  wurden (lokal gespeichert).
- Aufgaben erneut öffnen und lösen; bei Erfolg werden sie aus der Liste entfernt.
- Manuelles Löschen einzelner Übungsaufgaben (mit Bestätigung).
- Fehler-/Lückentext-Aufgaben werden mit ihrem Ausgangszustand
  (fehlerhafter Code bzw. Bausteine) wiederhergestellt.

### 4.6 Einstellungen
- **Darkmode-Umschalter** (hell/dunkel, persistent, am `<html>` per `data-theme`).
- **Themenverwaltung** der aktiven Sprache:
  - Grundthemen sind fest und nicht editierbar.
  - Sonderthemen manuell hinzufügen/umbenennen/löschen.
  - **✨ KI-Vorschläge**: bis zu 6 weitere charakteristische Themen vorschlagen
    lassen (`suggest-topics`) und per Klick übernehmen.
- **Level & XP**: aktueller Stand, animierter XP-Balken, „Fortschritt
  zurücksetzen" (mit Bestätigung).

### 4.7 Übergreifende UI-Features
- Vollständig **responsives Design** (Tailwind CSS v4).
- **Animationen** über GSAP (`useReveal`, gestaffeltes Einblenden, Popup-Pop,
  SVG-„Zeichnen" von Haken/Kreuz, XP-Count-Up, Konfetti, Snap-Effekt bei Lücken).
- **Themen-/Einführungs-Caches** vermeiden unnötige KI-Aufrufe.
- Barrierefreiheit: `aria`-Rollen für Dropdowns, Switch, Navigation.

---

## 5. Lernstruktur: Themen, Level & Aufgabentypen

### 5.1 Grundthemen (fest, jede Sprache)
Reihenfolge = didaktische Progression:

1. Variablen
2. Datentypen
3. Operatoren
4. Bedingungen
5. Schleifen
6. Funktionen
7. Ausgabe

> Für jedes Grundthema existieren kuratierte **Beispielaufgaben** in 10
> Schwierigkeitsstufen (`src/data/examples/*.js`) sowie hartcodierte
> Einführungen. Diese Beispiele dienen der KI als Orientierung (nicht zum
> Kopieren) und werden pro Generierung zufällig gezogen → Abwechslung.

### 5.2 Sonderthemen (pro Sprache, KI-ermittelt)
Charakteristische Konzepte einer Sprache (z. B. Python „List Comprehensions",
Rust „Ownership"). Werden bei der Sprachauswahl bzw. in den Einstellungen
ermittelt und pro Sprache gecacht.

### 5.3 Level (10 pro Thema) & Aufgabentypen
Jedes Thema hat **10 Level** (`LEVEL_COUNT = 10`). Level-Nummer = Schwierigkeit
(1–10). Ein Level ist nur spielbar, wenn das **vorherige Level desselben Themas**
abgeschlossen ist (Level 1 immer frei).

Jedes Level hat einen **Aufgabentyp**, verteilt über den Pfad für Abwechslung:

| Level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|-------|---|---|---|---|---|---|---|---|---|----|
| Typ | standard | standard | **gap** | standard | **error** | standard | **gap** | standard | **error** | standard |

| Typ | Beschreibung |
|-----|--------------|
| `standard` | Aufgabe lesen, im Editor selbst Code schreiben |
| `gap` (🧩 Lückentext) | Fertiger Code mit Lücken `[[1]]…`; 4 Bausteine per Klick einsetzen. Bei vollständiger Füllung wird der zusammengesetzte Code normal per KI bewertet |
| `error` (🐞 Fehler finden) | Fehlerhafter Code im Editor vorausgefüllt; Nutzer korrigiert ihn |

---

## 6. Ablaufpläne (Flows)

### 6.1 Gesamtablauf (Start → Lösung)

```
 ┌─────────────┐
 │ App starten │
 └──────┬──────┘
        ▼
 ┌─────────────────────┐      ┌──────────────────────────────┐
 │ Sprache wählen (/)  │─────▶│ eigene Sprache? → KI prüft &  │
 │ (Dropdown/Freitext) │      │ ermittelt Sonderthemen (Cache)│
 └──────┬──────────────┘      └──────────────────────────────┘
        │ "Start"
        ▼
 ┌─────────────────────┐
 │ Home /home          │  Thema wählen · Lernpfad (10 Level) sehen
 └──────┬──────────────┘
        │ Level-Knoten anklicken (nur freigeschaltete)
        ▼
 ┌─────────────────────┐
 │ Einführung zum Thema│  (Erklärung + Code-Beispiel)  → "Los geht's"
 └──────┬──────────────┘
        ▼
 ┌─────────────────────┐
 │ KI generiert Aufgabe│  je nach Leveltyp: standard | gap | error
 └──────┬──────────────┘
        ▼
 ┌─────────────────────┐        (optional)  💡 Tipp (3 Stufen)
 │ Nutzer schreibt/    │◀──────────────────  🔄 Neue Aufgabe
 │ korrigiert/füllt    │
 └──────┬──────────────┘
        │ "▶ Check"
        ▼
 ┌─────────────────────┐
 │ KI bewertet Code    │  → { correct, title, feedback, tips }
 └──────┬──────────────┘
        ▼
     ┌──────────────┐
     │ Aufgabe      │
     │ korrekt?     │
     └───┬──────┬───┘
     JA  │      │  NEIN
         ▼      ▼
 ┌────────────┐  ┌───────────────────────────────┐
 │ +XP, ggf.  │  │ Feedback + Tipps anzeigen      │
 │ Level-Up,  │  │ 1. Versuch? → in "Üben" merken │
 │ Streak +   │  │ "Nochmal versuchen"           │
 │ nächstes   │  └───────────────────────────────┘
 │ Level frei │
 └────────────┘
```

### 6.2 Bewertungs-/Fortschrittslogik beim „Check"

```
handleCheck()
  ├─ evaluateCode(task, code, language)  ── KI ──▶ { correct, ... }
  │
  ├─ correct == true:
  │     ├─ addXp(+10)  →  Level neu berechnen
  │     │       └─ Level gestiegen? → Level-Up-Banner + Konfetti
  │     ├─ recordActivity()  →  Tages-Streak fortschreiben
  │     └─ Übungsmodus?  ─ ja ─▶ removePracticeTask(id)
  │                        ─ nein ▶ markLevelCompleted(topic, level)
  │
  └─ correct == false:
        └─ 1. Versuch & kein Übungsmodus?  → addPracticeTask(...)
```

### 6.3 Lückentext-Interaktion (`gap`)

```
KI liefert: code mit [[1]][[2]][[3]] + genau 4 Bausteine (gemischt)
   │
   ▼
Nutzer klickt Baustein → füllt nächste offene Lücke (links→rechts)
Nutzer klickt gefüllte Lücke → leert sie wieder
   │
   ▼
Alle Lücken gefüllt? ── nein ─▶ Check-Button bleibt gesperrt
                     ── ja ───▶ zusammengesetzter Code → normale KI-Bewertung
```

### 6.4 Sprachprüfung bei Freitext-Eingabe

```
Eingabe "Xyz" → im Cache?
   ├─ ja  → direkt übernehmen (keine KI)
   └─ nein→ check-language (KI)
             ├─ keine echte Sprache → Fehlermeldung
             └─ echte Sprache → kanonischer Name + 2 Sonderthemen → Cache
```

---

## 7. Technische Architektur

### 7.1 Überblick

```
┌────────────────────────────┐        HTTP (/api/...)        ┌─────────────────────────┐
│  Frontend (React + Vite)   │  ───────────────────────────▶ │  Backend (Node/Express) │
│  Browser, SPA-Routing      │  ◀─────────────────────────── │  hält den OpenAI-Key    │
│  localStorage (Fortschritt)│         JSON-Antworten        │                         │
└────────────────────────────┘                               └───────────┬─────────────┘
                                                                          │ OpenAI SDK
                                                                          ▼
                                                              ┌─────────────────────────┐
                                                              │  OpenAI API             │
                                                              │  (Structured Outputs)   │
                                                              └─────────────────────────┘
```

Das Frontend spricht **ausschließlich mit dem eigenen Backend** (`/api/...`),
nie direkt mit OpenAI. So bleibt der API-Key serverseitig und ist nicht im
ausgelieferten Browser-Code sichtbar.

- **Dev:** `npm run dev` startet Backend (Port **3001**) und Vite-Frontend
  (Port **3000**) parallel; der Vite-Proxy leitet `/api` ans Backend.
- **Prod:** `npm run build` erzeugt `dist/`; `npm run server` liefert
  Frontend **und** API über denselben Port (**3001**), inkl. SPA-Fallback.

### 7.2 Technologie-Stack

| Bereich | Technologien |
|---------|--------------|
| Frontend | React 19, React Router 7, Vite 8, Tailwind CSS 4, GSAP (Animationen) |
| Code-Editor | CodeMirror 6 (`@uiw/react-codemirror`, lang-js/python/java, One-Dark-Theme) |
| Backend | Node.js, Express 5, CORS, dotenv |
| KI | OpenAI SDK (`openai`), Modell konfigurierbar (Default `gpt-5-nano`) |
| Persistenz | Browser-`localStorage` (kein Datenbank-Backend) |

### 7.3 Frontend-Struktur (`src/`)

```
src/
├── main.jsx                 Router-Definition, Theme beim Start anwenden
├── global.css               Tailwind + Design-Tokens (Farbvariablen, Utilities)
├── pages/
│   ├── Start.jsx            Sprachauswahl
│   ├── Home.jsx             Lernpfad / Levelübersicht
│   ├── Task.jsx             Aufgaben-Ablauf (Einführung→Editor→Feedback)
│   ├── Lernen.jsx           Nachschlagewerk
│   ├── Ueben.jsx            Übungsaufgaben
│   ├── Einstellungen.jsx    Darkmode, Themen, XP
│   └── NotFoundPage.jsx     404
├── components/
│   ├── CodeEditor.jsx       CodeMirror-Wrapper
│   ├── GapExercise.jsx      Lückentext-Interaktion
│   ├── TabBar.jsx           Untere Navigation
│   └── TopicDropdown.jsx    Wiederverwendbares Dropdown
├── api/openai.js            Fetch-Wrapper zu allen Backend-Endpunkten
├── data/
│   ├── exampleTasks.js      Level-Anzahl, Leveltypen, Beispiel-Aggregation
│   ├── examples/*.js        Beispielaufgaben je Grundthema (10 Stufen)
│   ├── languageInfo.js      Statische Lerninhalte (Seite "Lernen")
│   └── topicIntros.js       Hartcodierte Themen-Einführungen
├── utils/
│   ├── progress.js          Bestandene Level + XP/Nutzer-Level
│   ├── practice.js          Übungsaufgaben-Speicher
│   ├── streak.js            Tages-Streak
│   └── settings.js          Sprache, Themen-Cache, Intro-Cache, Theme
└── lib/animations.js        GSAP-Helfer (reveal, popModal, confetti, …)
```

### 7.4 Backend-Struktur (`backend/`)

```
backend/
├── index.js      Express-Setup, /api einbinden, dist/ ausliefern (Prod)
├── config.js     .env laden; PORT, OPENAI_MODEL, OPENAI_API_KEY
├── routes.js     HTTP-Schicht: alle /api-Routen (Eingaben prüfen → Service)
├── services.js   Fachlogik (Prompt + Schema + KI-Aufruf + Nachbearbeitung)
├── prompts.js    Alle System-/User-Prompts an einer Stelle
├── schemas.js    JSON-Schemas der KI-Antworten (Structured Outputs, strict)
└── openai.js     OpenAI-Client + askAI()-Helfer
```

Sauber getrennte Verantwortlichkeiten: `routes` (Transport) → `services`
(Logik) → `prompts` + `schemas` (Was gefragt / Wie antworten) → `openai`
(SDK-Zugriff).

---

## 8. KI-Integration & Backend-Endpunkte

Alle KI-Antworten sind **Structured Outputs** (strikte JSON-Schemas) – so
entstehen keine Emojis/Fülltexte, und das Frontend kann sich auf feste Felder
verlassen.

| Endpunkt | Zweck | Eingabe | Antwort (Schema) |
|----------|-------|---------|------------------|
| `POST /api/generate-task` | Standard-Aufgabe | topic, level, language | `{ task, difficulty }` |
| `POST /api/generate-gap-task` | Lückentext-Aufgabe | topic, level, language | `{ task, code, blocks[4], solution, difficulty }` |
| `POST /api/generate-error-task` | Fehlersuch-Aufgabe | topic, level, language | `{ task, code, solution, difficulty }` |
| `POST /api/evaluate-code` | Code bewerten | task, code, language | `{ correct, title, feedback, tips }` |
| `POST /api/hint` | Progressiver Tipp | task, code, language, hintsUsed | `{ hint, isSolution }` |
| `POST /api/explain-topic` | Themen-Einführung | topic, language | `{ explanation, example }` |
| `POST /api/check-language` | Sprache prüfen | language | `{ isLanguage, canonicalName, specialTopics }` |
| `POST /api/suggest-topics` | Themen vorschlagen | language, existing[] | `{ topics[] }` |
| `GET  /api/health` | Statuscheck | – | `{ ok, hasKey }` |

**Serverseitige Sicherheitsnetze** (in `services.js`), damit die UI nie in
einen Fehlzustand gerät:
- `generate-gap-task`: Code-Zeilenumbrüche normalisieren, Bausteine auf **genau
  4** begrenzen und mischen.
- `generate-error-task`: Zeilenumbrüche in Code + Lösung normalisieren.
- `hint`: In den frühen Stufen niemals als Lösung markieren (`isSolution`).
- `check-language`: max. 2 Sonderthemen.
- `suggest-topics`: Grundthemen/bereits vorhandene entfernen, Duplikate raus,
  max. 6.

**Feedback-Prinzip:** Bewertung ist ermutigend, aber ehrlich; auch alternative
korrekte Lösungen werden akzeptiert. Tipps sind **progressiv** – ab dem
dritten Anfordern wird die komplette Lösung gezeigt (entspricht dem geplanten
„starker Hinweis ab dem dritten Fehlversuch").

**Bewertungsansatz:** Umgesetzt ist **Lösung 1 – KI-basierte Überprüfung** aus
der ursprünglichen Planung (keine echte Codeausführung via Docker/Judge0). Das
hält die Umsetzung flexibel und erkennt kreative Lösungen; echte Codeausführung
bleibt eine mögliche Erweiterung (siehe Abschnitt 12).

---

## 9. Datenhaltung (localStorage)

Es gibt **kein Datenbank-Backend**; der gesamte Nutzerzustand liegt im Browser.

| Key | Inhalt |
|-----|--------|
| `codeolingo:language` | Zuletzt gewählte Programmiersprache |
| `codeolingo:topicsByLanguage` | Sonderthemen je Sprache (Cache) |
| `codeolingo:topicIntros` | KI-Einführungen je Sprache+Thema (Cache) |
| `codeolingo:currentTopic` | Zuletzt gewähltes Thema (Home) |
| `codeolingo:theme` | Farbschema hell/dunkel |
| `codeolingo:completedLevels` | Bestandene Level je Thema |
| `codeolingo:xp` | Gesamt-XP → Nutzer-Level |
| `codeolingo:streak` | `{ count, lastDate }` Tages-Serie |
| `codeolingo:practiceTasks` | Gesammelte Übungsaufgaben |

> Konsequenz: Fortschritt ist **an den Browser gebunden** und geht bei
> gelöschten Browserdaten verloren. Ein Accountsystem mit Datenbank wäre die
> Erweiterung, um dies zu überwinden.

---

## 10. Gamification

- **XP:** Jede gelöste Aufgabe = **10 XP**.
- **Nutzer-Level:** Jedes Level = **50 XP** (Level = ⌊XP/50⌋ + 1). Level-Up löst
  Banner + Konfetti aus.
- **Streak 🔥:** Anzahl aufeinanderfolgender Tage mit mindestens einer gelösten
  Aufgabe. Lücke von einem Tag setzt zurück.
- **Lernpfad-Fortschritt:** Pro Thema sichtbar über erledigte/aktuelle/gesperrte
  Level-Knoten.
- **Sofort-Feedback:** Animiertes Erfolgs-/Fehler-Popup mit +XP-Zähler.

---

## 11. Abgleich mit der ursprünglichen Planung

### Umgesetzt wie geplant
- KI-generierte Aufgaben pro festem Thema/Level, mehrfach wiederholbar.
- Code-Editor (CodeMirror statt „einfach gehalten"), Prüfen-Button.
- KI-Bewertung mit Structured Outputs (richtig/falsch, Fehler, Tipps).
- Progressive Hilfe bis zur Lösung.
- Level-Freischaltung nach Erfolg.
- Startseite mit Sprach-Dropdown, Levelübersicht, Feedbackbereich,
  Fortschrittsanzeige.
- Responsive, minimalistische, moderne UI.
- Node.js-Backend als OpenAI-Vermittler.
- „Fehler-verbessern"-Bereich → als **Übungsseite** umgesetzt, Aufgaben lokal
  gespeichert.

### Über die Planung hinaus (neue Features)
- **Freie Sprachen** per KI-Prüfung (nicht nur die fixen Sprachen).
- **Drei Aufgabentypen** statt nur Standard: Standard, Lückentext, Fehler finden.
- **Themen-Einführungen** vor dem Level (hartcodiert + KI).
- **KI-Themenvorschläge** und editierbare Sonderthemen in den Einstellungen.
- **Gamification** vollständig: XP, Nutzer-Level, Level-Up, **Streak**, Konfetti.
- **Darkmode**.
- **Nachschlagewerk** („Lernen").
- Kuratierte Beispielaufgaben-Bibliothek (10 Stufen je Grundthema) als
  KI-Orientierung.

### Bewusst (noch) nicht umgesetzt
- **Echte Codeausführung** (Docker / Judge0) – Planung „Lösung 2".
- **Accountsystem mit Datenbank** – Fortschritt liegt nur lokal.
- Tägliche Aufgaben, Lernstatistiken, mehrere Farbvoreinstellungen
  (über hell/dunkel hinaus).

---

## 12. Mögliche Erweiterungen

1. **Echte Codeausführung** (Judge0-API oder Docker) ergänzend zur KI-Bewertung
   → exaktere Korrektheit + tatsächliche Ausgaben.
2. **Accountsystem + Datenbank** → geräteübergreifender Fortschritt statt
   localStorage.
3. **Lernstatistiken** (gelöste Aufgaben pro Thema, Fehlerquoten, Zeitverlauf).
4. **Tägliche Aufgaben / Challenges** zur Motivation.
5. **Weitere Editor-Sprachen** (aktuell Highlighting nur JS/Python/Java, sonst
   JS-Fallback).
6. **Mehr Farbthemen** über hell/dunkel hinaus.
7. **Rate-Limiting / Caching** der KI-Aufrufe zur Kostenkontrolle.
```
