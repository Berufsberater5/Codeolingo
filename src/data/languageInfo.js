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
        intro: "JavaScript ist die Sprache des Webs. Sie läuft direkt im Browser und macht Webseiten interaktiv – von kleinen Effekten bis zu kompletten Anwendungen. Mit Node.js kannst du damit auch Server und Werkzeuge schreiben.",
        sections: [
            {
                title: "Variablen",
                text: "Mit let und const speicherst du Werte. let kannst du später wieder ändern, const bleibt konstant. Das ältere var solltest du meiden.",
                code: "let alter = 25;\nalter = 26; // erlaubt\n\nconst name = 'Anna';\n// name = 'Ben'; // Fehler: const ist konstant",
            },
            {
                title: "Datentypen",
                text: "Die wichtigsten Typen sind number (Zahlen), string (Text), boolean (true/false) sowie null und undefined. Mit typeof prüfst du den Typ eines Werts.",
                code: "let zahl = 42;\nlet text = 'Hallo';\nlet aktiv = true;\nconsole.log(typeof zahl); // \"number\"",
            },
            {
                title: "Ausgabe",
                text: "Mit console.log() gibst du etwas in der Konsole aus – ideal zum Testen. Du kannst mehrere Werte mit Komma trennen.",
                code: "console.log('Hallo Welt');\nconsole.log('Summe:', 3 + 4);",
            },
            {
                title: "Kommentare",
                text: "Kommentare erklären deinen Code und werden nicht ausgeführt. Nutze sie sparsam für das Warum, nicht für das Offensichtliche.",
                code: "// einzeiliger Kommentar\n\n/* mehrzeiliger\n   Kommentar */",
            },
            {
                title: "Bedingungen",
                text: "Mit if / else if / else reagierst du auf verschiedene Fälle. Vergleiche am besten mit === (prüft Wert und Typ).",
                code: "if (alter >= 18) {\n  console.log('volljährig');\n} else if (alter >= 6) {\n  console.log('Schulkind');\n} else {\n  console.log('klein');\n}",
            },
            {
                title: "Schleifen",
                text: "Mit einer for-Schleife wiederholst du Code eine bekannte Anzahl an Malen. while läuft, solange eine Bedingung wahr ist.",
                code: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}\n\nlet n = 0;\nwhile (n < 3) {\n  n++;\n}",
            },
            {
                title: "Arrays",
                text: "Ein Array ist eine geordnete Liste von Werten. Der Zugriff erfolgt über den Index, der bei 0 beginnt. Mit push() hängst du etwas an.",
                code: "const farben = ['rot', 'grün', 'blau'];\nconsole.log(farben[0]);   // rot\nconsole.log(farben.length); // 3\nfarben.push('gelb');",
            },
            {
                title: "Objekte",
                text: "Objekte bündeln zusammengehörende Daten als Schlüssel-Wert-Paare. Auf die Werte greifst du über den Namen zu.",
                code: "const person = {\n  name: 'Anna',\n  alter: 25,\n};\nconsole.log(person.name); // Anna",
            },
            {
                title: "Funktionen",
                text: "Funktionen bündeln Code, den du wiederverwenden kannst. Pfeilfunktionen (=>) sind eine kürzere Schreibweise.",
                code: "function addiere(a, b) {\n  return a + b;\n}\n\nconst malZwei = (x) => x * 2;",
            },
            {
                title: "Strings",
                text: "Mit Template-Strings (Backticks) fügst du Variablen bequem in Text ein – das ist übersichtlicher als das Zusammenkleben mit +.",
                code: "const name = 'Anna';\nconsole.log(`Hallo ${name}!`);",
            },
        ],
    },

    Python: {
        intro: "Python ist eine leicht lesbare Sprache und ideal für Einsteiger. Durch die klare Syntax und die riesige Auswahl an Bibliotheken ist sie in Bereichen wie Datenanalyse, KI, Automatisierung und Web sehr beliebt.",
        sections: [
            {
                title: "Variablen",
                text: "In Python brauchst du kein Schlüsselwort – du weist den Wert direkt zu. Variablennamen schreibt man klein_mit_unterstrich.",
                code: "alter = 25\nname = 'Anna'\nalter = 26  # jederzeit änderbar",
            },
            {
                title: "Datentypen",
                text: "Wichtige Typen sind int (ganze Zahlen), float (Kommazahlen), str (Text) und bool (True/False). Mit type() zeigst du den Typ an.",
                code: "zahl = 42\npreis = 9.99\ntext = 'Hallo'\naktiv = True\nprint(type(zahl))  # <class 'int'>",
            },
            {
                title: "Ausgabe",
                text: "Mit print() gibst du etwas aus. Mehrere Werte trennst du mit Komma – sie werden mit Leerzeichen ausgegeben.",
                code: "print('Hallo Welt')\nprint('Summe:', 3 + 4)",
            },
            {
                title: "Kommentare",
                text: "Alles nach einem # ist ein Kommentar und wird nicht ausgeführt – gut, um Code kurz zu erklären.",
                code: "# das ist ein Kommentar\nprint('Hi')  # auch am Zeilenende möglich",
            },
            {
                title: "Bedingungen",
                text: "Die Einrückung ist in Python wichtig – sie ersetzt die geschweiften Klammern. Für weitere Fälle nutzt du elif.",
                code: "if alter >= 18:\n    print('volljährig')\nelif alter >= 6:\n    print('Schulkind')\nelse:\n    print('klein')",
            },
            {
                title: "Schleifen",
                text: "Mit for und range() wiederholst du Code. Eine while-Schleife läuft, solange die Bedingung wahr ist.",
                code: "for i in range(1, 4):\n    print(i)\n\nn = 0\nwhile n < 3:\n    n += 1",
            },
            {
                title: "Listen",
                text: "Eine Liste speichert mehrere Werte in einer festen Reihenfolge. Der Zugriff erfolgt über den Index ab 0, anhängen mit append().",
                code: "farben = ['rot', 'grün', 'blau']\nprint(farben[0])    # rot\nprint(len(farben))  # 3\nfarben.append('gelb')",
            },
            {
                title: "Dictionaries",
                text: "Ein Dictionary speichert Schlüssel-Wert-Paare. Über den Schlüssel kommst du an den Wert.",
                code: "person = {'name': 'Anna', 'alter': 25}\nprint(person['name'])  # Anna",
            },
            {
                title: "Funktionen",
                text: "Funktionen definierst du mit def. Mit return gibst du ein Ergebnis zurück.",
                code: "def addiere(a, b):\n    return a + b\n\nprint(addiere(3, 4))  # 7",
            },
            {
                title: "Strings (f-Strings)",
                text: "Mit f-Strings (ein f vor dem Text) fügst du Variablen direkt in einen String ein.",
                code: "name = 'Anna'\nprint(f'Hallo {name}!')",
            },
        ],
    },

    Java: {
        intro: "Java ist eine weit verbreitete, streng typisierte Sprache. Sie wird in großen Unternehmen, für Android-Apps und für serverseitige Systeme genutzt. Der Code läuft auf jeder Plattform mit einer Java-Laufzeitumgebung.",
        sections: [
            {
                title: "Variablen",
                text: "In Java gibst du immer den Datentyp an. Der Typ legt fest, welche Werte die Variable aufnehmen kann.",
                code: "int alter = 25;\nString name = \"Anna\";\nalter = 26; // erlaubt",
            },
            {
                title: "Datentypen",
                text: "Häufige Typen sind int (ganze Zahlen), double (Kommazahlen), boolean (true/false), char (ein Zeichen) und String (Text).",
                code: "int zahl = 42;\ndouble preis = 9.99;\nboolean aktiv = true;\nchar buchstabe = 'A';",
            },
            {
                title: "Ausgabe",
                text: "Mit System.out.println() gibst du eine Zeile aus. Mit + verbindest du Text und Werte.",
                code: "System.out.println(\"Hallo Welt\");\nSystem.out.println(\"Summe: \" + (3 + 4));",
            },
            {
                title: "Kommentare",
                text: "Kommentare erklären deinen Code und werden nicht ausgeführt.",
                code: "// einzeiliger Kommentar\n\n/* mehrzeiliger\n   Kommentar */",
            },
            {
                title: "Bedingungen",
                text: "if / else if / else steuert den Programmablauf je nach Bedingung.",
                code: "if (alter >= 18) {\n    System.out.println(\"volljährig\");\n} else if (alter >= 6) {\n    System.out.println(\"Schulkind\");\n} else {\n    System.out.println(\"klein\");\n}",
            },
            {
                title: "Schleifen",
                text: "Die for-Schleife zählt mit einer Variable hoch. Die while-Schleife läuft, solange die Bedingung wahr ist.",
                code: "for (int i = 1; i <= 3; i++) {\n    System.out.println(i);\n}\n\nint n = 0;\nwhile (n < 3) {\n    n++;\n}",
            },
            {
                title: "Arrays",
                text: "Ein Array hat eine feste Größe und speichert Werte gleichen Typs. Der Zugriff erfolgt über den Index ab 0.",
                code: "int[] zahlen = {1, 2, 3};\nSystem.out.println(zahlen[0]);      // 1\nSystem.out.println(zahlen.length); // 3",
            },
            {
                title: "Methoden",
                text: "Methoden (Funktionen) haben einen Rückgabetyp. void bedeutet, dass nichts zurückgegeben wird.",
                code: "int addiere(int a, int b) {\n    return a + b;\n}",
            },
            {
                title: "Klassen",
                text: "In Java lebt fast aller Code in Klassen. Eine Klasse ist eine Vorlage für Objekte mit Daten und Methoden.",
                code: "class Hund {\n    String name;\n\n    void bellen() {\n        System.out.println(name + \" wuff!\");\n    }\n}",
            },
        ],
    },

    "C#": {
        intro: "C# ist eine moderne, streng typisierte Sprache von Microsoft. Sie wird vor allem für Windows-Anwendungen, Web-Backends (ASP.NET) und Spiele mit der Unity-Engine eingesetzt.",
        sections: [
            {
                title: "Variablen",
                text: "Auch in C# gibst du den Datentyp an – oder du nutzt var, dann wird der Typ automatisch erkannt.",
                code: "int alter = 25;\nstring name = \"Anna\";\nvar aktiv = true; // Typ wird erkannt",
            },
            {
                title: "Datentypen",
                text: "Übliche Typen sind int (ganze Zahlen), double (Kommazahlen), bool (true/false), char (ein Zeichen) und string (Text).",
                code: "int zahl = 42;\ndouble preis = 9.99;\nbool aktiv = true;\nchar buchstabe = 'A';",
            },
            {
                title: "Ausgabe",
                text: "Mit Console.WriteLine() gibst du eine Zeile aus.",
                code: "Console.WriteLine(\"Hallo Welt\");\nConsole.WriteLine(\"Summe: \" + (3 + 4));",
            },
            {
                title: "Kommentare",
                text: "Kommentare werden nicht ausgeführt und dienen der Erklärung.",
                code: "// einzeiliger Kommentar\n\n/* mehrzeiliger\n   Kommentar */",
            },
            {
                title: "Bedingungen",
                text: "if / else if / else steuert, welcher Codeblock ausgeführt wird.",
                code: "if (alter >= 18) {\n    Console.WriteLine(\"volljährig\");\n} else if (alter >= 6) {\n    Console.WriteLine(\"Schulkind\");\n} else {\n    Console.WriteLine(\"klein\");\n}",
            },
            {
                title: "Schleifen",
                text: "Die for-Schleife wiederholt Code mehrmals, die while-Schleife läuft, solange die Bedingung gilt.",
                code: "for (int i = 1; i <= 3; i++) {\n    Console.WriteLine(i);\n}\n\nint n = 0;\nwhile (n < 3) {\n    n++;\n}",
            },
            {
                title: "Arrays & Listen",
                text: "Ein Array hat eine feste Größe. Eine List<T> kann dynamisch wachsen und ist oft praktischer.",
                code: "int[] zahlen = {1, 2, 3};\nvar namen = new List<string> { \"Anna\", \"Ben\" };\nnamen.Add(\"Cara\");",
            },
            {
                title: "Methoden",
                text: "Methoden bündeln wiederverwendbaren Code und haben einen Rückgabetyp (void = nichts zurück).",
                code: "int Addiere(int a, int b) {\n    return a + b;\n}",
            },
            {
                title: "Strings",
                text: "Mit einem $ vor dem Text (String-Interpolation) fügst du Variablen direkt in den String ein.",
                code: "string name = \"Anna\";\nConsole.WriteLine($\"Hallo {name}!\");",
            },
        ],
    },
};

export function getLanguageInfo(language) {
    return languageInfo[language] ?? languageInfo.JavaScript;
}
