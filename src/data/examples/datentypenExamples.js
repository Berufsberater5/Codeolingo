// =============================================================
//  Beispielaufgaben – Thema "Datentypen" (JavaScript)
// =============================================================
// 10 Beispiele je Schwierigkeitsgrad (1-10). Struktur wie bei den
// übrigen Themen; das Thema wird in exampleTasks.js ergänzt.

export const datentypenExamples = [
    // ---------- Schwierigkeit 1: Zahl-Variable ----------
    { difficulty: 1, task: "Erstelle eine Zahl-Variable alter mit dem Wert 18.", solution: "let alter = 18;" },
    { difficulty: 1, task: "Erstelle eine Zahl-Variable menge mit dem Wert 3.", solution: "let menge = 3;" },
    { difficulty: 1, task: "Erstelle eine Zahl-Variable jahr mit dem Wert 2000.", solution: "let jahr = 2000;" },
    { difficulty: 1, task: "Erstelle eine Zahl-Variable punkte mit dem Wert 99.", solution: "let punkte = 99;" },
    { difficulty: 1, task: "Erstelle eine Zahl-Variable anzahl mit dem Wert 12.", solution: "let anzahl = 12;" },
    { difficulty: 1, task: "Erstelle eine Zahl-Variable gewicht mit dem Wert 75.", solution: "let gewicht = 75;" },
    { difficulty: 1, task: "Erstelle eine Zahl-Variable seiten mit dem Wert 250.", solution: "let seiten = 250;" },
    { difficulty: 1, task: "Erstelle eine Zahl-Variable stufe mit dem Wert 1.", solution: "let stufe = 1;" },
    { difficulty: 1, task: "Erstelle eine Zahl-Variable minuten mit dem Wert 45.", solution: "let minuten = 45;" },
    { difficulty: 1, task: "Erstelle eine Zahl-Variable grad mit dem Wert 30.", solution: "let grad = 30;" },

    // ---------- Schwierigkeit 2: String-Variable ----------
    { difficulty: 2, task: "Erstelle eine Text-Variable (String) gruss mit dem Inhalt 'Hi'.", solution: "let gruss = 'Hi';" },
    { difficulty: 2, task: "Erstelle eine Text-Variable stadt mit dem Inhalt 'Wien'.", solution: "let stadt = 'Wien';" },
    { difficulty: 2, task: "Erstelle eine Text-Variable name mit dem Inhalt 'Lisa'.", solution: "let name = 'Lisa';" },
    { difficulty: 2, task: "Erstelle eine Text-Variable frucht mit dem Inhalt 'Banane'.", solution: "let frucht = 'Banane';" },
    { difficulty: 2, task: "Erstelle eine Text-Variable sprache mit dem Inhalt 'Deutsch'.", solution: "let sprache = 'Deutsch';" },
    { difficulty: 2, task: "Erstelle eine Text-Variable tag mit dem Inhalt 'Freitag'.", solution: "let tag = 'Freitag';" },
    { difficulty: 2, task: "Erstelle eine Text-Variable code mit dem Inhalt 'ABC123'.", solution: "let code = 'ABC123';" },
    { difficulty: 2, task: "Erstelle eine Text-Variable stimmung mit dem Inhalt 'gut'.", solution: "let stimmung = 'gut';" },
    { difficulty: 2, task: "Erstelle eine Text-Variable email mit dem Inhalt 'test@mail.de'.", solution: "let email = 'test@mail.de';" },
    { difficulty: 2, task: "Erstelle eine Text-Variable symbol mit dem Inhalt '€'.", solution: "let symbol = '€';" },

    // ---------- Schwierigkeit 3: Boolean-Variable ----------
    { difficulty: 3, task: "Erstelle einen Wahrheitswert (Boolean) istOffen mit dem Wert true.", solution: "let istOffen = true;" },
    { difficulty: 3, task: "Erstelle einen Boolean istFertig mit dem Wert false.", solution: "let istFertig = false;" },
    { difficulty: 3, task: "Erstelle einen Boolean hatBezahlt mit dem Wert true.", solution: "let hatBezahlt = true;" },
    { difficulty: 3, task: "Erstelle einen Boolean istAktiv mit dem Wert false.", solution: "let istAktiv = false;" },
    { difficulty: 3, task: "Erstelle einen Boolean istSichtbar mit dem Wert true.", solution: "let istSichtbar = true;" },
    { difficulty: 3, task: "Erstelle einen Boolean istLeer mit dem Wert false.", solution: "let istLeer = false;" },
    { difficulty: 3, task: "Erstelle einen Boolean darfFahren mit dem Wert true.", solution: "let darfFahren = true;" },
    { difficulty: 3, task: "Erstelle einen Boolean istGesperrt mit dem Wert false.", solution: "let istGesperrt = false;" },
    { difficulty: 3, task: "Erstelle einen Boolean hatGewonnen mit dem Wert true.", solution: "let hatGewonnen = true;" },
    { difficulty: 3, task: "Erstelle einen Boolean istPause mit dem Wert false.", solution: "let istPause = false;" },

    // ---------- Schwierigkeit 4: Text zu Zahl ----------
    { difficulty: 4, task: "Wandle den Text '42' in eine Zahl um und speichere sie in zahl.", solution: "let zahl = Number('42');" },
    { difficulty: 4, task: "Wandle den Text '7' in eine Zahl um und speichere sie in n.", solution: "let n = Number('7');" },
    { difficulty: 4, task: "Wandle den Text '100' in eine Zahl um und speichere sie in wert.", solution: "let wert = Number('100');" },
    { difficulty: 4, task: "Wandle den Text '3' in eine Zahl um und speichere sie in menge.", solution: "let menge = Number('3');" },
    { difficulty: 4, task: "Wandle den Text '2024' in eine Zahl um und speichere sie in jahr.", solution: "let jahr = Number('2024');" },
    { difficulty: 4, task: "Wandle den Text '55' in eine Zahl um und speichere sie in punkte.", solution: "let punkte = Number('55');" },
    { difficulty: 4, task: "Wandle den Text '9' in eine Zahl um und speichere sie in ziffer.", solution: "let ziffer = Number('9');" },
    { difficulty: 4, task: "Wandle den Text '18' in eine Zahl um und speichere sie in alter.", solution: "let alter = Number('18');" },
    { difficulty: 4, task: "Wandle den Text '500' in eine Zahl um und speichere sie in preis.", solution: "let preis = Number('500');" },
    { difficulty: 4, task: "Wandle den Text '1' in eine Zahl um und speichere sie in stufe.", solution: "let stufe = Number('1');" },

    // ---------- Schwierigkeit 5: Zahl zu Text ----------
    { difficulty: 5, task: "Wandle die Zahl 7 in einen Text um und speichere ihn in text.", solution: "let text = String(7);" },
    { difficulty: 5, task: "Wandle die Zahl 42 in einen Text um und speichere ihn in text.", solution: "let text = String(42);" },
    { difficulty: 5, task: "Wandle die Zahl 0 in einen Text um und speichere ihn in ziffer.", solution: "let ziffer = String(0);" },
    { difficulty: 5, task: "Wandle die Zahl 2024 in einen Text um und speichere ihn in jahrText.", solution: "let jahrText = String(2024);" },
    { difficulty: 5, task: "Wandle die Zahl 99 in einen Text um und speichere ihn in text.", solution: "let text = String(99);" },
    { difficulty: 5, task: "Wandle die Zahl 3.14 in einen Text um und speichere ihn in piText.", solution: "let piText = String(3.14);" },
    { difficulty: 5, task: "Wandle die Zahl 1000 in einen Text um und speichere ihn in text.", solution: "let text = String(1000);" },
    { difficulty: 5, task: "Wandle die Zahl 5 in einen Text um und speichere ihn in note.", solution: "let note = String(5);" },
    { difficulty: 5, task: "Wandle die Zahl 250 in einen Text um und speichere ihn in text.", solution: "let text = String(250);" },
    { difficulty: 5, task: "Wandle die Zahl 8 in einen Text um und speichere ihn in text.", solution: "let text = String(8);" },

    // ---------- Schwierigkeit 6: typeof ----------
    { difficulty: 6, task: "Finde mit typeof heraus, welchen Datentyp der Wert 'hallo' hat, und speichere das Ergebnis in typ.", solution: "let typ = typeof 'hallo';" },
    { difficulty: 6, task: "Finde mit typeof den Datentyp des Werts 42 heraus und speichere ihn in typ.", solution: "let typ = typeof 42;" },
    { difficulty: 6, task: "Finde mit typeof den Datentyp des Werts true heraus und speichere ihn in typ.", solution: "let typ = typeof true;" },
    { difficulty: 6, task: "Finde mit typeof den Datentyp des Werts 3.14 heraus und speichere ihn in typ.", solution: "let typ = typeof 3.14;" },
    { difficulty: 6, task: "Die Variable x ist 5. Finde mit typeof ihren Datentyp heraus und speichere ihn in typ.", solution: "let x = 5;\nlet typ = typeof x;" },
    { difficulty: 6, task: "Die Variable name ist 'Tom'. Finde mit typeof ihren Datentyp heraus und speichere ihn in typ.", solution: "let name = 'Tom';\nlet typ = typeof name;" },
    { difficulty: 6, task: "Die Variable aktiv ist false. Finde mit typeof ihren Datentyp heraus und speichere ihn in typ.", solution: "let aktiv = false;\nlet typ = typeof aktiv;" },
    { difficulty: 6, task: "Finde mit typeof den Datentyp des Werts '123' heraus und speichere ihn in typ.", solution: "let typ = typeof '123';" },
    { difficulty: 6, task: "Die Variable summe ist 3 + 4. Finde mit typeof ihren Datentyp heraus und speichere ihn in typ.", solution: "let summe = 3 + 4;\nlet typ = typeof summe;" },
    { difficulty: 6, task: "Finde mit typeof den Datentyp des Werts 0 heraus und speichere ihn in typ.", solution: "let typ = typeof 0;" },

    // ---------- Schwierigkeit 7: umwandeln + runden ----------
    { difficulty: 7, task: "Wandle den Text '3.7' in eine Kommazahl um, runde sie zur nächsten ganzen Zahl und speichere das Ergebnis in gerundet.", solution: "let gerundet = Math.round(Number('3.7'));" },
    { difficulty: 7, task: "Wandle den Text '5.2' in eine Kommazahl um, runde sie und speichere das Ergebnis in gerundet.", solution: "let gerundet = Math.round(Number('5.2'));" },
    { difficulty: 7, task: "Wandle den Text '9.8' in eine Zahl um, runde ab (Math.floor) und speichere das Ergebnis in abgerundet.", solution: "let abgerundet = Math.floor(Number('9.8'));" },
    { difficulty: 7, task: "Wandle den Text '4.1' in eine Zahl um, runde auf (Math.ceil) und speichere das Ergebnis in aufgerundet.", solution: "let aufgerundet = Math.ceil(Number('4.1'));" },
    { difficulty: 7, task: "Wandle den Text '2.5' in eine Zahl um, runde sie und speichere das Ergebnis in gerundet.", solution: "let gerundet = Math.round(Number('2.5'));" },
    { difficulty: 7, task: "Wandle den Text '10.49' in eine Zahl um, runde sie und speichere das Ergebnis in gerundet.", solution: "let gerundet = Math.round(Number('10.49'));" },
    { difficulty: 7, task: "Wandle den Text '7.99' in eine Zahl um, runde ab und speichere das Ergebnis in ganz.", solution: "let ganz = Math.floor(Number('7.99'));" },
    { difficulty: 7, task: "Wandle den Text '1.01' in eine Zahl um, runde auf und speichere das Ergebnis in aufgerundet.", solution: "let aufgerundet = Math.ceil(Number('1.01'));" },
    { difficulty: 7, task: "Wandle den Text '6.5' in eine Zahl um, runde sie und speichere das Ergebnis in gerundet.", solution: "let gerundet = Math.round(Number('6.5'));" },
    { difficulty: 7, task: "Wandle den Text '0.6' in eine Zahl um, runde sie und speichere das Ergebnis in gerundet.", solution: "let gerundet = Math.round(Number('0.6'));" },

    // ---------- Schwierigkeit 8: String + Zahl korrekt addieren ----------
    { difficulty: 8, task: "Gegeben ist wert = '10' (ein Text). Addiere die Zahl 5 so, dass das Ergebnis 15 (nicht '105') ist, und speichere es in summe.", solution: "let wert = '10';\nlet summe = Number(wert) + 5;" },
    { difficulty: 8, task: "Gegeben ist wert = '20' (ein Text). Addiere die Zahl 3 so, dass das Ergebnis 23 ist, und speichere es in summe.", solution: "let wert = '20';\nlet summe = Number(wert) + 3;" },
    { difficulty: 8, task: "Gegeben ist a = '7' und b = '8' (beides Text). Berechne ihre echte Summe (15) und speichere sie in summe.", solution: "let a = '7';\nlet b = '8';\nlet summe = Number(a) + Number(b);" },
    { difficulty: 8, task: "Gegeben ist preis = '100' (ein Text). Ziehe die Zahl 10 ab, sodass 90 herauskommt, und speichere es in rest.", solution: "let preis = '100';\nlet rest = Number(preis) - 10;" },
    { difficulty: 8, task: "Gegeben ist wert = '4' (ein Text). Multipliziere ihn mit 3 (Ergebnis 12) und speichere es in produkt.", solution: "let wert = '4';\nlet produkt = Number(wert) * 3;" },
    { difficulty: 8, task: "Gegeben ist x = '50' (ein Text). Addiere die Zahl 50 so, dass 100 herauskommt, und speichere es in summe.", solution: "let x = '50';\nlet summe = Number(x) + 50;" },
    { difficulty: 8, task: "Gegeben ist eingabe = '18' (ein Text). Addiere 2, sodass 20 herauskommt, und speichere es in ergebnis.", solution: "let eingabe = '18';\nlet ergebnis = Number(eingabe) + 2;" },
    { difficulty: 8, task: "Gegeben ist a = '12' und b = 8 (Text und Zahl). Berechne die echte Summe (20) und speichere sie in summe.", solution: "let a = '12';\nlet b = 8;\nlet summe = Number(a) + b;" },
    { difficulty: 8, task: "Gegeben ist wert = '9' (ein Text). Addiere 1, sodass 10 herauskommt, und speichere es in summe.", solution: "let wert = '9';\nlet summe = Number(wert) + 1;" },
    { difficulty: 8, task: "Gegeben ist punkte = '30' (ein Text). Addiere 45, sodass 75 herauskommt, und speichere es in gesamt.", solution: "let punkte = '30';\nlet gesamt = Number(punkte) + 45;" },

    // ---------- Schwierigkeit 9: Falsy prüfen ----------
    { difficulty: 9, task: "Die Variable x ist 0. Speichere in istFalsy, ob x als Wahrheitswert 'falsy' (also false) gilt.", solution: "let x = 0;\nlet istFalsy = !x;" },
    { difficulty: 9, task: "Die Variable text ist ''. Speichere in istFalsy, ob text falsy ist.", solution: "let text = '';\nlet istFalsy = !text;" },
    { difficulty: 9, task: "Die Variable wert ist 5. Speichere in istTruthy, ob wert truthy ist (also zu true wird).", solution: "let wert = 5;\nlet istTruthy = Boolean(wert);" },
    { difficulty: 9, task: "Die Variable name ist 'Tom'. Speichere in istTruthy, ob name truthy ist.", solution: "let name = 'Tom';\nlet istTruthy = Boolean(name);" },
    { difficulty: 9, task: "Die Variable n ist null. Speichere in istFalsy, ob n falsy ist.", solution: "let n = null;\nlet istFalsy = !n;" },
    { difficulty: 9, task: "Die Variable zahl ist 100. Speichere in istFalsy, ob zahl falsy ist (Ergebnis false).", solution: "let zahl = 100;\nlet istFalsy = !zahl;" },
    { difficulty: 9, task: "Die Variable leer ist undefined. Speichere in istFalsy, ob leer falsy ist.", solution: "let leer = undefined;\nlet istFalsy = !leer;" },
    { difficulty: 9, task: "Die Variable aktiv ist false. Speichere in istFalsy, ob aktiv falsy ist.", solution: "let aktiv = false;\nlet istFalsy = !aktiv;" },
    { difficulty: 9, task: "Die Variable wert ist 0. Speichere in istTruthy, ob wert truthy ist (Ergebnis false).", solution: "let wert = 0;\nlet istTruthy = Boolean(wert);" },
    { difficulty: 9, task: "Die Variable text ist 'a'. Speichere in istFalsy, ob text falsy ist (Ergebnis false).", solution: "let text = 'a';\nlet istFalsy = !text;" },

    // ---------- Schwierigkeit 10: gezielte Typumwandlung ----------
    { difficulty: 10, task: "Gegeben ist eingabe = 'true' (ein Text). Wandle ihn so um, dass nur der Text 'true' zu true wird, und speichere ihn in wert.", solution: "let eingabe = 'true';\nlet wert = eingabe === 'true';" },
    { difficulty: 10, task: "Gegeben ist eingabe = 'ja' (ein Text). Speichere in wert true, wenn eingabe genau 'ja' ist, sonst false.", solution: "let eingabe = 'ja';\nlet wert = eingabe === 'ja';" },
    { difficulty: 10, task: "Gegeben ist antwort = 'nein'. Speichere in istJa, ob antwort genau 'ja' ist.", solution: "let antwort = 'nein';\nlet istJa = antwort === 'ja';" },
    { difficulty: 10, task: "Gegeben ist wert = '1'. Speichere in istEins true, wenn die Zahl daraus genau 1 ist.", solution: "let wert = '1';\nlet istEins = Number(wert) === 1;" },
    { difficulty: 10, task: "Gegeben ist eingabe = 'on'. Speichere in aktiv, ob eingabe genau 'on' ist.", solution: "let eingabe = 'on';\nlet aktiv = eingabe === 'on';" },
    { difficulty: 10, task: "Gegeben ist text = '0'. Speichere in istNull true, wenn die Zahl daraus genau 0 ist.", solution: "let text = '0';\nlet istNull = Number(text) === 0;" },
    { difficulty: 10, task: "Gegeben ist eingabe = 'false'. Wandle sie so um, dass nur der Text 'true' zu true wird, und speichere sie in wert.", solution: "let eingabe = 'false';\nlet wert = eingabe === 'true';" },
    { difficulty: 10, task: "Gegeben ist status = 'aktiv'. Speichere in istAktiv, ob status genau 'aktiv' ist.", solution: "let status = 'aktiv';\nlet istAktiv = status === 'aktiv';" },
    { difficulty: 10, task: "Gegeben ist wert = '42'. Speichere in stimmt true, wenn die Zahl daraus genau 42 ist.", solution: "let wert = '42';\nlet stimmt = Number(wert) === 42;" },
    { difficulty: 10, task: "Gegeben ist eingabe = 'y'. Speichere in jaGewaehlt, ob eingabe genau 'y' ist.", solution: "let eingabe = 'y';\nlet jaGewaehlt = eingabe === 'y';" },
];
