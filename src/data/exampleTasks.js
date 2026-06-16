// =============================================================
//  Beispielaufgaben für die KI
// =============================================================
//
// Diese Datei kannst du frei bearbeiten. Die Aufgaben hier werden
// der KI als Beispiele mitgegeben, damit sie versteht, WIE eine gute
// Aufgabe pro Thema und Schwierigkeitsgrad aussehen soll. Die KI
// generiert dann NEUE, ähnliche Aufgaben (sie kopiert die Beispiele
// nicht 1:1).
//
// Jede Aufgabe hat:
//   - topic:       Das Thema (passt zu den Themen aus der Startseite)
//   - difficulty:  Schwierigkeitsgrad von 1 (sehr leicht) bis 10 (schwer)
//   - task:        Der Aufgabentext, den der Nutzer sieht
//   - solution:    (optional) eine Beispiel-Lösung, hilft der KI beim Bewerten
//
// So werden die Schwierigkeitsgrade auf die 5 Level verteilt:
//
//   Level 1  ->  Schwierigkeit 1 - 2
//   Level 2  ->  Schwierigkeit 3 - 4
//   Level 3  ->  Schwierigkeit 5 - 6
//   Level 4  ->  Schwierigkeit 7 - 8
//   Level 5  ->  Schwierigkeit 9 - 10
//
// (Diese Zuordnung ist weiter unten als LEVEL_DIFFICULTY definiert und
//  wird vom Backend genutzt.)
//
// TIPP: Du musst nicht für jedes Thema alle Schwierigkeitsgrade ausfüllen.
// Je mehr gute Beispiele du angibst, desto besser werden die generierten
// Aufgaben. Sprache der Beispiele: hier JavaScript.

export const exampleTasks = [
    // ---------- Variablen ----------
    {
        topic: "Variablen",
        difficulty: 1,
        task: "Erstelle eine Variable namens x mit dem Wert 15.",
        solution: "let x = 15;",
    },
    {
        topic: "Variablen",
        difficulty: 2,
        task: "Erstelle eine Variable namens name mit dem Text 'Anna'.",
        solution: "let name = 'Anna';",
    },
    {
        topic: "Variablen",
        difficulty: 4,
        task: "Die Variable a ist 5 und b ist 10. Speichere die Summe in einer neuen Variable c.",
        solution: "let a = 5;\nlet b = 10;\nlet c = a + b;",
    },
    {
        topic: "Variablen",
        difficulty: 6,
        task: "Erstelle die Variablen gruss ('Hallo ') und wer ('Welt'). Verbinde beide zu einer Variable satz.",
        solution: "let gruss = 'Hallo ';\nlet wer = 'Welt';\nlet satz = gruss + wer;",
    },

    // ---------- Schleifen ----------
    {
        topic: "Schleifen",
        difficulty: 3,
        task: "Schreibe eine for-Schleife, die die Zahlen von 1 bis 5 mit console.log ausgibt.",
        solution: "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
    },
    {
        topic: "Schleifen",
        difficulty: 6,
        task: "Berechne mit einer Schleife die Summe aller Zahlen von 1 bis 10 und speichere sie in summe.",
        solution: "let summe = 0;\nfor (let i = 1; i <= 10; i++) {\n  summe += i;\n}",
    },

    // ---------- Funktionen ----------
    {
        topic: "Funktionen",
        difficulty: 3,
        task: "Schreibe eine Funktion begruessung, die 'Hallo!' zurückgibt.",
        solution: "function begruessung() {\n  return 'Hallo!';\n}",
    },
    {
        topic: "Funktionen",
        difficulty: 7,
        task: "Schreibe eine Funktion addiere(a, b), die die Summe der beiden Zahlen zurückgibt.",
        solution: "function addiere(a, b) {\n  return a + b;\n}",
    },

    // ---------- Objekte ----------
    {
        topic: "Objekte",
        difficulty: 4,
        task: "Erstelle ein Objekt person mit den Eigenschaften name ('Max') und alter (20).",
        solution: "let person = { name: 'Max', alter: 20 };",
    },

    // ---------- Arrays ----------
    {
        topic: "Arrays",
        difficulty: 3,
        task: "Erstelle ein Array zahlen mit den Werten 1, 2 und 3.",
        solution: "let zahlen = [1, 2, 3];",
    },
    {
        topic: "Arrays",
        difficulty: 8,
        task: "Gegeben ist das Array zahlen = [4, 8, 15]. Berechne mit einer Schleife die Summe der Werte in der Variable summe.",
        solution: "let zahlen = [4, 8, 15];\nlet summe = 0;\nfor (let i = 0; i < zahlen.length; i++) {\n  summe += zahlen[i];\n}",
    },
];

// Gibt alle Beispielaufgaben zu einem Thema zurück (nach Schwierigkeit sortiert).
export function getExamplesForTopic(topic) {
    return exampleTasks
        .filter((t) => t.topic.toLowerCase() === String(topic).toLowerCase())
        .sort((a, b) => a.difficulty - b.difficulty);
}

// Zuordnung: Level (1-5) -> Bereich der Schwierigkeitsgrade (1-10).
// Einzige Quelle für diese Zuordnung; das Backend importiert sie von hier.
export const LEVEL_DIFFICULTY = {
    1: [1, 2],
    2: [3, 4],
    3: [5, 6],
    4: [7, 8],
    5: [9, 10],
};

// Gibt den Schwierigkeitsbereich [min, max] für ein Level zurück.
export function difficultyForLevel(level) {
    return LEVEL_DIFFICULTY[level] ?? [1, 2];
}
