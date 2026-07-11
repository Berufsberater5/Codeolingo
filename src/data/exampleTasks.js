// =============================================================
//  Beispielaufgaben für die KI (Aggregator)
// =============================================================
//
// Die eigentlichen Beispiele liegen thematisch aufgeteilt im Ordner
// ./examples (z. B. variablenExamples.js) – je 10 Beispiele pro
// Schwierigkeitsgrad (1-10). Diese Datei führt sie nur zusammen und
// stellt die Helfer bereit, die Frontend und Backend nutzen.
//
// Jede Aufgabe hat:
//   - topic:       Das Thema (wird hier beim Zusammenführen ergänzt)
//   - difficulty:  Schwierigkeitsgrad von 1 (sehr leicht) bis 10 (schwer)
//   - task:        Der Aufgabentext, den der Nutzer sieht
//   - solution:    eine Beispiel-Lösung, hilft der KI beim Bewerten
//
// So werden die Schwierigkeitsgrade auf die 10 Level verteilt:
//   Level 1 -> Schwierigkeit 1, …, Level 10 -> Schwierigkeit 10.
// (Definiert über LEVEL_COUNT / difficultyForLevel, wird vom Backend genutzt.)
//
// Das Backend zieht pro Aufgaben-Generierung nur wenige ZUFÄLLIGE Beispiele
// der passenden Schwierigkeit (siehe getRandomExamplesForLevel) – so bleibt
// der Prompt fokussiert und die generierten Aufgaben wiederholen sich nicht.

import { variablenExamples } from "./examples/variablenExamples.js";
import { datentypenExamples } from "./examples/datentypenExamples.js";
import { operatorenExamples } from "./examples/operatorenExamples.js";
import { bedingungenExamples } from "./examples/bedingungenExamples.js";
import { schleifenExamples } from "./examples/schleifenExamples.js";
import { funktionenExamples } from "./examples/funktionenExamples.js";
import { ausgabeExamples } from "./examples/ausgabeExamples.js";

// Ergänzt jedes Beispiel eines Themas um das Feld "topic".
function withTopic(topic, list) {
    return list.map((e) => ({ topic, ...e }));
}

// Alle Beispiele aller Grundthemen in einer flachen Liste.
export const exampleTasks = [
    ...withTopic("Variablen", variablenExamples),
    ...withTopic("Datentypen", datentypenExamples),
    ...withTopic("Operatoren", operatorenExamples),
    ...withTopic("Bedingungen", bedingungenExamples),
    ...withTopic("Schleifen", schleifenExamples),
    ...withTopic("Funktionen", funktionenExamples),
    ...withTopic("Ausgabe", ausgabeExamples),
];

// Gibt alle Beispielaufgaben zu einem Thema zurück (nach Schwierigkeit sortiert).
export function getExamplesForTopic(topic) {
    return exampleTasks
        .filter((t) => t.topic.toLowerCase() === String(topic).toLowerCase())
        .sort((a, b) => a.difficulty - b.difficulty);
}

// =============================================================
//  Anzahl der Level pro Thema
// =============================================================
// EINZIGE Stelle, an der die Level-Anzahl festgelegt wird. Frontend
// (Home, Task) und Backend leiten alles hiervon ab – zum Ändern der
// Level-Anzahl genügt es also, diese eine Zahl anzupassen.
export const LEVEL_COUNT = 10;

// Fertige Level-Liste [1, 2, …, LEVEL_COUNT] für die UI (Lernpfad etc.).
export const LEVELS = Array.from({ length: LEVEL_COUNT }, (_, i) => i + 1);

// Gibt den Schwierigkeitsbereich [min, max] für ein Level zurück.
// Bei 10 Leveln und 10 Schwierigkeitsgraden entspricht Level = Schwierigkeit.
export function difficultyForLevel(level) {
    const n = Math.min(Math.max(Number(level) || 1, 1), LEVEL_COUNT);
    return [n, n];
}

// Zieht `count` ZUFÄLLIGE Beispiele zu einem Thema, passend zur Difficulty
// des Levels. So bekommt die KI pro Generierung einen kleinen, fokussierten
// Pool (statt aller Schwierigkeitsgrade) – und jedes Mal andere Vorbilder,
// damit sich die generierten Aufgaben nicht wiederholen.
export function getRandomExamplesForLevel(topic, level, count = 4) {
    const [minD, maxD] = difficultyForLevel(level);
    const pool = exampleTasks.filter(
        (t) =>
            t.topic.toLowerCase() === String(topic).toLowerCase() &&
            t.difficulty >= minD &&
            t.difficulty <= maxD,
    );

    // Fisher-Yates-Shuffle auf einer Kopie, dann die ersten `count` nehmen.
    const arr = [...pool];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, count);
}

// =============================================================
//  Leveltypen (Art der Aufgabe pro Level)
// =============================================================
// Jedes Level eines Themas hat einen Aufgaben-Typ:
//   "standard" -> Aufgabe lesen und im Editor selbst Code schreiben
//   "gap"      -> Lückentext: fertigen Code mit Lücken per Bausteinen füllen
//   "error"    -> Fehler finden: fehlerhaften Code im Editor korrigieren
// Die Verteilung sorgt für Abwechslung im Lernpfad. Zum Anpassen einfach
// die Zuordnung ändern – Standard bleibt der Rückfall für unbekannte Level.
export const LEVEL_TYPES = {
    1: "standard",
    2: "standard",
    3: "gap",
    4: "standard",
    5: "error",
    6: "standard",
    7: "gap",
    8: "standard",
    9: "error",
    10: "standard",
};

// Gibt den Aufgaben-Typ für ein Level zurück ("standard", "gap" oder "error").
export function typeForLevel(level) {
    return LEVEL_TYPES[level] ?? "standard";
}

// Die universellen Grundlagen-Themen (in praktisch jeder Sprache vorhanden).
// Wird von der Startseite/Home und dem Backend als Themenliste genutzt.
// Reihenfolge = didaktische Lern-Progression: Variablen und Datentypen zuerst,
// darauf Operatoren, Bedingungen, Schleifen, Funktionen. Ausgabe steht am Ende,
// weil ihre höheren Level auf den anderen Themen aufbauen (z. B. Arrays,
// Schleifen). Diese Reihenfolge bestimmt Dropdown und Lernpfad auf der Home-Seite.
export const BASE_TOPICS = [
    "Variablen",
    "Datentypen",
    "Operatoren",
    "Bedingungen",
    "Schleifen",
    "Funktionen",
    "Ausgabe",
];
