// =============================================================
//  Beispielaufgaben – Thema "Operatoren" (JavaScript)
// =============================================================
// 10 Beispiele je Schwierigkeitsgrad (1-10).

export const operatorenExamples = [
    // ---------- Schwierigkeit 1: Addition ----------
    { difficulty: 1, task: "Addiere 2 und 3 und speichere das Ergebnis in summe.", solution: "let summe = 2 + 3;" },
    { difficulty: 1, task: "Addiere 5 und 5 und speichere das Ergebnis in summe.", solution: "let summe = 5 + 5;" },
    { difficulty: 1, task: "Addiere 10 und 7 und speichere das Ergebnis in summe.", solution: "let summe = 10 + 7;" },
    { difficulty: 1, task: "Addiere 1 und 1 und speichere das Ergebnis in summe.", solution: "let summe = 1 + 1;" },
    { difficulty: 1, task: "Addiere 8 und 4 und speichere das Ergebnis in summe.", solution: "let summe = 8 + 4;" },
    { difficulty: 1, task: "Addiere 20 und 30 und speichere das Ergebnis in summe.", solution: "let summe = 20 + 30;" },
    { difficulty: 1, task: "Addiere 0 und 9 und speichere das Ergebnis in summe.", solution: "let summe = 0 + 9;" },
    { difficulty: 1, task: "Addiere 6 und 6 und speichere das Ergebnis in summe.", solution: "let summe = 6 + 6;" },
    { difficulty: 1, task: "Addiere 15 und 5 und speichere das Ergebnis in summe.", solution: "let summe = 15 + 5;" },
    { difficulty: 1, task: "Addiere 3 und 12 und speichere das Ergebnis in summe.", solution: "let summe = 3 + 12;" },

    // ---------- Schwierigkeit 2: Subtraktion ----------
    { difficulty: 2, task: "Ziehe 4 von 10 ab und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 10 - 4;" },
    { difficulty: 2, task: "Ziehe 3 von 8 ab und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 8 - 3;" },
    { difficulty: 2, task: "Ziehe 10 von 25 ab und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 25 - 10;" },
    { difficulty: 2, task: "Ziehe 1 von 100 ab und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 100 - 1;" },
    { difficulty: 2, task: "Ziehe 7 von 7 ab und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 7 - 7;" },
    { difficulty: 2, task: "Ziehe 5 von 20 ab und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 20 - 5;" },
    { difficulty: 2, task: "Ziehe 2 von 9 ab und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 9 - 2;" },
    { difficulty: 2, task: "Ziehe 15 von 50 ab und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 50 - 15;" },
    { difficulty: 2, task: "Ziehe 6 von 18 ab und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 18 - 6;" },
    { difficulty: 2, task: "Ziehe 40 von 60 ab und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 60 - 40;" },

    // ---------- Schwierigkeit 3: Multiplikation ----------
    { difficulty: 3, task: "Multipliziere 6 und 7 und speichere das Ergebnis in produkt.", solution: "let produkt = 6 * 7;" },
    { difficulty: 3, task: "Multipliziere 4 und 5 und speichere das Ergebnis in produkt.", solution: "let produkt = 4 * 5;" },
    { difficulty: 3, task: "Multipliziere 3 und 9 und speichere das Ergebnis in produkt.", solution: "let produkt = 3 * 9;" },
    { difficulty: 3, task: "Multipliziere 8 und 8 und speichere das Ergebnis in produkt.", solution: "let produkt = 8 * 8;" },
    { difficulty: 3, task: "Multipliziere 10 und 10 und speichere das Ergebnis in produkt.", solution: "let produkt = 10 * 10;" },
    { difficulty: 3, task: "Multipliziere 2 und 12 und speichere das Ergebnis in produkt.", solution: "let produkt = 2 * 12;" },
    { difficulty: 3, task: "Multipliziere 7 und 3 und speichere das Ergebnis in produkt.", solution: "let produkt = 7 * 3;" },
    { difficulty: 3, task: "Multipliziere 5 und 11 und speichere das Ergebnis in produkt.", solution: "let produkt = 5 * 11;" },
    { difficulty: 3, task: "Multipliziere 9 und 6 und speichere das Ergebnis in produkt.", solution: "let produkt = 9 * 6;" },
    { difficulty: 3, task: "Multipliziere 12 und 12 und speichere das Ergebnis in produkt.", solution: "let produkt = 12 * 12;" },

    // ---------- Schwierigkeit 4: Division ----------
    { difficulty: 4, task: "Teile 20 durch 4 und speichere das Ergebnis in quotient.", solution: "let quotient = 20 / 4;" },
    { difficulty: 4, task: "Teile 30 durch 5 und speichere das Ergebnis in quotient.", solution: "let quotient = 30 / 5;" },
    { difficulty: 4, task: "Teile 100 durch 10 und speichere das Ergebnis in quotient.", solution: "let quotient = 100 / 10;" },
    { difficulty: 4, task: "Teile 18 durch 3 und speichere das Ergebnis in quotient.", solution: "let quotient = 18 / 3;" },
    { difficulty: 4, task: "Teile 49 durch 7 und speichere das Ergebnis in quotient.", solution: "let quotient = 49 / 7;" },
    { difficulty: 4, task: "Teile 64 durch 8 und speichere das Ergebnis in quotient.", solution: "let quotient = 64 / 8;" },
    { difficulty: 4, task: "Teile 81 durch 9 und speichere das Ergebnis in quotient.", solution: "let quotient = 81 / 9;" },
    { difficulty: 4, task: "Teile 50 durch 2 und speichere das Ergebnis in quotient.", solution: "let quotient = 50 / 2;" },
    { difficulty: 4, task: "Teile 144 durch 12 und speichere das Ergebnis in quotient.", solution: "let quotient = 144 / 12;" },
    { difficulty: 4, task: "Teile 36 durch 6 und speichere das Ergebnis in quotient.", solution: "let quotient = 36 / 6;" },

    // ---------- Schwierigkeit 5: Modulo ----------
    { difficulty: 5, task: "Berechne den Rest der Division von 17 durch 5 (Modulo) und speichere ihn in rest.", solution: "let rest = 17 % 5;" },
    { difficulty: 5, task: "Berechne den Rest der Division von 10 durch 3 und speichere ihn in rest.", solution: "let rest = 10 % 3;" },
    { difficulty: 5, task: "Berechne den Rest der Division von 20 durch 6 und speichere ihn in rest.", solution: "let rest = 20 % 6;" },
    { difficulty: 5, task: "Berechne den Rest der Division von 9 durch 2 und speichere ihn in rest.", solution: "let rest = 9 % 2;" },
    { difficulty: 5, task: "Berechne den Rest der Division von 100 durch 7 und speichere ihn in rest.", solution: "let rest = 100 % 7;" },
    { difficulty: 5, task: "Berechne den Rest der Division von 15 durch 4 und speichere ihn in rest.", solution: "let rest = 15 % 4;" },
    { difficulty: 5, task: "Berechne den Rest der Division von 8 durch 8 und speichere ihn in rest.", solution: "let rest = 8 % 8;" },
    { difficulty: 5, task: "Berechne den Rest der Division von 23 durch 10 und speichere ihn in rest.", solution: "let rest = 23 % 10;" },
    { difficulty: 5, task: "Berechne den Rest der Division von 33 durch 5 und speichere ihn in rest.", solution: "let rest = 33 % 5;" },
    { difficulty: 5, task: "Berechne den Rest der Division von 14 durch 3 und speichere ihn in rest.", solution: "let rest = 14 % 3;" },

    // ---------- Schwierigkeit 6: Vergleich größer/kleiner ----------
    { difficulty: 6, task: "Prüfe, ob 8 größer als 5 ist, und speichere das Ergebnis (true/false) in groesser.", solution: "let groesser = 8 > 5;" },
    { difficulty: 6, task: "Prüfe, ob 3 kleiner als 10 ist, und speichere das Ergebnis in kleiner.", solution: "let kleiner = 3 < 10;" },
    { difficulty: 6, task: "Prüfe, ob 7 größer oder gleich 7 ist, und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 7 >= 7;" },
    { difficulty: 6, task: "Prüfe, ob 4 kleiner oder gleich 2 ist, und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 4 <= 2;" },
    { difficulty: 6, task: "Prüfe, ob 100 größer als 99 ist, und speichere das Ergebnis in groesser.", solution: "let groesser = 100 > 99;" },
    { difficulty: 6, task: "Prüfe, ob 0 kleiner als 1 ist, und speichere das Ergebnis in kleiner.", solution: "let kleiner = 0 < 1;" },
    { difficulty: 6, task: "Prüfe, ob 5 größer als 5 ist, und speichere das Ergebnis in groesser.", solution: "let groesser = 5 > 5;" },
    { difficulty: 6, task: "Prüfe, ob 12 größer oder gleich 10 ist, und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 12 >= 10;" },
    { difficulty: 6, task: "Prüfe, ob 6 kleiner als 6 ist, und speichere das Ergebnis in kleiner.", solution: "let kleiner = 6 < 6;" },
    { difficulty: 6, task: "Prüfe, ob 20 kleiner oder gleich 20 ist, und speichere das Ergebnis in ergebnis.", solution: "let ergebnis = 20 <= 20;" },

    // ---------- Schwierigkeit 7: Gleichheit ----------
    { difficulty: 7, task: "Die Variablen a und b sind beide 4. Prüfe, ob sie gleich sind, und speichere das Ergebnis in gleich.", solution: "let a = 4;\nlet b = 4;\nlet gleich = a === b;" },
    { difficulty: 7, task: "Die Variablen x = 3 und y = 5. Prüfe, ob sie gleich sind, und speichere das Ergebnis in gleich.", solution: "let x = 3;\nlet y = 5;\nlet gleich = x === y;" },
    { difficulty: 7, task: "Die Variablen a = 10 und b = 10. Prüfe, ob sie ungleich sind, und speichere das Ergebnis in ungleich.", solution: "let a = 10;\nlet b = 10;\nlet ungleich = a !== b;" },
    { difficulty: 7, task: "Die Variablen name1 = 'Tom' und name2 = 'Tom'. Prüfe, ob sie gleich sind, und speichere das Ergebnis in gleich.", solution: "let name1 = 'Tom';\nlet name2 = 'Tom';\nlet gleich = name1 === name2;" },
    { difficulty: 7, task: "Die Variablen a = 7 und b = 8. Prüfe, ob sie ungleich sind, und speichere das Ergebnis in ungleich.", solution: "let a = 7;\nlet b = 8;\nlet ungleich = a !== b;" },
    { difficulty: 7, task: "Die Variablen wert1 = true und wert2 = false. Prüfe, ob sie gleich sind, und speichere das Ergebnis in gleich.", solution: "let wert1 = true;\nlet wert2 = false;\nlet gleich = wert1 === wert2;" },
    { difficulty: 7, task: "Die Variablen a = 0 und b = 0. Prüfe, ob sie gleich sind, und speichere das Ergebnis in gleich.", solution: "let a = 0;\nlet b = 0;\nlet gleich = a === b;" },
    { difficulty: 7, task: "Die Variablen code1 = 'AB' und code2 = 'CD'. Prüfe, ob sie ungleich sind, und speichere das Ergebnis in ungleich.", solution: "let code1 = 'AB';\nlet code2 = 'CD';\nlet ungleich = code1 !== code2;" },
    { difficulty: 7, task: "Die Variablen a = 100 und b = 99. Prüfe, ob sie gleich sind, und speichere das Ergebnis in gleich.", solution: "let a = 100;\nlet b = 99;\nlet gleich = a === b;" },
    { difficulty: 7, task: "Die Variablen x = 5 und y = 5. Prüfe, ob sie ungleich sind, und speichere das Ergebnis in ungleich.", solution: "let x = 5;\nlet y = 5;\nlet ungleich = x !== y;" },

    // ---------- Schwierigkeit 8: gerade Zahl (Modulo + Vergleich) ----------
    { difficulty: 8, task: "Die Variable n ist 6. Prüfe, ob n eine gerade Zahl ist, und speichere das Ergebnis in istGerade.", solution: "let n = 6;\nlet istGerade = n % 2 === 0;" },
    { difficulty: 8, task: "Die Variable n ist 7. Prüfe, ob n eine ungerade Zahl ist, und speichere das Ergebnis in istUngerade.", solution: "let n = 7;\nlet istUngerade = n % 2 !== 0;" },
    { difficulty: 8, task: "Die Variable zahl ist 15. Prüfe, ob zahl durch 3 teilbar ist, und speichere das Ergebnis in teilbar.", solution: "let zahl = 15;\nlet teilbar = zahl % 3 === 0;" },
    { difficulty: 8, task: "Die Variable zahl ist 20. Prüfe, ob zahl durch 5 teilbar ist, und speichere das Ergebnis in teilbar.", solution: "let zahl = 20;\nlet teilbar = zahl % 5 === 0;" },
    { difficulty: 8, task: "Die Variable n ist 8. Prüfe, ob n gerade ist, und speichere das Ergebnis in istGerade.", solution: "let n = 8;\nlet istGerade = n % 2 === 0;" },
    { difficulty: 8, task: "Die Variable zahl ist 21. Prüfe, ob zahl durch 7 teilbar ist, und speichere das Ergebnis in teilbar.", solution: "let zahl = 21;\nlet teilbar = zahl % 7 === 0;" },
    { difficulty: 8, task: "Die Variable n ist 9. Prüfe, ob n gerade ist, und speichere das Ergebnis in istGerade.", solution: "let n = 9;\nlet istGerade = n % 2 === 0;" },
    { difficulty: 8, task: "Die Variable zahl ist 100. Prüfe, ob zahl durch 4 teilbar ist, und speichere das Ergebnis in teilbar.", solution: "let zahl = 100;\nlet teilbar = zahl % 4 === 0;" },
    { difficulty: 8, task: "Die Variable n ist 13. Prüfe, ob n ungerade ist, und speichere das Ergebnis in istUngerade.", solution: "let n = 13;\nlet istUngerade = n % 2 !== 0;" },
    { difficulty: 8, task: "Die Variable zahl ist 50. Prüfe, ob zahl durch 10 teilbar ist, und speichere das Ergebnis in teilbar.", solution: "let zahl = 50;\nlet teilbar = zahl % 10 === 0;" },

    // ---------- Schwierigkeit 9: logische Verknüpfung ----------
    { difficulty: 9, task: "Gegeben sind alter = 20 und hatAusweis = true. Speichere in darfRein, ob alter mindestens 18 ist UND hatAusweis true ist.", solution: "let alter = 20;\nlet hatAusweis = true;\nlet darfRein = alter >= 18 && hatAusweis;" },
    { difficulty: 9, task: "Gegeben sind punkte = 80 und bonus = false. Speichere in bestanden, ob punkte mindestens 50 sind ODER bonus true ist.", solution: "let punkte = 80;\nlet bonus = false;\nlet bestanden = punkte >= 50 || bonus;" },
    { difficulty: 9, task: "Gegeben sind a = 5 und b = 10. Speichere in beide, ob a größer als 0 UND b größer als 0 ist.", solution: "let a = 5;\nlet b = 10;\nlet beide = a > 0 && b > 0;" },
    { difficulty: 9, task: "Gegeben sind temperatur = 30 und regen = false. Speichere in schoen, ob temperatur über 25 ist UND regen false ist.", solution: "let temperatur = 30;\nlet regen = false;\nlet schoen = temperatur > 25 && !regen;" },
    { difficulty: 9, task: "Gegeben sind stunden = 40 und urlaub = true. Speichere in frei, ob stunden mindestens 40 sind ODER urlaub true ist.", solution: "let stunden = 40;\nlet urlaub = true;\nlet frei = stunden >= 40 || urlaub;" },
    { difficulty: 9, task: "Gegeben sind x = 3 und y = 3. Speichere in gleichUndPositiv, ob x gleich y ist UND x größer als 0 ist.", solution: "let x = 3;\nlet y = 3;\nlet gleichUndPositiv = x === y && x > 0;" },
    { difficulty: 9, task: "Gegeben sind alter = 15 und begleitung = true. Speichere in darfRein, ob alter mindestens 16 ist ODER begleitung true ist.", solution: "let alter = 15;\nlet begleitung = true;\nlet darfRein = alter >= 16 || begleitung;" },
    { difficulty: 9, task: "Gegeben sind saldo = 100 und gesperrt = false. Speichere in kannZahlen, ob saldo über 0 ist UND gesperrt false ist.", solution: "let saldo = 100;\nlet gesperrt = false;\nlet kannZahlen = saldo > 0 && !gesperrt;" },
    { difficulty: 9, task: "Gegeben sind note = 5 und nachpruefung = true. Speichere in bestanden, ob note kleiner als 5 ist ODER nachpruefung true ist.", solution: "let note = 5;\nlet nachpruefung = true;\nlet bestanden = note < 5 || nachpruefung;" },
    { difficulty: 9, task: "Gegeben sind a = 10 und b = 0. Speichere in beidePositiv, ob a größer als 0 UND b größer als 0 ist.", solution: "let a = 10;\nlet b = 0;\nlet beidePositiv = a > 0 && b > 0;" },

    // ---------- Schwierigkeit 10: Ausdruck selbst herleiten ----------
    // (Kein wörtlich vorgegebener Ausdruck – der richtige Operator-Ausdruck
    //  muss aus der Beschreibung abgeleitet werden.)
    { difficulty: 10, task: "Gegeben ist alter = 20. Speichere mit dem ternären Operator (? :) in status den Text 'erwachsen', wenn alter mindestens 18 ist, sonst 'minderjährig'.", solution: "let alter = 20;\nlet status = alter >= 18 ? 'erwachsen' : 'minderjährig';" },
    { difficulty: 10, task: "Gegeben sind licht = true und tag = false. Speichere in genauEine, ob GENAU eine der beiden true ist (nicht beide, nicht keine).", solution: "let licht = true;\nlet tag = false;\nlet genauEine = licht !== tag;" },
    { difficulty: 10, task: "Die Variable zahl ist 347. Speichere in letzteZiffer die letzte Ziffer der Zahl (nutze den Modulo-Operator).", solution: "let zahl = 347;\nlet letzteZiffer = zahl % 10;" },
    { difficulty: 10, task: "Gegeben sind stunden = 2 und minuten = 90. Rechne die gesamte Zeit in Minuten um und speichere sie in gesamt.", solution: "let stunden = 2;\nlet minuten = 90;\nlet gesamt = stunden * 60 + minuten;" },
    { difficulty: 10, task: "Gegeben sind a = 8 und b = 5. Speichere mit dem ternären Operator (? :) die größere der beiden Zahlen in max.", solution: "let a = 8;\nlet b = 5;\nlet max = a > b ? a : b;" },
    { difficulty: 10, task: "Gegeben sind a = 7 und b = 4. Speichere in ergebnis, ob a größer als b ist UND die Summe von a und b gerade ist.", solution: "let a = 7;\nlet b = 4;\nlet ergebnis = a > b && (a + b) % 2 === 0;" },
    { difficulty: 10, task: "Die Variable note ist 3. Speichere in gueltig, ob note im Bereich von 1 bis 6 liegt (jeweils einschließlich).", solution: "let note = 3;\nlet gueltig = note >= 1 && note <= 6;" },
    { difficulty: 10, task: "Die Variable n ist 24. Speichere in teilbar, ob n durch 4 ODER durch 6 teilbar ist.", solution: "let n = 24;\nlet teilbar = n % 4 === 0 || n % 6 === 0;" },
    { difficulty: 10, task: "Die Variable n ist 7. Speichere mit dem ternären Operator (? :) in text 'gerade', wenn n gerade ist, sonst 'ungerade'.", solution: "let n = 7;\nlet text = n % 2 === 0 ? 'gerade' : 'ungerade';" },
    { difficulty: 10, task: "Ein Artikel kostet preis = 80. Er wird zuerst um 25% reduziert, danach kommen 19% Mehrwertsteuer dazu. Berechne den Endpreis in einem einzigen Ausdruck und speichere ihn in endpreis.", solution: "let preis = 80;\nlet endpreis = preis * 0.75 * 1.19;" },
];
