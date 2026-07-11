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
// So werden die Schwierigkeitsgrade auf die 10 Level verteilt:
//
//   Level 1  ->  Schwierigkeit 1
//   Level 2  ->  Schwierigkeit 2
//   ...
//   Level 10 ->  Schwierigkeit 10
//
// (Diese Zuordnung ist weiter unten über LEVEL_COUNT / difficultyForLevel
//  definiert und wird vom Backend genutzt.)
//
// Die Themen hier sind die GRUNDLAGEN, die es in praktisch jeder
// Programmiersprache gibt:
//   Variablen, Datentypen, Operatoren, Bedingungen, Schleifen,
//   Funktionen, Ausgabe.
// Für jedes Thema gibt es ein Beispiel pro Schwierigkeit (1-10).
// Sprache der Beispiele: hier JavaScript.

export const exampleTasks = [
    // ---------- Variablen ----------
    {
        topic: "Variablen",
        difficulty: 1,
        task: "Erstelle eine Variable namens x mit dem Wert 5.",
        solution: "let x = 5;",
    },
    {
        topic: "Variablen",
        difficulty: 2,
        task: "Erstelle eine Variable namens name mit dem Text 'Tom'.",
        solution: "let name = 'Tom';",
    },
    {
        topic: "Variablen",
        difficulty: 3,
        task: "Erstelle zwei Variablen: a mit dem Wert 3 und b mit dem Wert 4.",
        solution: "let a = 3;\nlet b = 4;",
    },
    {
        topic: "Variablen",
        difficulty: 4,
        task: "Die Variable a ist 5 und b ist 10. Speichere die Summe in einer neuen Variable c.",
        solution: "let a = 5;\nlet b = 10;\nlet c = a + b;",
    },
    {
        topic: "Variablen",
        difficulty: 5,
        task: "Die Variablen x = 1 und y = 2. Vertausche ihre Werte, sodass danach x = 2 und y = 1 ist.",
        solution: "let x = 1;\nlet y = 2;\nlet temp = x;\nx = y;\ny = temp;",
    },
    {
        topic: "Variablen",
        difficulty: 6,
        task: "Erstelle die Variablen gruss ('Hallo ') und wer ('Welt'). Verbinde beide zu einer Variable satz.",
        solution: "let gruss = 'Hallo ';\nlet wer = 'Welt';\nlet satz = gruss + wer;",
    },
    {
        topic: "Variablen",
        difficulty: 7,
        task: "Definiere eine Konstante PI mit dem Wert 3.14 und berechne damit den Umfang eines Kreises mit Radius 2 in der Variable umfang (Umfang = 2 * PI * Radius).",
        solution: "const PI = 3.14;\nlet radius = 2;\nlet umfang = 2 * PI * radius;",
    },
    {
        topic: "Variablen",
        difficulty: 8,
        task: "Ein Artikel kostet preis = 100 und hat rabatt = 20 (Prozent). Berechne den Endpreis in der Variable endpreis.",
        solution: "let preis = 100;\nlet rabatt = 20;\nlet endpreis = preis - (preis * rabatt / 100);",
    },
    {
        topic: "Variablen",
        difficulty: 9,
        task: "Ein Konto hat kontostand = 1000. Es kommen einzahlung = 250 dazu und auszahlung = 100 gehen ab. Berechne den neuen Stand in neuerStand.",
        solution: "let kontostand = 1000;\nlet einzahlung = 250;\nlet auszahlung = 100;\nlet neuerStand = kontostand + einzahlung - auszahlung;",
    },
    {
        topic: "Variablen",
        difficulty: 10,
        task: "Die Temperatur celsius = 25 soll in Fahrenheit umgerechnet werden (Formel: F = C * 9/5 + 32). Speichere das Ergebnis in fahrenheit.",
        solution: "let celsius = 25;\nlet fahrenheit = celsius * 9 / 5 + 32;",
    },

    // ---------- Datentypen ----------
    {
        topic: "Datentypen",
        difficulty: 1,
        task: "Erstelle eine Zahl-Variable alter mit dem Wert 18.",
        solution: "let alter = 18;",
    },
    {
        topic: "Datentypen",
        difficulty: 2,
        task: "Erstelle eine Text-Variable (String) gruss mit dem Inhalt 'Hi'.",
        solution: "let gruss = 'Hi';",
    },
    {
        topic: "Datentypen",
        difficulty: 3,
        task: "Erstelle einen Wahrheitswert (Boolean) istOffen mit dem Wert true.",
        solution: "let istOffen = true;",
    },
    {
        topic: "Datentypen",
        difficulty: 4,
        task: "Wandle den Text '42' in eine Zahl um und speichere sie in zahl.",
        solution: "let zahl = Number('42');",
    },
    {
        topic: "Datentypen",
        difficulty: 5,
        task: "Wandle die Zahl 7 in einen Text um und speichere ihn in text.",
        solution: "let text = String(7);",
    },
    {
        topic: "Datentypen",
        difficulty: 6,
        task: "Finde mit typeof heraus, welchen Datentyp der Wert 'hallo' hat, und speichere das Ergebnis in typ.",
        solution: "let typ = typeof 'hallo';",
    },
    {
        topic: "Datentypen",
        difficulty: 7,
        task: "Wandle den Text '3.7' in eine Kommazahl um, runde sie zur nächsten ganzen Zahl und speichere das Ergebnis in gerundet.",
        solution: "let gerundet = Math.round(Number('3.7'));",
    },
    {
        topic: "Datentypen",
        difficulty: 8,
        task: "Gegeben ist wert = '10' (ein Text). Addiere die Zahl 5 so, dass das Ergebnis 15 (nicht '105') ist, und speichere es in summe.",
        solution: "let wert = '10';\nlet summe = Number(wert) + 5;",
    },
    {
        topic: "Datentypen",
        difficulty: 9,
        task: "Die Variable x ist 0. Speichere in istFalsy, ob x als Wahrheitswert 'falsy' (also false) gilt.",
        solution: "let x = 0;\nlet istFalsy = !x;",
    },
    {
        topic: "Datentypen",
        difficulty: 10,
        task: "Gegeben ist eingabe = 'true' (ein Text). Wandle ihn so in einen echten Wahrheitswert um, dass nur der Text 'true' zu true wird, und speichere ihn in wert.",
        solution: "let eingabe = 'true';\nlet wert = eingabe === 'true';",
    },

    // ---------- Operatoren ----------
    {
        topic: "Operatoren",
        difficulty: 1,
        task: "Addiere 2 und 3 und speichere das Ergebnis in summe.",
        solution: "let summe = 2 + 3;",
    },
    {
        topic: "Operatoren",
        difficulty: 2,
        task: "Ziehe 4 von 10 ab und speichere das Ergebnis in ergebnis.",
        solution: "let ergebnis = 10 - 4;",
    },
    {
        topic: "Operatoren",
        difficulty: 3,
        task: "Multipliziere 6 und 7 und speichere das Ergebnis in produkt.",
        solution: "let produkt = 6 * 7;",
    },
    {
        topic: "Operatoren",
        difficulty: 4,
        task: "Teile 20 durch 4 und speichere das Ergebnis in quotient.",
        solution: "let quotient = 20 / 4;",
    },
    {
        topic: "Operatoren",
        difficulty: 5,
        task: "Berechne den Rest der Division von 17 durch 5 (Modulo) und speichere ihn in rest.",
        solution: "let rest = 17 % 5;",
    },
    {
        topic: "Operatoren",
        difficulty: 6,
        task: "Prüfe, ob 8 größer als 5 ist, und speichere das Ergebnis (true/false) in groesser.",
        solution: "let groesser = 8 > 5;",
    },
    {
        topic: "Operatoren",
        difficulty: 7,
        task: "Die Variablen a und b sind beide 4. Prüfe, ob sie gleich sind, und speichere das Ergebnis in gleich.",
        solution: "let a = 4;\nlet b = 4;\nlet gleich = a === b;",
    },
    {
        topic: "Operatoren",
        difficulty: 8,
        task: "Die Variable n ist 6. Prüfe, ob n eine gerade Zahl ist, und speichere das Ergebnis in istGerade.",
        solution: "let n = 6;\nlet istGerade = n % 2 === 0;",
    },
    {
        topic: "Operatoren",
        difficulty: 9,
        task: "Gegeben sind alter = 20 und hatAusweis = true. Speichere in darfRein, ob alter mindestens 18 ist UND hatAusweis true ist.",
        solution: "let alter = 20;\nlet hatAusweis = true;\nlet darfRein = alter >= 18 && hatAusweis;",
    },
    {
        topic: "Operatoren",
        difficulty: 10,
        task: "Berechne den Ausdruck ((3 + 5) * 2 - 4) / 2 und speichere das Ergebnis in ergebnis.",
        solution: "let ergebnis = ((3 + 5) * 2 - 4) / 2;",
    },

    // ---------- Bedingungen ----------
    {
        topic: "Bedingungen",
        difficulty: 1,
        task: "Die Variable alter ist 20. Gib 'volljährig' aus, wenn alter mindestens 18 ist.",
        solution: "let alter = 20;\nif (alter >= 18) {\n  console.log('volljährig');\n}",
    },
    {
        topic: "Bedingungen",
        difficulty: 2,
        task: "Die Variable zahl ist 5. Gib 'positiv' aus, wenn zahl größer als 0 ist.",
        solution: "let zahl = 5;\nif (zahl > 0) {\n  console.log('positiv');\n}",
    },
    {
        topic: "Bedingungen",
        difficulty: 3,
        task: "Die Variable x ist 12. Gib 'groß' aus, wenn x größer als 10 ist, sonst 'klein'.",
        solution: "let x = 12;\nif (x > 10) {\n  console.log('groß');\n} else {\n  console.log('klein');\n}",
    },
    {
        topic: "Bedingungen",
        difficulty: 4,
        task: "Die Variable note ist 2. Gib 'bestanden' aus, wenn note kleiner oder gleich 4 ist, sonst 'durchgefallen'.",
        solution: "let note = 2;\nif (note <= 4) {\n  console.log('bestanden');\n} else {\n  console.log('durchgefallen');\n}",
    },
    {
        topic: "Bedingungen",
        difficulty: 5,
        task: "Die Variable n ist 7. Gib 'gerade' aus, wenn n gerade ist, sonst 'ungerade'.",
        solution: "let n = 7;\nif (n % 2 === 0) {\n  console.log('gerade');\n} else {\n  console.log('ungerade');\n}",
    },
    {
        topic: "Bedingungen",
        difficulty: 6,
        task: "Die Variable farbe ist 'rot'. Gib bei 'rot' das Wort 'stop' und bei 'gruen' das Wort 'fahren' aus.",
        solution: "let farbe = 'rot';\nif (farbe === 'rot') {\n  console.log('stop');\n} else if (farbe === 'gruen') {\n  console.log('fahren');\n}",
    },
    {
        topic: "Bedingungen",
        difficulty: 7,
        task: "Die Variable zahl ist -3. Gib 'positiv' aus, wenn sie größer als 0 ist, 'null' wenn sie 0 ist, sonst 'negativ'.",
        solution: "let zahl = -3;\nif (zahl > 0) {\n  console.log('positiv');\n} else if (zahl === 0) {\n  console.log('null');\n} else {\n  console.log('negativ');\n}",
    },
    {
        topic: "Bedingungen",
        difficulty: 8,
        task: "Gegeben sind a = 7 und b = 12. Speichere die größere der beiden Zahlen in max (ohne Math.max zu benutzen).",
        solution: "let a = 7;\nlet b = 12;\nlet max;\nif (a > b) {\n  max = a;\n} else {\n  max = b;\n}",
    },
    {
        topic: "Bedingungen",
        difficulty: 9,
        task: "Die Variable punkte ist 85. Speichere in note: 'A' bei >= 90, 'B' bei >= 80, 'C' bei >= 70, sonst 'F'.",
        solution: "let punkte = 85;\nlet note;\nif (punkte >= 90) {\n  note = 'A';\n} else if (punkte >= 80) {\n  note = 'B';\n} else if (punkte >= 70) {\n  note = 'C';\n} else {\n  note = 'F';\n}",
    },
    {
        topic: "Bedingungen",
        difficulty: 10,
        task: "Die Variable jahr ist 2024. Speichere in istSchaltjahr, ob es ein Schaltjahr ist (teilbar durch 4, aber nicht durch 100 – außer es ist durch 400 teilbar).",
        solution: "let jahr = 2024;\nlet istSchaltjahr = jahr % 4 === 0 && (jahr % 100 !== 0 || jahr % 400 === 0);",
    },

    // ---------- Schleifen ----------
    {
        topic: "Schleifen",
        difficulty: 1,
        task: "Gib mit einer Schleife die Zahlen 1 bis 3 nacheinander aus.",
        solution: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    },
    {
        topic: "Schleifen",
        difficulty: 2,
        task: "Gib mit einer Schleife die Zahlen 1 bis 5 nacheinander aus.",
        solution: "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
    },
    {
        topic: "Schleifen",
        difficulty: 3,
        task: "Gib mit einer for-Schleife alle Zahlen von 1 bis 10 aus.",
        solution: "for (let i = 1; i <= 10; i++) {\n  console.log(i);\n}",
    },
    {
        topic: "Schleifen",
        difficulty: 4,
        task: "Gib mit einer Schleife alle geraden Zahlen von 2 bis 10 aus.",
        solution: "for (let i = 2; i <= 10; i += 2) {\n  console.log(i);\n}",
    },
    {
        topic: "Schleifen",
        difficulty: 5,
        task: "Berechne mit einer Schleife die Summe aller Zahlen von 1 bis 10 und speichere sie in summe.",
        solution: "let summe = 0;\nfor (let i = 1; i <= 10; i++) {\n  summe += i;\n}",
    },
    {
        topic: "Schleifen",
        difficulty: 6,
        task: "Gib mit einer Schleife die Zahlen von 10 rückwärts bis 1 aus.",
        solution: "for (let i = 10; i >= 1; i--) {\n  console.log(i);\n}",
    },
    {
        topic: "Schleifen",
        difficulty: 7,
        task: "Berechne mit einer Schleife die Fakultät von 5 (also 1*2*3*4*5) und speichere sie in fakultaet.",
        solution: "let fakultaet = 1;\nfor (let i = 1; i <= 5; i++) {\n  fakultaet *= i;\n}",
    },
    {
        topic: "Schleifen",
        difficulty: 8,
        task: "Gib mit einer Schleife die ersten 5 Vielfachen von 3 aus (3, 6, 9, 12, 15).",
        solution: "for (let i = 1; i <= 5; i++) {\n  console.log(i * 3);\n}",
    },
    {
        topic: "Schleifen",
        difficulty: 9,
        task: "Berechne mit einer Schleife 2 hoch 8 (ohne den Operator **) und speichere das Ergebnis in potenz.",
        solution: "let potenz = 1;\nfor (let i = 1; i <= 8; i++) {\n  potenz *= 2;\n}",
    },
    {
        topic: "Schleifen",
        difficulty: 10,
        task: "Gib die Zahlen von 1 bis 15 aus, aber gib für jedes Vielfache von 3 stattdessen 'Fizz' aus.",
        solution: "for (let i = 1; i <= 15; i++) {\n  if (i % 3 === 0) {\n    console.log('Fizz');\n  } else {\n    console.log(i);\n  }\n}",
    },

    // ---------- Funktionen ----------
    {
        topic: "Funktionen",
        difficulty: 1,
        task: "Schreibe eine Funktion begruessung, die den Text 'Hallo!' zurückgibt.",
        solution: "function begruessung() {\n  return 'Hallo!';\n}",
    },
    {
        topic: "Funktionen",
        difficulty: 2,
        task: "Schreibe eine Funktion gibFuenf, die die Zahl 5 zurückgibt.",
        solution: "function gibFuenf() {\n  return 5;\n}",
    },
    {
        topic: "Funktionen",
        difficulty: 3,
        task: "Schreibe eine Funktion quadrat(n), die das Quadrat von n (n * n) zurückgibt.",
        solution: "function quadrat(n) {\n  return n * n;\n}",
    },
    {
        topic: "Funktionen",
        difficulty: 4,
        task: "Schreibe eine Funktion addiere(a, b), die die Summe der beiden Zahlen zurückgibt.",
        solution: "function addiere(a, b) {\n  return a + b;\n}",
    },
    {
        topic: "Funktionen",
        difficulty: 5,
        task: "Schreibe eine Funktion istGerade(n), die true zurückgibt, wenn n gerade ist, sonst false.",
        solution: "function istGerade(n) {\n  return n % 2 === 0;\n}",
    },
    {
        topic: "Funktionen",
        difficulty: 6,
        task: "Schreibe eine Funktion max(a, b), die die größere der beiden Zahlen zurückgibt.",
        solution: "function max(a, b) {\n  if (a > b) {\n    return a;\n  }\n  return b;\n}",
    },
    {
        topic: "Funktionen",
        difficulty: 7,
        task: "Schreibe eine Funktion begruesse(name), die 'Hallo ' + name + '!' zurückgibt (z. B. 'Hallo Anna!').",
        solution: "function begruesse(name) {\n  return 'Hallo ' + name + '!';\n}",
    },
    {
        topic: "Funktionen",
        difficulty: 8,
        task: "Schreibe eine Funktion summeBis(n), die die Summe aller Zahlen von 1 bis n zurückgibt.",
        solution: "function summeBis(n) {\n  let summe = 0;\n  for (let i = 1; i <= n; i++) {\n    summe += i;\n  }\n  return summe;\n}",
    },
    {
        topic: "Funktionen",
        difficulty: 9,
        task: "Schreibe eine Funktion istPrim(n), die true zurückgibt, wenn n eine Primzahl ist, sonst false.",
        solution: "function istPrim(n) {\n  if (n < 2) {\n    return false;\n  }\n  for (let i = 2; i < n; i++) {\n    if (n % i === 0) {\n      return false;\n    }\n  }\n  return true;\n}",
    },
    {
        topic: "Funktionen",
        difficulty: 10,
        task: "Schreibe eine Funktion umkehren(text), die den Text rückwärts zurückgibt (z. B. 'abc' wird zu 'cba').",
        solution: "function umkehren(text) {\n  let ergebnis = '';\n  for (let i = text.length - 1; i >= 0; i--) {\n    ergebnis += text[i];\n  }\n  return ergebnis;\n}",
    },

    // ---------- Ausgabe ----------
    {
        topic: "Ausgabe",
        difficulty: 1,
        task: "Gib den Text 'Hallo Welt' aus.",
        solution: "console.log('Hallo Welt');",
    },
    {
        topic: "Ausgabe",
        difficulty: 2,
        task: "Gib die Zahl 42 aus.",
        solution: "console.log(42);",
    },
    {
        topic: "Ausgabe",
        difficulty: 3,
        task: "Die Variable name ist 'Anna'. Gib den Wert von name aus.",
        solution: "let name = 'Anna';\nconsole.log(name);",
    },
    {
        topic: "Ausgabe",
        difficulty: 4,
        task: "Die Variable name ist 'Anna'. Gib 'Hallo Anna' aus, indem du den Text mit der Variable verbindest.",
        solution: "let name = 'Anna';\nconsole.log('Hallo ' + name);",
    },
    {
        topic: "Ausgabe",
        difficulty: 5,
        task: "Gib das Ergebnis der Rechnung 3 + 4 aus (also 7).",
        solution: "console.log(3 + 4);",
    },
    {
        topic: "Ausgabe",
        difficulty: 6,
        task: "Gib nacheinander die drei Buchstaben 'a', 'b' und 'c' aus (jeweils in einer eigenen Zeile).",
        solution: "console.log('a');\nconsole.log('b');\nconsole.log('c');",
    },
    {
        topic: "Ausgabe",
        difficulty: 7,
        task: "Die Variablen name ('Anna') und alter (20) sind gegeben. Gib 'Name: Anna, Alter: 20' aus.",
        solution: "let name = 'Anna';\nlet alter = 20;\nconsole.log('Name: ' + name + ', Alter: ' + alter);",
    },
    {
        topic: "Ausgabe",
        difficulty: 8,
        task: "Gib mit einer Schleife dreimal eine Zeile aus: 'Zeile 1', 'Zeile 2', 'Zeile 3'.",
        solution: "for (let i = 1; i <= 3; i++) {\n  console.log('Zeile ' + i);\n}",
    },
    {
        topic: "Ausgabe",
        difficulty: 9,
        task: "Gib die Zahlen 1 bis 5 in einer einzigen Zeile aus, durch Komma getrennt (also '1,2,3,4,5').",
        solution: "let zahlen = [1, 2, 3, 4, 5];\nconsole.log(zahlen.join(','));",
    },
    {
        topic: "Ausgabe",
        difficulty: 10,
        task: "Die Variable preis ist 9.99. Gib sie formatiert als 'Preis: 9.99€' aus.",
        solution: "let preis = 9.99;\nconsole.log('Preis: ' + preis + '€');",
    },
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
export const BASE_TOPICS = [
    "Variablen",
    "Datentypen",
    "Operatoren",
    "Bedingungen",
    "Schleifen",
    "Funktionen",
    "Ausgabe",
];
