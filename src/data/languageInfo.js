// =============================================================
//  Basis-Infos zu den Programmiersprachen (fest hinterlegt)
// =============================================================
//
// Diese Inhalte sind fest "hardcoded" und werden auf der Seite
// "Lernen" angezeigt. Du kannst sie hier frei ergänzen oder ändern.
//
// Struktur pro Sprache:
//   intro:    kurze Einleitung
//   sections: Liste von Abschnitten { title, text, code }

export const languageInfo = {
    JavaScript: {
        intro: "JavaScript ist die Sprache des Webs. Sie läuft direkt im Browser und macht Webseiten interaktiv.",
        sections: [
            {
                title: "Variablen",
                text: "Mit let und const speicherst du Werte. const ist für Werte, die sich nicht mehr ändern.",
                code: "let alter = 25;\nconst name = 'Anna';",
            },
            {
                title: "Ausgabe",
                text: "Mit console.log() gibst du etwas in der Konsole aus.",
                code: "console.log('Hallo Welt');",
            },
            {
                title: "Bedingungen",
                text: "Mit if/else reagierst du auf unterschiedliche Fälle.",
                code: "if (alter >= 18) {\n  console.log('volljährig');\n} else {\n  console.log('minderjährig');\n}",
            },
            {
                title: "Schleifen",
                text: "Mit einer for-Schleife wiederholst du Code mehrmals.",
                code: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
            },
            {
                title: "Funktionen",
                text: "Funktionen bündeln Code, den du wiederverwenden kannst.",
                code: "function addiere(a, b) {\n  return a + b;\n}",
            },
        ],
    },

    Python: {
        intro: "Python ist eine leicht lesbare Sprache, ideal für Einsteiger und in vielen Bereichen wie Datenanalyse beliebt.",
        sections: [
            {
                title: "Variablen",
                text: "In Python brauchst du kein Schlüsselwort – du weist direkt zu.",
                code: "alter = 25\nname = 'Anna'",
            },
            {
                title: "Ausgabe",
                text: "Mit print() gibst du etwas aus.",
                code: "print('Hallo Welt')",
            },
            {
                title: "Bedingungen",
                text: "Einrückung ist in Python wichtig – sie ersetzt die geschweiften Klammern.",
                code: "if alter >= 18:\n    print('volljährig')\nelse:\n    print('minderjährig')",
            },
            {
                title: "Schleifen",
                text: "Mit for und range() wiederholst du Code.",
                code: "for i in range(1, 4):\n    print(i)",
            },
            {
                title: "Funktionen",
                text: "Funktionen definierst du mit def.",
                code: "def addiere(a, b):\n    return a + b",
            },
        ],
    },

    Java: {
        intro: "Java ist eine weit verbreitete, streng typisierte Sprache, die in großen Unternehmen und für Android genutzt wird.",
        sections: [
            {
                title: "Variablen",
                text: "In Java gibst du immer den Datentyp an.",
                code: "int alter = 25;\nString name = \"Anna\";",
            },
            {
                title: "Ausgabe",
                text: "Mit System.out.println() gibst du eine Zeile aus.",
                code: "System.out.println(\"Hallo Welt\");",
            },
            {
                title: "Bedingungen",
                text: "if/else funktioniert ähnlich wie in vielen anderen Sprachen.",
                code: "if (alter >= 18) {\n    System.out.println(\"volljährig\");\n} else {\n    System.out.println(\"minderjährig\");\n}",
            },
            {
                title: "Schleifen",
                text: "Die for-Schleife zählt mit einer Variable hoch.",
                code: "for (int i = 1; i <= 3; i++) {\n    System.out.println(i);\n}",
            },
            {
                title: "Methoden",
                text: "Methoden (Funktionen) haben einen Rückgabetyp.",
                code: "int addiere(int a, int b) {\n    return a + b;\n}",
            },
        ],
    },

    "C#": {
        intro: "C# ist eine moderne Sprache von Microsoft, die vor allem für Windows-Apps und Spiele (Unity) eingesetzt wird.",
        sections: [
            {
                title: "Variablen",
                text: "Auch in C# gibst du den Datentyp an (oder nutzt var).",
                code: "int alter = 25;\nstring name = \"Anna\";",
            },
            {
                title: "Ausgabe",
                text: "Mit Console.WriteLine() gibst du eine Zeile aus.",
                code: "Console.WriteLine(\"Hallo Welt\");",
            },
            {
                title: "Bedingungen",
                text: "if/else steuert den Programmablauf.",
                code: "if (alter >= 18) {\n    Console.WriteLine(\"volljährig\");\n} else {\n    Console.WriteLine(\"minderjährig\");\n}",
            },
            {
                title: "Schleifen",
                text: "Die for-Schleife wiederholt Code mehrmals.",
                code: "for (int i = 1; i <= 3; i++) {\n    Console.WriteLine(i);\n}",
            },
            {
                title: "Methoden",
                text: "Methoden bündeln wiederverwendbaren Code.",
                code: "int Addiere(int a, int b) {\n    return a + b;\n}",
            },
        ],
    },
};

export function getLanguageInfo(language) {
    return languageInfo[language] ?? languageInfo.JavaScript;
}
