// =============================================================
//  Beispielaufgaben – Thema "Variablen" (JavaScript)
// =============================================================
// 10 Beispiele je Schwierigkeitsgrad (1-10). Das Backend zieht pro
// Aufgaben-Generierung zufällig einige davon passend zur Difficulty.
// Jeder Eintrag: { difficulty, task, solution }. Das Thema wird beim
// Zusammenführen in exampleTasks.js ergänzt.

export const variablenExamples = [
    // ---------- Schwierigkeit 1: eine Zahl-Variable ----------
    { difficulty: 1, task: "Erstelle eine Variable namens x mit dem Wert 5.", solution: "let x = 5;" },
    { difficulty: 1, task: "Erstelle eine Variable namens alter mit dem Wert 10.", solution: "let alter = 10;" },
    { difficulty: 1, task: "Erstelle eine Variable namens anzahl mit dem Wert 7.", solution: "let anzahl = 7;" },
    { difficulty: 1, task: "Erstelle eine Variable namens punkte mit dem Wert 0.", solution: "let punkte = 0;" },
    { difficulty: 1, task: "Erstelle eine Variable namens jahr mit dem Wert 2024.", solution: "let jahr = 2024;" },
    { difficulty: 1, task: "Erstelle eine Variable namens hoehe mit dem Wert 3.", solution: "let hoehe = 3;" },
    { difficulty: 1, task: "Erstelle eine Variable namens n mit dem Wert 38.", solution: "let n = 38;" },
    { difficulty: 1, task: "Erstelle eine Variable namens preis mit dem Wert 9.", solution: "let preis = 9;" },
    { difficulty: 1, task: "Erstelle eine Variable namens temperatur mit dem Wert 20.", solution: "let temperatur = 20;" },
    { difficulty: 1, task: "Erstelle eine Variable namens groesse mit dem Wert 1.", solution: "let groesse = 1;" },

    // ---------- Schwierigkeit 2: eine Text-Variable ----------
    { difficulty: 2, task: "Erstelle eine Variable namens name mit dem Text 'Tom'.", solution: "let name = 'Tom';" },
    { difficulty: 2, task: "Erstelle eine Variable namens stadt mit dem Text 'Berlin'.", solution: "let stadt = 'Berlin';" },
    { difficulty: 2, task: "Erstelle eine Variable namens gruss mit dem Text 'Hallo'.", solution: "let gruss = 'Hallo';" },
    { difficulty: 2, task: "Erstelle eine Variable namens farbe mit dem Text 'blau'.", solution: "let farbe = 'blau';" },
    { difficulty: 2, task: "Erstelle eine Variable namens tier mit dem Text 'Katze'.", solution: "let tier = 'Katze';" },
    { difficulty: 2, task: "Erstelle eine Variable namens land mit dem Text 'Deutschland'.", solution: "let land = 'Deutschland';" },
    { difficulty: 2, task: "Erstelle eine Variable namens fach mit dem Text 'Mathe'.", solution: "let fach = 'Mathe';" },
    { difficulty: 2, task: "Erstelle eine Variable namens wort mit dem Text 'Apfel'.", solution: "let wort = 'Apfel';" },
    { difficulty: 2, task: "Erstelle eine Variable namens titel mit dem Text 'Hallo Welt'.", solution: "let titel = 'Hallo Welt';" },
    { difficulty: 2, task: "Erstelle eine Variable namens buchstabe mit dem Text 'A'.", solution: "let buchstabe = 'A';" },

    // ---------- Schwierigkeit 3: zwei Variablen ----------
    { difficulty: 3, task: "Erstelle zwei Variablen: a mit dem Wert 3 und b mit dem Wert 4.", solution: "let a = 3;\nlet b = 4;" },
    { difficulty: 3, task: "Erstelle zwei Variablen: x mit dem Wert 10 und y mit dem Wert 20.", solution: "let x = 10;\nlet y = 20;" },
    { difficulty: 3, task: "Erstelle zwei Variablen: laenge mit dem Wert 5 und breite mit dem Wert 2.", solution: "let laenge = 5;\nlet breite = 2;" },
    { difficulty: 3, task: "Erstelle zwei Variablen: vorname mit 'Anna' und nachname mit 'Meier'.", solution: "let vorname = 'Anna';\nlet nachname = 'Meier';" },
    { difficulty: 3, task: "Erstelle zwei Variablen: min mit dem Wert 1 und max mit dem Wert 100.", solution: "let min = 1;\nlet max = 100;" },
    { difficulty: 3, task: "Erstelle zwei Variablen: tag mit dem Wert 15 und monat mit dem Wert 6.", solution: "let tag = 15;\nlet monat = 6;" },
    { difficulty: 3, task: "Erstelle zwei Variablen: links mit dem Wert 0 und rechts mit dem Wert 9.", solution: "let links = 0;\nlet rechts = 9;" },
    { difficulty: 3, task: "Erstelle zwei Variablen: euro mit dem Wert 5 und cent mit dem Wert 50.", solution: "let euro = 5;\nlet cent = 50;" },
    { difficulty: 3, task: "Erstelle zwei Variablen: start mit dem Wert 1 und ende mit dem Wert 10.", solution: "let start = 1;\nlet ende = 10;" },
    { difficulty: 3, task: "Erstelle zwei Variablen: rot mit dem Wert 255 und blau mit dem Wert 0.", solution: "let rot = 255;\nlet blau = 0;" },

    // ---------- Schwierigkeit 4: Ergebnis in dritte Variable ----------
    { difficulty: 4, task: "Die Variable a ist 5 und b ist 10. Speichere die Summe in einer neuen Variable c.", solution: "let a = 5;\nlet b = 10;\nlet c = a + b;" },
    { difficulty: 4, task: "Die Variable x ist 7 und y ist 3. Speichere die Summe in summe.", solution: "let x = 7;\nlet y = 3;\nlet summe = x + y;" },
    { difficulty: 4, task: "preis1 ist 4 und preis2 ist 6. Speichere die Summe in gesamt.", solution: "let preis1 = 4;\nlet preis2 = 6;\nlet gesamt = preis1 + preis2;" },
    { difficulty: 4, task: "laenge ist 5 und breite ist 3. Speichere die Fläche (laenge * breite) in flaeche.", solution: "let laenge = 5;\nlet breite = 3;\nlet flaeche = laenge * breite;" },
    { difficulty: 4, task: "a ist 20 und b ist 8. Speichere die Differenz a - b in differenz.", solution: "let a = 20;\nlet b = 8;\nlet differenz = a - b;" },
    { difficulty: 4, task: "stunden ist 8 und lohn ist 12. Speichere stunden * lohn in verdienst.", solution: "let stunden = 8;\nlet lohn = 12;\nlet verdienst = stunden * lohn;" },
    { difficulty: 4, task: "zahl1 ist 100 und zahl2 ist 50. Speichere die Summe in summe.", solution: "let zahl1 = 100;\nlet zahl2 = 50;\nlet summe = zahl1 + zahl2;" },
    { difficulty: 4, task: "breite ist 4 und hoehe ist 5. Speichere breite * hoehe in flaeche.", solution: "let breite = 4;\nlet hoehe = 5;\nlet flaeche = breite * hoehe;" },
    { difficulty: 4, task: "punkteA ist 30 und punkteB ist 45. Speichere die Summe in gesamt.", solution: "let punkteA = 30;\nlet punkteB = 45;\nlet gesamt = punkteA + punkteB;" },
    { difficulty: 4, task: "basis ist 6 und hoehe ist 4. Speichere basis * hoehe / 2 in flaeche.", solution: "let basis = 6;\nlet hoehe = 4;\nlet flaeche = basis * hoehe / 2;" },

    // ---------- Schwierigkeit 5: Werte vertauschen ----------
    { difficulty: 5, task: "Die Variablen x = 1 und y = 2. Vertausche ihre Werte, sodass danach x = 2 und y = 1 ist.", solution: "let x = 1;\nlet y = 2;\nlet temp = x;\nx = y;\ny = temp;" },
    { difficulty: 5, task: "Die Variablen a = 5 und b = 9. Vertausche ihre Werte.", solution: "let a = 5;\nlet b = 9;\nlet temp = a;\na = b;\nb = temp;" },
    { difficulty: 5, task: "Die Variablen links = 'A' und rechts = 'B'. Vertausche ihre Werte.", solution: "let links = 'A';\nlet rechts = 'B';\nlet temp = links;\nlinks = rechts;\nrechts = temp;" },
    { difficulty: 5, task: "Die Variablen erste = 10 und zweite = 20. Vertausche ihre Werte.", solution: "let erste = 10;\nlet zweite = 20;\nlet temp = erste;\nerste = zweite;\nzweite = temp;" },
    { difficulty: 5, task: "Die Variablen p = 3 und q = 7. Vertausche ihre Werte.", solution: "let p = 3;\nlet q = 7;\nlet temp = p;\np = q;\nq = temp;" },
    { difficulty: 5, task: "Die Variablen oben = 1 und unten = 0. Vertausche ihre Werte.", solution: "let oben = 1;\nlet unten = 0;\nlet temp = oben;\noben = unten;\nunten = temp;" },
    { difficulty: 5, task: "Die Variablen a = 100 und b = 200. Vertausche ihre Werte.", solution: "let a = 100;\nlet b = 200;\nlet temp = a;\na = b;\nb = temp;" },
    { difficulty: 5, task: "Die Variablen name1 = 'Tom' und name2 = 'Anna'. Vertausche ihre Werte.", solution: "let name1 = 'Tom';\nlet name2 = 'Anna';\nlet temp = name1;\nname1 = name2;\nname2 = temp;" },
    { difficulty: 5, task: "Die Variablen m = 8 und n = 4. Vertausche ihre Werte.", solution: "let m = 8;\nlet n = 4;\nlet temp = m;\nm = n;\nn = temp;" },
    { difficulty: 5, task: "Die Variablen wert1 = true und wert2 = false. Vertausche ihre Werte.", solution: "let wert1 = true;\nlet wert2 = false;\nlet temp = wert1;\nwert1 = wert2;\nwert2 = temp;" },

    // ---------- Schwierigkeit 6: Strings verbinden ----------
    { difficulty: 6, task: "Erstelle die Variablen gruss ('Hallo ') und wer ('Welt'). Verbinde beide zu einer Variable satz.", solution: "let gruss = 'Hallo ';\nlet wer = 'Welt';\nlet satz = gruss + wer;" },
    { difficulty: 6, task: "Erstelle vorname ('Anna ') und nachname ('Meier'). Verbinde beide zu name.", solution: "let vorname = 'Anna ';\nlet nachname = 'Meier';\nlet name = vorname + nachname;" },
    { difficulty: 6, task: "Erstelle a ('Guten ') und b ('Tag'). Verbinde beide zu gruss.", solution: "let a = 'Guten ';\nlet b = 'Tag';\nlet gruss = a + b;" },
    { difficulty: 6, task: "Erstelle teil1 ('Java') und teil2 ('Script'). Verbinde beide zu wort.", solution: "let teil1 = 'Java';\nlet teil2 = 'Script';\nlet wort = teil1 + teil2;" },
    { difficulty: 6, task: "Erstelle stadt ('Berlin') und land (', Deutschland'). Verbinde beide zu ort.", solution: "let stadt = 'Berlin';\nlet land = ', Deutschland';\nlet ort = stadt + land;" },
    { difficulty: 6, task: "Erstelle gruss ('Hi ') und name ('Tom'). Verbinde beide zu nachricht.", solution: "let gruss = 'Hi ';\nlet name = 'Tom';\nlet nachricht = gruss + name;" },
    { difficulty: 6, task: "Erstelle label ('Nr. ') und wert ('5'). Verbinde beide zu text.", solution: "let label = 'Nr. ';\nlet wert = '5';\nlet text = label + wert;" },
    { difficulty: 6, task: "Erstelle anfang ('Code') und ende ('olingo'). Verbinde beide zu app.", solution: "let anfang = 'Code';\nlet ende = 'olingo';\nlet app = anfang + ende;" },
    { difficulty: 6, task: "Erstelle tag ('Montag') und rest (' ist Wochenstart'). Verbinde beide zu satz.", solution: "let tag = 'Montag';\nlet rest = ' ist Wochenstart';\nlet satz = tag + rest;" },
    { difficulty: 6, task: "Erstelle gruss ('Hallo') und ausruf ('!'). Verbinde beide zu text.", solution: "let gruss = 'Hallo';\nlet ausruf = '!';\nlet text = gruss + ausruf;" },

    // ---------- Schwierigkeit 7: Konstante + Formel ----------
    { difficulty: 7, task: "Definiere eine Konstante PI mit dem Wert 3.14 und berechne den Umfang eines Kreises mit Radius 2 in umfang (Umfang = 2 * PI * Radius).", solution: "const PI = 3.14;\nlet radius = 2;\nlet umfang = 2 * PI * radius;" },
    { difficulty: 7, task: "Definiere eine Konstante PI mit 3.14 und berechne die Fläche eines Kreises mit Radius 5 in flaeche (Fläche = PI * Radius * Radius).", solution: "const PI = 3.14;\nlet radius = 5;\nlet flaeche = PI * radius * radius;" },
    { difficulty: 7, task: "Definiere eine Konstante MWST mit 0.19 und berechne den Bruttopreis von netto = 100 in brutto (brutto = netto * (1 + MWST)).", solution: "const MWST = 0.19;\nlet netto = 100;\nlet brutto = netto * (1 + MWST);" },
    { difficulty: 7, task: "Definiere eine Konstante PI mit 3.14 und berechne den Umfang bei durchmesser = 10 in umfang (Umfang = PI * Durchmesser).", solution: "const PI = 3.14;\nlet durchmesser = 10;\nlet umfang = PI * durchmesser;" },
    { difficulty: 7, task: "Definiere eine Konstante G mit 9.81 und berechne das Gewicht von masse = 10 in gewicht (gewicht = G * masse).", solution: "const G = 9.81;\nlet masse = 10;\nlet gewicht = G * masse;" },
    { difficulty: 7, task: "Definiere eine Konstante PI mit 3.14 und berechne die Fläche eines Kreises mit Radius 3 in flaeche.", solution: "const PI = 3.14;\nlet radius = 3;\nlet flaeche = PI * radius * radius;" },
    { difficulty: 7, task: "Definiere eine Konstante TAGE mit 365 und berechne die Tage in jahre = 2 in gesamtTage (gesamtTage = TAGE * jahre).", solution: "const TAGE = 365;\nlet jahre = 2;\nlet gesamtTage = TAGE * jahre;" },
    { difficulty: 7, task: "Definiere eine Konstante STUNDEN mit 24 und berechne die Stunden in tage = 7 in gesamtStunden.", solution: "const STUNDEN = 24;\nlet tage = 7;\nlet gesamtStunden = STUNDEN * tage;" },
    { difficulty: 7, task: "Definiere eine Konstante LICHT mit 300000 und berechne die Strecke in sekunden = 2 in strecke (strecke = LICHT * sekunden).", solution: "const LICHT = 300000;\nlet sekunden = 2;\nlet strecke = LICHT * sekunden;" },
    { difficulty: 7, task: "Definiere eine Konstante PI mit 3.14 und berechne den Umfang bei radius = 1 in umfang.", solution: "const PI = 3.14;\nlet radius = 1;\nlet umfang = 2 * PI * radius;" },

    // ---------- Schwierigkeit 8: Prozent-/Rabattrechnung ----------
    { difficulty: 8, task: "Ein Artikel kostet preis = 100 und hat rabatt = 20 (Prozent). Berechne den Endpreis in endpreis.", solution: "let preis = 100;\nlet rabatt = 20;\nlet endpreis = preis - (preis * rabatt / 100);" },
    { difficulty: 8, task: "Ein Artikel kostet preis = 50 und hat rabatt = 10 (Prozent). Berechne den Endpreis in endpreis.", solution: "let preis = 50;\nlet rabatt = 10;\nlet endpreis = preis - (preis * rabatt / 100);" },
    { difficulty: 8, task: "netto = 200 und mwst = 19 (Prozent). Berechne den Bruttopreis in brutto (brutto = netto + netto * mwst / 100).", solution: "let netto = 200;\nlet mwst = 19;\nlet brutto = netto + (netto * mwst / 100);" },
    { difficulty: 8, task: "Ein Artikel kostet preis = 80 und hat rabatt = 25 (Prozent). Berechne den Endpreis in endpreis.", solution: "let preis = 80;\nlet rabatt = 25;\nlet endpreis = preis - (preis * rabatt / 100);" },
    { difficulty: 8, task: "gehalt = 3000 und steuer = 30 (Prozent). Berechne das Nettogehalt in netto.", solution: "let gehalt = 3000;\nlet steuer = 30;\nlet netto = gehalt - (gehalt * steuer / 100);" },
    { difficulty: 8, task: "preis = 60 und aufschlag = 15 (Prozent). Berechne den neuen Preis in neuerPreis (preis + Aufschlag).", solution: "let preis = 60;\nlet aufschlag = 15;\nlet neuerPreis = preis + (preis * aufschlag / 100);" },
    { difficulty: 8, task: "Ein Artikel kostet preis = 120 und hat rabatt = 50 (Prozent). Berechne den Endpreis in endpreis.", solution: "let preis = 120;\nlet rabatt = 50;\nlet endpreis = preis - (preis * rabatt / 100);" },
    { difficulty: 8, task: "summe = 250 und trinkgeld = 10 (Prozent). Berechne den Gesamtbetrag in gesamt.", solution: "let summe = 250;\nlet trinkgeld = 10;\nlet gesamt = summe + (summe * trinkgeld / 100);" },
    { difficulty: 8, task: "Ein Artikel kostet preis = 40 und hat rabatt = 5 (Prozent). Berechne den Endpreis in endpreis.", solution: "let preis = 40;\nlet rabatt = 5;\nlet endpreis = preis - (preis * rabatt / 100);" },
    { difficulty: 8, task: "wert = 500 und zins = 3 (Prozent). Berechne den Wert nach Verzinsung in nachZins.", solution: "let wert = 500;\nlet zins = 3;\nlet nachZins = wert + (wert * zins / 100);" },

    // ---------- Schwierigkeit 9: mehrstufige Berechnung ----------
    { difficulty: 9, task: "Ein Konto hat kontostand = 1000. Es kommen einzahlung = 250 dazu und auszahlung = 100 gehen ab. Berechne den neuen Stand in neuerStand.", solution: "let kontostand = 1000;\nlet einzahlung = 250;\nlet auszahlung = 100;\nlet neuerStand = kontostand + einzahlung - auszahlung;" },
    { difficulty: 9, task: "Ein Konto hat kontostand = 500. Es kommen ein = 300 dazu und aus = 150 gehen ab. Berechne den neuen Stand in neuerStand.", solution: "let kontostand = 500;\nlet ein = 300;\nlet aus = 150;\nlet neuerStand = kontostand + ein - aus;" },
    { difficulty: 9, task: "Ein Lager hat lager = 100. Es werden geliefert = 50 geliefert und verkauft = 30 verkauft. Berechne den Bestand in bestand.", solution: "let lager = 100;\nlet geliefert = 50;\nlet verkauft = 30;\nlet bestand = lager + geliefert - verkauft;" },
    { difficulty: 9, task: "Ein Punktestand ist punkte = 0. gewonnen = 40 kommen dazu, verloren = 15 gehen ab. Berechne die Punkte in ergebnis.", solution: "let punkte = 0;\nlet gewonnen = 40;\nlet verloren = 15;\nlet ergebnis = punkte + gewonnen - verloren;" },
    { difficulty: 9, task: "Eine Kasse hat kasse = 200. einnahmen = 120 kommen dazu, ausgaben = 80 gehen ab. Berechne den Stand in stand.", solution: "let kasse = 200;\nlet einnahmen = 120;\nlet ausgaben = 80;\nlet stand = kasse + einnahmen - ausgaben;" },
    { difficulty: 9, task: "Ein Tank hat tank = 40. getankt = 20 kommen dazu, verbraucht = 35 gehen ab. Berechne den Stand in rest.", solution: "let tank = 40;\nlet getankt = 20;\nlet verbraucht = 35;\nlet rest = tank + getankt - verbraucht;" },
    { difficulty: 9, task: "Ein Konto hat konto = 2000. gehalt = 1500 kommt dazu, miete = 800 geht ab. Berechne den Stand in neuerStand.", solution: "let konto = 2000;\nlet gehalt = 1500;\nlet miete = 800;\nlet neuerStand = konto + gehalt - miete;" },
    { difficulty: 9, task: "Ein Vorrat ist vorrat = 60. gekauft = 25 kommen dazu, verbraucht = 40 gehen ab. Berechne den Vorrat in ergebnis.", solution: "let vorrat = 60;\nlet gekauft = 25;\nlet verbraucht = 40;\nlet ergebnis = vorrat + gekauft - verbraucht;" },
    { difficulty: 9, task: "Ein Score ist score = 100. bonus = 50 kommt dazu, strafe = 30 geht ab. Berechne den Score in ergebnis.", solution: "let score = 100;\nlet bonus = 50;\nlet strafe = 30;\nlet ergebnis = score + bonus - strafe;" },
    { difficulty: 9, task: "Ein Guthaben ist guthaben = 75. aufladung = 25 kommt dazu, abbuchung = 60 geht ab. Berechne das Guthaben in ergebnis.", solution: "let guthaben = 75;\nlet aufladung = 25;\nlet abbuchung = 60;\nlet ergebnis = guthaben + aufladung - abbuchung;" },

    // ---------- Schwierigkeit 10: Umrechnungsformeln ----------
    { difficulty: 10, task: "Die Temperatur celsius = 25 soll in Fahrenheit umgerechnet werden (F = C * 9/5 + 32). Speichere das Ergebnis in fahrenheit.", solution: "let celsius = 25;\nlet fahrenheit = celsius * 9 / 5 + 32;" },
    { difficulty: 10, task: "Die Temperatur fahrenheit = 98 soll in Celsius umgerechnet werden (C = (F - 32) * 5/9). Speichere das Ergebnis in celsius.", solution: "let fahrenheit = 98;\nlet celsius = (fahrenheit - 32) * 5 / 9;" },
    { difficulty: 10, task: "Die Strecke km = 5 soll in Meilen umgerechnet werden (Meilen = km / 1.609). Speichere das Ergebnis in meilen.", solution: "let km = 5;\nlet meilen = km / 1.609;" },
    { difficulty: 10, task: "euro = 100 soll mit kurs = 1.1 in Dollar umgerechnet werden (dollar = euro * kurs). Speichere das Ergebnis in dollar.", solution: "let euro = 100;\nlet kurs = 1.1;\nlet dollar = euro * kurs;" },
    { difficulty: 10, task: "minuten = 150 sollen in Stunden umgerechnet werden (stunden = minuten / 60). Speichere das Ergebnis in stunden.", solution: "let minuten = 150;\nlet stunden = minuten / 60;" },
    { difficulty: 10, task: "kg = 10 soll in Pfund umgerechnet werden (pfund = kg * 2.205). Speichere das Ergebnis in pfund.", solution: "let kg = 10;\nlet pfund = kg * 2.205;" },
    { difficulty: 10, task: "Die Temperatur celsius = 0 soll in Kelvin umgerechnet werden (K = C + 273.15). Speichere das Ergebnis in kelvin.", solution: "let celsius = 0;\nlet kelvin = celsius + 273.15;" },
    { difficulty: 10, task: "sekunden = 3661 sollen in Stunden umgerechnet werden (stunden = sekunden / 3600). Speichere das Ergebnis in stunden.", solution: "let sekunden = 3661;\nlet stunden = sekunden / 3600;" },
    { difficulty: 10, task: "meter = 2000 sollen in Kilometer umgerechnet werden (km = meter / 1000). Speichere das Ergebnis in km.", solution: "let meter = 2000;\nlet km = meter / 1000;" },
    { difficulty: 10, task: "grad = 180 sollen in Radiant umgerechnet werden (radiant = grad * 3.14 / 180). Speichere das Ergebnis in radiant.", solution: "let grad = 180;\nlet radiant = grad * 3.14 / 180;" },
];
