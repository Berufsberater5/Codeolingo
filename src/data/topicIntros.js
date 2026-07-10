// =============================================================
//  Kurze Einführungen zu den Grundthemen (hartcodiert)
// =============================================================
//
// Diese Texte werden auf der Aufgaben-Seite als kleine Einführung
// angezeigt, BEVOR das Level startet. Für die universellen
// Grundthemen (BASE_TOPICS) sind sie hier fest hinterlegt, damit
// keine KI-Abfrage nötig ist. Für besondere Themen einer Sprache
// (die nicht hier stehen) holt die App eine kurze Erklärung per KI
// (siehe /api/explain-topic + Cache in settings.js).
//
// Aufbau pro Thema:
//   text:     sprach-neutrale Erklärung (gilt für jede Sprache)
//   examples: ein kleines Code-Beispiel JE eingebauter Sprache. Für
//             Sprachen ohne Beispiel (z. B. eigene) holt die App das
//             Beispiel per KI.

export const topicIntros = {
    Variablen: {
        text:
            "Eine Variable ist wie eine beschriftete Schublade: Sie hat einen Namen " +
            "und speichert darin einen Wert, den du später wieder benutzen oder " +
            "verändern kannst. So musst du Werte nur einmal festlegen und kannst " +
            "im ganzen Programm über ihren Namen darauf zugreifen.",
        examples: {
            JavaScript: 'let name = "Tom";',
            Python: 'name = "Tom"',
            Java: 'String name = "Tom";',
            "C#": 'string name = "Tom";',
        },
    },
    Datentypen: {
        text:
            "Werte haben unterschiedliche Typen: Zahlen zum Rechnen, Text (Strings) " +
            "für Buchstaben und Wörter und Wahrheitswerte (true/false) für Ja/Nein-" +
            "Entscheidungen. Der Datentyp bestimmt, was du mit einem Wert machen " +
            "kannst – und manchmal musst du einen Wert von einem Typ in einen " +
            "anderen umwandeln.",
        examples: {
            JavaScript: 'let zahl = 42;\nlet text = "Hallo";\nlet aktiv = true;',
            Python: 'zahl = 42\ntext = "Hallo"\naktiv = True',
            Java: 'int zahl = 42;\nString text = "Hallo";\nboolean aktiv = true;',
            "C#": 'int zahl = 42;\nstring text = "Hallo";\nbool aktiv = true;',
        },
    },
    Operatoren: {
        text:
            "Mit Operatoren verknüpfst du Werte: Rechenoperatoren wie +, -, * und / " +
            "für Mathematik und Vergleichsoperatoren wie >, < oder == , die true oder " +
            "false zurückgeben. So berechnest du Ergebnisse und prüfst Bedingungen.",
        examples: {
            JavaScript: "let summe = 3 + 4;\nlet groesser = 8 > 5;",
            Python: "summe = 3 + 4\ngroesser = 8 > 5",
            Java: "int summe = 3 + 4;\nboolean groesser = 8 > 5;",
            "C#": "int summe = 3 + 4;\nbool groesser = 8 > 5;",
        },
    },
    Bedingungen: {
        text:
            "Mit Bedingungen (if/else) trifft dein Programm Entscheidungen: Ist eine " +
            "Bedingung wahr, wird ein bestimmter Code ausgeführt – sonst ein anderer. " +
            "Damit reagiert dein Programm auf verschiedene Situationen.",
        examples: {
            JavaScript:
                'if (alter >= 18) {\n  console.log("volljährig");\n} else {\n  console.log("minderjährig");\n}',
            Python:
                'if alter >= 18:\n    print("volljährig")\nelse:\n    print("minderjährig")',
            Java:
                'if (alter >= 18) {\n    System.out.println("volljährig");\n} else {\n    System.out.println("minderjährig");\n}',
            "C#":
                'if (alter >= 18) {\n    Console.WriteLine("volljährig");\n} else {\n    Console.WriteLine("minderjährig");\n}',
        },
    },
    Schleifen: {
        text:
            "Eine Schleife wiederholt Code mehrfach, ohne dass du ihn mehrmals " +
            "schreiben musst – zum Beispiel für jede Zahl von 1 bis 10. So erledigst " +
            "du sich wiederholende Aufgaben mit wenigen Zeilen.",
        examples: {
            JavaScript: "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
            Python: "for i in range(1, 6):\n    print(i)",
            Java: "for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}",
            "C#": "for (int i = 1; i <= 5; i++) {\n    Console.WriteLine(i);\n}",
        },
    },
    Funktionen: {
        text:
            "Eine Funktion ist ein benannter Block Code, den du immer wieder aufrufen " +
            "kannst. Sie kann Werte entgegennehmen (Parameter) und ein Ergebnis " +
            "zurückgeben. So teilst du dein Programm in kleine, wiederverwendbare " +
            "Bausteine auf.",
        examples: {
            JavaScript: "function addiere(a, b) {\n  return a + b;\n}",
            Python: "def addiere(a, b):\n    return a + b",
            Java: "int addiere(int a, int b) {\n    return a + b;\n}",
            "C#": "int Addiere(int a, int b) {\n    return a + b;\n}",
        },
    },
    Ausgabe: {
        text:
            "Mit einer Ausgabe zeigst du Werte an – meist über etwas wie print oder " +
            "console.log. So siehst du, was dein Programm berechnet hat, und kannst " +
            "Ergebnisse und Fehler nachvollziehen.",
        examples: {
            JavaScript: 'console.log("Hallo Welt");',
            Python: 'print("Hallo Welt")',
            Java: 'System.out.println("Hallo Welt");',
            "C#": 'Console.WriteLine("Hallo Welt");',
        },
    },
};

// Findet ein Beispiel für die passende Sprache (case-insensitiv).
function exampleFor(examples, language) {
    if (!examples || !language) return null;
    const key = Object.keys(examples).find(
        (k) => k.toLowerCase() === String(language).toLowerCase(),
    );
    return key ? examples[key] : null;
}

// Gibt die hartcodierte Einführung zu einem Grundthema zurück als
// { text, example } – oder null, wenn es kein Grundthema ist (dann muss
// die KI ran). `example` kann null sein, wenn es für die gewählte Sprache
// (noch) kein hartcodiertes Beispiel gibt – dann liefert die KI eins.
export function getHardcodedIntro(topic, language) {
    if (!topic) return null;
    const key = Object.keys(topicIntros).find(
        (t) => t.toLowerCase() === String(topic).toLowerCase(),
    );
    if (!key) return null;
    const entry = topicIntros[key];
    return { text: entry.text, example: exampleFor(entry.examples, language) };
}
