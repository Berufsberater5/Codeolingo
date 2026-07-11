// =============================================================
//  Beispielaufgaben – Thema "Ausgabe" (JavaScript)
// =============================================================
// 10 Beispiele je Schwierigkeitsgrad (1-10).

export const ausgabeExamples = [
    // ---------- Schwierigkeit 1: Text ausgeben ----------
    { difficulty: 1, task: "Gib den Text 'Hallo Welt' aus.", solution: "console.log('Hallo Welt');" },
    { difficulty: 1, task: "Gib den Text 'Guten Tag' aus.", solution: "console.log('Guten Tag');" },
    { difficulty: 1, task: "Gib den Text 'Hi' aus.", solution: "console.log('Hi');" },
    { difficulty: 1, task: "Gib den Text 'Willkommen' aus.", solution: "console.log('Willkommen');" },
    { difficulty: 1, task: "Gib den Text 'Codeolingo' aus.", solution: "console.log('Codeolingo');" },
    { difficulty: 1, task: "Gib den Text 'Tschüss' aus.", solution: "console.log('Tschüss');" },
    { difficulty: 1, task: "Gib den Text 'Los geht es' aus.", solution: "console.log('Los geht es');" },
    { difficulty: 1, task: "Gib den Text 'Hallo Tom' aus.", solution: "console.log('Hallo Tom');" },
    { difficulty: 1, task: "Gib den Text 'Gute Nacht' aus.", solution: "console.log('Gute Nacht');" },
    { difficulty: 1, task: "Gib den Text 'Danke' aus.", solution: "console.log('Danke');" },

    // ---------- Schwierigkeit 2: Zahl ausgeben ----------
    { difficulty: 2, task: "Gib die Zahl 42 aus.", solution: "console.log(42);" },
    { difficulty: 2, task: "Gib die Zahl 7 aus.", solution: "console.log(7);" },
    { difficulty: 2, task: "Gib die Zahl 100 aus.", solution: "console.log(100);" },
    { difficulty: 2, task: "Gib die Zahl 0 aus.", solution: "console.log(0);" },
    { difficulty: 2, task: "Gib die Zahl 2024 aus.", solution: "console.log(2024);" },
    { difficulty: 2, task: "Gib die Zahl 3.14 aus.", solution: "console.log(3.14);" },
    { difficulty: 2, task: "Gib die Zahl -5 aus.", solution: "console.log(-5);" },
    { difficulty: 2, task: "Gib die Zahl 999 aus.", solution: "console.log(999);" },
    { difficulty: 2, task: "Gib die Zahl 1 aus.", solution: "console.log(1);" },
    { difficulty: 2, task: "Gib die Zahl 50 aus.", solution: "console.log(50);" },

    // ---------- Schwierigkeit 3: Variablenwert ausgeben ----------
    { difficulty: 3, task: "Die Variable name ist 'Anna'. Gib den Wert von name aus.", solution: "let name = 'Anna';\nconsole.log(name);" },
    { difficulty: 3, task: "Die Variable alter ist 20. Gib den Wert von alter aus.", solution: "let alter = 20;\nconsole.log(alter);" },
    { difficulty: 3, task: "Die Variable stadt ist 'Berlin'. Gib den Wert von stadt aus.", solution: "let stadt = 'Berlin';\nconsole.log(stadt);" },
    { difficulty: 3, task: "Die Variable preis ist 9.99. Gib den Wert von preis aus.", solution: "let preis = 9.99;\nconsole.log(preis);" },
    { difficulty: 3, task: "Die Variable punkte ist 88. Gib den Wert von punkte aus.", solution: "let punkte = 88;\nconsole.log(punkte);" },
    { difficulty: 3, task: "Die Variable aktiv ist true. Gib den Wert von aktiv aus.", solution: "let aktiv = true;\nconsole.log(aktiv);" },
    { difficulty: 3, task: "Die Variable tier ist 'Katze'. Gib den Wert von tier aus.", solution: "let tier = 'Katze';\nconsole.log(tier);" },
    { difficulty: 3, task: "Die Variable jahr ist 2024. Gib den Wert von jahr aus.", solution: "let jahr = 2024;\nconsole.log(jahr);" },
    { difficulty: 3, task: "Die Variable gruss ist 'Hallo'. Gib den Wert von gruss aus.", solution: "let gruss = 'Hallo';\nconsole.log(gruss);" },
    { difficulty: 3, task: "Die Variable menge ist 12. Gib den Wert von menge aus.", solution: "let menge = 12;\nconsole.log(menge);" },

    // ---------- Schwierigkeit 4: Text + Variable verbinden ----------
    { difficulty: 4, task: "Die Variable name ist 'Anna'. Gib 'Hallo Anna' aus, indem du den Text mit der Variable verbindest.", solution: "let name = 'Anna';\nconsole.log('Hallo ' + name);" },
    { difficulty: 4, task: "Die Variable stadt ist 'Wien'. Gib 'Ich wohne in Wien' aus.", solution: "let stadt = 'Wien';\nconsole.log('Ich wohne in ' + stadt);" },
    { difficulty: 4, task: "Die Variable alter ist 25. Gib 'Alter: 25' aus.", solution: "let alter = 25;\nconsole.log('Alter: ' + alter);" },
    { difficulty: 4, task: "Die Variable tier ist 'Hund'. Gib 'Mein Tier ist ein Hund' aus.", solution: "let tier = 'Hund';\nconsole.log('Mein Tier ist ein ' + tier);" },
    { difficulty: 4, task: "Die Variable punkte ist 90. Gib 'Punkte: 90' aus.", solution: "let punkte = 90;\nconsole.log('Punkte: ' + punkte);" },
    { difficulty: 4, task: "Die Variable name ist 'Tom'. Gib 'Willkommen, Tom!' aus.", solution: "let name = 'Tom';\nconsole.log('Willkommen, ' + name + '!');" },
    { difficulty: 4, task: "Die Variable farbe ist 'blau'. Gib 'Die Farbe ist blau' aus.", solution: "let farbe = 'blau';\nconsole.log('Die Farbe ist ' + farbe);" },
    { difficulty: 4, task: "Die Variable preis ist 5. Gib 'Das kostet 5 Euro' aus.", solution: "let preis = 5;\nconsole.log('Das kostet ' + preis + ' Euro');" },
    { difficulty: 4, task: "Die Variable land ist 'Italien'. Gib 'Ich reise nach Italien' aus.", solution: "let land = 'Italien';\nconsole.log('Ich reise nach ' + land);" },
    { difficulty: 4, task: "Die Variable note ist 1. Gib 'Deine Note: 1' aus.", solution: "let note = 1;\nconsole.log('Deine Note: ' + note);" },

    // ---------- Schwierigkeit 5: Ergebnis einer Rechnung ausgeben ----------
    { difficulty: 5, task: "Gib das Ergebnis der Rechnung 3 + 4 aus (also 7).", solution: "console.log(3 + 4);" },
    { difficulty: 5, task: "Gib das Ergebnis der Rechnung 10 * 5 aus.", solution: "console.log(10 * 5);" },
    { difficulty: 5, task: "Gib das Ergebnis der Rechnung 20 - 8 aus.", solution: "console.log(20 - 8);" },
    { difficulty: 5, task: "Gib das Ergebnis der Rechnung 100 / 4 aus.", solution: "console.log(100 / 4);" },
    { difficulty: 5, task: "Gib das Ergebnis der Rechnung 2 + 2 * 3 aus.", solution: "console.log(2 + 2 * 3);" },
    { difficulty: 5, task: "Gib das Ergebnis der Rechnung 17 % 5 aus.", solution: "console.log(17 % 5);" },
    { difficulty: 5, task: "Gib das Ergebnis der Rechnung (5 + 5) * 2 aus.", solution: "console.log((5 + 5) * 2);" },
    { difficulty: 5, task: "Gib das Ergebnis der Rechnung 9 * 9 aus.", solution: "console.log(9 * 9);" },
    { difficulty: 5, task: "Gib das Ergebnis der Rechnung 50 - 25 aus.", solution: "console.log(50 - 25);" },
    { difficulty: 5, task: "Gib das Ergebnis der Rechnung 6 + 6 + 6 aus.", solution: "console.log(6 + 6 + 6);" },

    // ---------- Schwierigkeit 6: mehrere Zeilen ----------
    { difficulty: 6, task: "Gib nacheinander die drei Buchstaben 'a', 'b' und 'c' aus (jeweils in einer eigenen Zeile).", solution: "console.log('a');\nconsole.log('b');\nconsole.log('c');" },
    { difficulty: 6, task: "Gib nacheinander die Zahlen 1, 2 und 3 aus (jeweils in einer eigenen Zeile).", solution: "console.log(1);\nconsole.log(2);\nconsole.log(3);" },
    { difficulty: 6, task: "Gib nacheinander die Wörter 'rot', 'gelb' und 'grün' aus (je eigene Zeile).", solution: "console.log('rot');\nconsole.log('gelb');\nconsole.log('grün');" },
    { difficulty: 6, task: "Gib nacheinander 'Guten Morgen' und 'Guten Abend' aus (je eigene Zeile).", solution: "console.log('Guten Morgen');\nconsole.log('Guten Abend');" },
    { difficulty: 6, task: "Gib nacheinander die Zahlen 10, 20 und 30 aus (je eigene Zeile).", solution: "console.log(10);\nconsole.log(20);\nconsole.log(30);" },
    { difficulty: 6, task: "Gib nacheinander 'Montag', 'Dienstag' und 'Mittwoch' aus (je eigene Zeile).", solution: "console.log('Montag');\nconsole.log('Dienstag');\nconsole.log('Mittwoch');" },
    { difficulty: 6, task: "Gib nacheinander die Buchstaben 'X', 'Y' und 'Z' aus (je eigene Zeile).", solution: "console.log('X');\nconsole.log('Y');\nconsole.log('Z');" },
    { difficulty: 6, task: "Gib nacheinander 'eins', 'zwei' und 'drei' aus (je eigene Zeile).", solution: "console.log('eins');\nconsole.log('zwei');\nconsole.log('drei');" },
    { difficulty: 6, task: "Gib nacheinander die Zahlen 5, 10 und 15 aus (je eigene Zeile).", solution: "console.log(5);\nconsole.log(10);\nconsole.log(15);" },
    { difficulty: 6, task: "Gib nacheinander 'Start', 'Mitte' und 'Ende' aus (je eigene Zeile).", solution: "console.log('Start');\nconsole.log('Mitte');\nconsole.log('Ende');" },

    // ---------- Schwierigkeit 7: mehrere Variablen kombinieren ----------
    { difficulty: 7, task: "Die Variablen name ('Anna') und alter (20) sind gegeben. Gib 'Name: Anna, Alter: 20' aus.", solution: "let name = 'Anna';\nlet alter = 20;\nconsole.log('Name: ' + name + ', Alter: ' + alter);" },
    { difficulty: 7, task: "Die Variablen stadt ('Wien') und land ('Österreich') sind gegeben. Gib 'Wien, Österreich' aus.", solution: "let stadt = 'Wien';\nlet land = 'Österreich';\nconsole.log(stadt + ', ' + land);" },
    { difficulty: 7, task: "Die Variablen produkt ('Apfel') und preis (2) sind gegeben. Gib 'Apfel kostet 2 Euro' aus.", solution: "let produkt = 'Apfel';\nlet preis = 2;\nconsole.log(produkt + ' kostet ' + preis + ' Euro');" },
    { difficulty: 7, task: "Die Variablen vorname ('Tom') und nachname ('Meier') sind gegeben. Gib 'Tom Meier' aus.", solution: "let vorname = 'Tom';\nlet nachname = 'Meier';\nconsole.log(vorname + ' ' + nachname);" },
    { difficulty: 7, task: "Die Variablen a (3) und b (4) sind gegeben. Gib '3 + 4 = 7' aus.", solution: "let a = 3;\nlet b = 4;\nconsole.log(a + ' + ' + b + ' = ' + (a + b));" },
    { difficulty: 7, task: "Die Variablen fach ('Mathe') und note (1) sind gegeben. Gib 'Mathe: Note 1' aus.", solution: "let fach = 'Mathe';\nlet note = 1;\nconsole.log(fach + ': Note ' + note);" },
    { difficulty: 7, task: "Die Variablen tag (15) und monat (6) sind gegeben. Gib '15.6.' aus.", solution: "let tag = 15;\nlet monat = 6;\nconsole.log(tag + '.' + monat + '.');" },
    { difficulty: 7, task: "Die Variablen team ('A') und punkte (12) sind gegeben. Gib 'Team A: 12 Punkte' aus.", solution: "let team = 'A';\nlet punkte = 12;\nconsole.log('Team ' + team + ': ' + punkte + ' Punkte');" },
    { difficulty: 7, task: "Die Variablen stunde (14) und minute (30) sind gegeben. Gib '14:30' aus.", solution: "let stunde = 14;\nlet minute = 30;\nconsole.log(stunde + ':' + minute);" },
    { difficulty: 7, task: "Die Variablen tier ('Hund') und anzahl (2) sind gegeben. Gib 'Ich habe 2 Hund(e)' aus.", solution: "let tier = 'Hund';\nlet anzahl = 2;\nconsole.log('Ich habe ' + anzahl + ' ' + tier + '(e)');" },

    // ---------- Schwierigkeit 8: Ausgabe mit Schleife ----------
    { difficulty: 8, task: "Gib mit einer Schleife dreimal eine Zeile aus: 'Zeile 1', 'Zeile 2', 'Zeile 3'.", solution: "for (let i = 1; i <= 3; i++) {\n  console.log('Zeile ' + i);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife fünfmal eine Zeile aus: 'Punkt 1' bis 'Punkt 5'.", solution: "for (let i = 1; i <= 5; i++) {\n  console.log('Punkt ' + i);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife 'Runde 1' bis 'Runde 4' aus.", solution: "for (let i = 1; i <= 4; i++) {\n  console.log('Runde ' + i);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife 'Nr. 1' bis 'Nr. 10' aus.", solution: "for (let i = 1; i <= 10; i++) {\n  console.log('Nr. ' + i);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife 'Tag 1' bis 'Tag 7' aus.", solution: "for (let i = 1; i <= 7; i++) {\n  console.log('Tag ' + i);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife 'Schritt 1' bis 'Schritt 3' aus.", solution: "for (let i = 1; i <= 3; i++) {\n  console.log('Schritt ' + i);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife 'Level 1' bis 'Level 5' aus.", solution: "for (let i = 1; i <= 5; i++) {\n  console.log('Level ' + i);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife 'Frage 1' bis 'Frage 6' aus.", solution: "for (let i = 1; i <= 6; i++) {\n  console.log('Frage ' + i);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife 'Box 1' bis 'Box 4' aus.", solution: "for (let i = 1; i <= 4; i++) {\n  console.log('Box ' + i);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife 'Platz 1' bis 'Platz 3' aus.", solution: "for (let i = 1; i <= 3; i++) {\n  console.log('Platz ' + i);\n}" },

    // ---------- Schwierigkeit 9: Array mit join ausgeben ----------
    { difficulty: 9, task: "Gib die Zahlen 1 bis 5 in einer einzigen Zeile aus, durch Komma getrennt (also '1,2,3,4,5').", solution: "let zahlen = [1, 2, 3, 4, 5];\nconsole.log(zahlen.join(','));" },
    { difficulty: 9, task: "Gib die Wörter 'a', 'b', 'c' in einer Zeile aus, durch Bindestrich getrennt (also 'a-b-c').", solution: "let woerter = ['a', 'b', 'c'];\nconsole.log(woerter.join('-'));" },
    { difficulty: 9, task: "Gib die Zahlen 10, 20, 30 in einer Zeile aus, durch Leerzeichen getrennt.", solution: "let zahlen = [10, 20, 30];\nconsole.log(zahlen.join(' '));" },
    { difficulty: 9, task: "Gib die Namen 'Tom', 'Anna', 'Max' in einer Zeile aus, durch Komma getrennt.", solution: "let namen = ['Tom', 'Anna', 'Max'];\nconsole.log(namen.join(','));" },
    { difficulty: 9, task: "Gib die Zahlen 2, 4, 6, 8 in einer Zeile aus, durch '/' getrennt.", solution: "let zahlen = [2, 4, 6, 8];\nconsole.log(zahlen.join('/'));" },
    { difficulty: 9, task: "Gib die Wochentage 'Mo', 'Di', 'Mi' in einer Zeile aus, durch Komma getrennt.", solution: "let tage = ['Mo', 'Di', 'Mi'];\nconsole.log(tage.join(','));" },
    { difficulty: 9, task: "Gib die Buchstaben 'x', 'y', 'z' ohne Trennzeichen in einer Zeile aus (also 'xyz').", solution: "let buchstaben = ['x', 'y', 'z'];\nconsole.log(buchstaben.join(''));" },
    { difficulty: 9, task: "Gib die Zahlen 100, 200 in einer Zeile aus, durch ' und ' getrennt.", solution: "let zahlen = [100, 200];\nconsole.log(zahlen.join(' und '));" },
    { difficulty: 9, task: "Gib die Farben 'rot', 'grün', 'blau' in einer Zeile aus, durch Komma getrennt.", solution: "let farben = ['rot', 'grün', 'blau'];\nconsole.log(farben.join(','));" },
    { difficulty: 9, task: "Gib die Zahlen 1, 3, 5, 7, 9 in einer Zeile aus, durch Komma getrennt.", solution: "let zahlen = [1, 3, 5, 7, 9];\nconsole.log(zahlen.join(','));" },

    // ---------- Schwierigkeit 10: formatierte Ausgabe ----------
    { difficulty: 10, task: "Die Variable preis ist 9.99. Gib sie formatiert als 'Preis: 9.99€' aus.", solution: "let preis = 9.99;\nconsole.log('Preis: ' + preis + '€');" },
    { difficulty: 10, task: "Die Variable temperatur ist 21. Gib sie formatiert als 'Es sind 21°C' aus.", solution: "let temperatur = 21;\nconsole.log('Es sind ' + temperatur + '°C');" },
    { difficulty: 10, task: "Die Variable prozent ist 75. Gib sie formatiert als 'Fortschritt: 75%' aus.", solution: "let prozent = 75;\nconsole.log('Fortschritt: ' + prozent + '%');" },
    { difficulty: 10, task: "Die Variablen name ('Anna') und punkte (95) sind gegeben. Gib 'Anna hat 95 Punkte erreicht!' aus.", solution: "let name = 'Anna';\nlet punkte = 95;\nconsole.log(name + ' hat ' + punkte + ' Punkte erreicht!');" },
    { difficulty: 10, task: "Die Variable betrag ist 1000. Gib ihn formatiert als 'Guthaben: 1000 EUR' aus.", solution: "let betrag = 1000;\nconsole.log('Guthaben: ' + betrag + ' EUR');" },
    { difficulty: 10, task: "Die Variable geschwindigkeit ist 50. Gib sie formatiert als '50 km/h' aus.", solution: "let geschwindigkeit = 50;\nconsole.log(geschwindigkeit + ' km/h');" },
    { difficulty: 10, task: "Nutze eine Vorlage (Template-String), um bei name = 'Tom' `Hallo Tom!` auszugeben.", solution: "let name = 'Tom';\nconsole.log(`Hallo ${name}!`);" },
    { difficulty: 10, task: "Die Variable gewicht ist 3.5. Gib es formatiert als 'Gewicht: 3.5 kg' aus.", solution: "let gewicht = 3.5;\nconsole.log('Gewicht: ' + gewicht + ' kg');" },
    { difficulty: 10, task: "Nutze einen Template-String, um bei a = 2 und b = 3 `2 + 3 = 5` auszugeben.", solution: "let a = 2;\nlet b = 3;\nconsole.log(`${a} + ${b} = ${a + b}`);" },
    { difficulty: 10, task: "Die Variable punkte ist 88. Gib sie formatiert als 'Du hast 88 von 100 Punkten' aus.", solution: "let punkte = 88;\nconsole.log('Du hast ' + punkte + ' von 100 Punkten');" },
];
