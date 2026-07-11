// =============================================================
//  Beispielaufgaben – Thema "Schleifen" (JavaScript)
// =============================================================
// 10 Beispiele je Schwierigkeitsgrad (1-10).

export const schleifenExamples = [
    // ---------- Schwierigkeit 1: von 1 bis 3 ausgeben ----------
    { difficulty: 1, task: "Gib mit einer Schleife die Zahlen 1 bis 3 nacheinander aus.", solution: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}" },
    { difficulty: 1, task: "Gib mit einer Schleife die Zahlen 1 bis 4 nacheinander aus.", solution: "for (let i = 1; i <= 4; i++) {\n  console.log(i);\n}" },
    { difficulty: 1, task: "Gib mit einer Schleife die Zahlen 1 bis 2 nacheinander aus.", solution: "for (let i = 1; i <= 2; i++) {\n  console.log(i);\n}" },
    { difficulty: 1, task: "Gib mit einer Schleife dreimal das Wort 'Hallo' aus.", solution: "for (let i = 1; i <= 3; i++) {\n  console.log('Hallo');\n}" },
    { difficulty: 1, task: "Gib mit einer Schleife die Zahlen 0 bis 2 nacheinander aus.", solution: "for (let i = 0; i <= 2; i++) {\n  console.log(i);\n}" },
    { difficulty: 1, task: "Gib mit einer Schleife die Zahlen 1 bis 3 aus.", solution: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}" },
    { difficulty: 1, task: "Gib mit einer Schleife zweimal das Wort 'Hi' aus.", solution: "for (let i = 1; i <= 2; i++) {\n  console.log('Hi');\n}" },
    { difficulty: 1, task: "Gib mit einer Schleife die Zahlen 1 bis 3 nacheinander aus (jede in eine Zeile).", solution: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}" },
    { difficulty: 1, task: "Gib mit einer Schleife viermal ein '*' aus.", solution: "for (let i = 1; i <= 4; i++) {\n  console.log('*');\n}" },
    { difficulty: 1, task: "Gib mit einer Schleife die Zahlen 1 bis 3 aus, beginnend bei 1.", solution: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}" },

    // ---------- Schwierigkeit 2: von 1 bis 5 ausgeben ----------
    { difficulty: 2, task: "Gib mit einer Schleife die Zahlen 1 bis 5 nacheinander aus.", solution: "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}" },
    { difficulty: 2, task: "Gib mit einer Schleife die Zahlen 1 bis 6 nacheinander aus.", solution: "for (let i = 1; i <= 6; i++) {\n  console.log(i);\n}" },
    { difficulty: 2, task: "Gib mit einer Schleife die Zahlen 1 bis 7 nacheinander aus.", solution: "for (let i = 1; i <= 7; i++) {\n  console.log(i);\n}" },
    { difficulty: 2, task: "Gib mit einer Schleife fünfmal das Wort 'Los' aus.", solution: "for (let i = 1; i <= 5; i++) {\n  console.log('Los');\n}" },
    { difficulty: 2, task: "Gib mit einer Schleife die Zahlen 0 bis 5 nacheinander aus.", solution: "for (let i = 0; i <= 5; i++) {\n  console.log(i);\n}" },
    { difficulty: 2, task: "Gib mit einer Schleife die Zahlen 1 bis 5 aus.", solution: "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}" },
    { difficulty: 2, task: "Gib mit einer Schleife die Zahlen 2 bis 6 nacheinander aus.", solution: "for (let i = 2; i <= 6; i++) {\n  console.log(i);\n}" },
    { difficulty: 2, task: "Gib mit einer Schleife fünfmal ein '#' aus.", solution: "for (let i = 1; i <= 5; i++) {\n  console.log('#');\n}" },
    { difficulty: 2, task: "Gib mit einer Schleife die Zahlen 1 bis 5 nacheinander aus (jede eigene Zeile).", solution: "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}" },
    { difficulty: 2, task: "Gib mit einer Schleife die Zahlen 3 bis 7 nacheinander aus.", solution: "for (let i = 3; i <= 7; i++) {\n  console.log(i);\n}" },

    // ---------- Schwierigkeit 3: von 1 bis 10 ausgeben ----------
    { difficulty: 3, task: "Gib mit einer for-Schleife alle Zahlen von 1 bis 10 aus.", solution: "for (let i = 1; i <= 10; i++) {\n  console.log(i);\n}" },
    { difficulty: 3, task: "Gib mit einer for-Schleife alle Zahlen von 1 bis 12 aus.", solution: "for (let i = 1; i <= 12; i++) {\n  console.log(i);\n}" },
    { difficulty: 3, task: "Gib mit einer for-Schleife alle Zahlen von 0 bis 10 aus.", solution: "for (let i = 0; i <= 10; i++) {\n  console.log(i);\n}" },
    { difficulty: 3, task: "Gib mit einer for-Schleife alle Zahlen von 1 bis 9 aus.", solution: "for (let i = 1; i <= 9; i++) {\n  console.log(i);\n}" },
    { difficulty: 3, task: "Gib mit einer for-Schleife alle Zahlen von 1 bis 15 aus.", solution: "for (let i = 1; i <= 15; i++) {\n  console.log(i);\n}" },
    { difficulty: 3, task: "Gib mit einer for-Schleife alle Zahlen von 5 bis 15 aus.", solution: "for (let i = 5; i <= 15; i++) {\n  console.log(i);\n}" },
    { difficulty: 3, task: "Gib mit einer for-Schleife alle Zahlen von 1 bis 10 nacheinander aus.", solution: "for (let i = 1; i <= 10; i++) {\n  console.log(i);\n}" },
    { difficulty: 3, task: "Gib mit einer for-Schleife alle Zahlen von 1 bis 11 aus.", solution: "for (let i = 1; i <= 11; i++) {\n  console.log(i);\n}" },
    { difficulty: 3, task: "Gib mit einer for-Schleife alle Zahlen von 10 bis 20 aus.", solution: "for (let i = 10; i <= 20; i++) {\n  console.log(i);\n}" },
    { difficulty: 3, task: "Gib mit einer for-Schleife alle Zahlen von 1 bis 8 aus.", solution: "for (let i = 1; i <= 8; i++) {\n  console.log(i);\n}" },

    // ---------- Schwierigkeit 4: gerade Zahlen (Schrittweite) ----------
    { difficulty: 4, task: "Gib mit einer Schleife alle geraden Zahlen von 2 bis 10 aus.", solution: "for (let i = 2; i <= 10; i += 2) {\n  console.log(i);\n}" },
    { difficulty: 4, task: "Gib mit einer Schleife alle ungeraden Zahlen von 1 bis 9 aus.", solution: "for (let i = 1; i <= 9; i += 2) {\n  console.log(i);\n}" },
    { difficulty: 4, task: "Gib mit einer Schleife alle geraden Zahlen von 2 bis 20 aus.", solution: "for (let i = 2; i <= 20; i += 2) {\n  console.log(i);\n}" },
    { difficulty: 4, task: "Gib mit einer Schleife alle Zahlen von 0 bis 30 in Fünferschritten aus.", solution: "for (let i = 0; i <= 30; i += 5) {\n  console.log(i);\n}" },
    { difficulty: 4, task: "Gib mit einer Schleife alle Zahlen von 0 bis 30 in Zehnerschritten aus.", solution: "for (let i = 0; i <= 30; i += 10) {\n  console.log(i);\n}" },
    { difficulty: 4, task: "Gib mit einer Schleife alle geraden Zahlen von 0 bis 8 aus.", solution: "for (let i = 0; i <= 8; i += 2) {\n  console.log(i);\n}" },
    { difficulty: 4, task: "Gib mit einer Schleife alle Zahlen von 3 bis 30 in Dreierschritten aus.", solution: "for (let i = 3; i <= 30; i += 3) {\n  console.log(i);\n}" },
    { difficulty: 4, task: "Gib mit einer Schleife alle ungeraden Zahlen von 1 bis 15 aus.", solution: "for (let i = 1; i <= 15; i += 2) {\n  console.log(i);\n}" },
    { difficulty: 4, task: "Gib mit einer Schleife alle Zahlen von 0 bis 40 in Viererschritten aus.", solution: "for (let i = 0; i <= 40; i += 4) {\n  console.log(i);\n}" },
    { difficulty: 4, task: "Gib mit einer Schleife alle geraden Zahlen von 10 bis 20 aus.", solution: "for (let i = 10; i <= 20; i += 2) {\n  console.log(i);\n}" },

    // ---------- Schwierigkeit 5: Summe bilden ----------
    { difficulty: 5, task: "Berechne mit einer Schleife die Summe aller Zahlen von 1 bis 10 und speichere sie in summe.", solution: "let summe = 0;\nfor (let i = 1; i <= 10; i++) {\n  summe += i;\n}" },
    { difficulty: 5, task: "Berechne mit einer Schleife die Summe aller Zahlen von 1 bis 5 und speichere sie in summe.", solution: "let summe = 0;\nfor (let i = 1; i <= 5; i++) {\n  summe += i;\n}" },
    { difficulty: 5, task: "Berechne mit einer Schleife die Summe aller Zahlen von 1 bis 100 und speichere sie in summe.", solution: "let summe = 0;\nfor (let i = 1; i <= 100; i++) {\n  summe += i;\n}" },
    { difficulty: 5, task: "Berechne mit einer Schleife die Summe aller Zahlen von 1 bis 20 und speichere sie in summe.", solution: "let summe = 0;\nfor (let i = 1; i <= 20; i++) {\n  summe += i;\n}" },
    { difficulty: 5, task: "Berechne mit einer Schleife die Summe aller geraden Zahlen von 2 bis 10 und speichere sie in summe.", solution: "let summe = 0;\nfor (let i = 2; i <= 10; i += 2) {\n  summe += i;\n}" },
    { difficulty: 5, task: "Berechne mit einer Schleife die Summe aller Zahlen von 1 bis 50 und speichere sie in summe.", solution: "let summe = 0;\nfor (let i = 1; i <= 50; i++) {\n  summe += i;\n}" },
    { difficulty: 5, task: "Zähle mit einer Schleife, wie oft du bis 10 zählst, und speichere das Ergebnis in anzahl.", solution: "let anzahl = 0;\nfor (let i = 1; i <= 10; i++) {\n  anzahl += 1;\n}" },
    { difficulty: 5, task: "Berechne mit einer Schleife die Summe aller Zahlen von 5 bis 15 und speichere sie in summe.", solution: "let summe = 0;\nfor (let i = 5; i <= 15; i++) {\n  summe += i;\n}" },
    { difficulty: 5, task: "Berechne mit einer Schleife die Summe aller ungeraden Zahlen von 1 bis 9 und speichere sie in summe.", solution: "let summe = 0;\nfor (let i = 1; i <= 9; i += 2) {\n  summe += i;\n}" },
    { difficulty: 5, task: "Berechne mit einer Schleife die Summe aller Zahlen von 1 bis 30 und speichere sie in summe.", solution: "let summe = 0;\nfor (let i = 1; i <= 30; i++) {\n  summe += i;\n}" },

    // ---------- Schwierigkeit 6: rückwärts zählen ----------
    { difficulty: 6, task: "Gib mit einer Schleife die Zahlen von 10 rückwärts bis 1 aus.", solution: "for (let i = 10; i >= 1; i--) {\n  console.log(i);\n}" },
    { difficulty: 6, task: "Gib mit einer Schleife die Zahlen von 5 rückwärts bis 1 aus.", solution: "for (let i = 5; i >= 1; i--) {\n  console.log(i);\n}" },
    { difficulty: 6, task: "Gib mit einer Schleife die Zahlen von 20 rückwärts bis 10 aus.", solution: "for (let i = 20; i >= 10; i--) {\n  console.log(i);\n}" },
    { difficulty: 6, task: "Gib mit einer Schleife die Zahlen von 3 rückwärts bis 0 aus.", solution: "for (let i = 3; i >= 0; i--) {\n  console.log(i);\n}" },
    { difficulty: 6, task: "Gib mit einer Schleife die Zahlen von 10 rückwärts bis 0 aus.", solution: "for (let i = 10; i >= 0; i--) {\n  console.log(i);\n}" },
    { difficulty: 6, task: "Gib mit einer Schleife die geraden Zahlen von 10 rückwärts bis 2 aus.", solution: "for (let i = 10; i >= 2; i -= 2) {\n  console.log(i);\n}" },
    { difficulty: 6, task: "Gib mit einer Schleife die Zahlen von 7 rückwärts bis 1 aus.", solution: "for (let i = 7; i >= 1; i--) {\n  console.log(i);\n}" },
    { difficulty: 6, task: "Gib mit einer Schleife die Zahlen von 100 rückwärts bis 90 aus.", solution: "for (let i = 100; i >= 90; i--) {\n  console.log(i);\n}" },
    { difficulty: 6, task: "Gib mit einer Schleife die Zahlen von 15 rückwärts bis 5 aus.", solution: "for (let i = 15; i >= 5; i--) {\n  console.log(i);\n}" },
    { difficulty: 6, task: "Gib mit einer Schleife die Zahlen von 6 rückwärts bis 1 aus.", solution: "for (let i = 6; i >= 1; i--) {\n  console.log(i);\n}" },

    // ---------- Schwierigkeit 7: Produkt / Fakultät ----------
    { difficulty: 7, task: "Berechne mit einer Schleife die Fakultät von 5 (also 1*2*3*4*5) und speichere sie in fakultaet.", solution: "let fakultaet = 1;\nfor (let i = 1; i <= 5; i++) {\n  fakultaet *= i;\n}" },
    { difficulty: 7, task: "Berechne mit einer Schleife die Fakultät von 4 (1*2*3*4) und speichere sie in fakultaet.", solution: "let fakultaet = 1;\nfor (let i = 1; i <= 4; i++) {\n  fakultaet *= i;\n}" },
    { difficulty: 7, task: "Berechne mit einer Schleife die Fakultät von 6 und speichere sie in fakultaet.", solution: "let fakultaet = 1;\nfor (let i = 1; i <= 6; i++) {\n  fakultaet *= i;\n}" },
    { difficulty: 7, task: "Berechne mit einer Schleife das Produkt aller Zahlen von 1 bis 3 und speichere es in produkt.", solution: "let produkt = 1;\nfor (let i = 1; i <= 3; i++) {\n  produkt *= i;\n}" },
    { difficulty: 7, task: "Berechne mit einer Schleife die Fakultät von 3 und speichere sie in fakultaet.", solution: "let fakultaet = 1;\nfor (let i = 1; i <= 3; i++) {\n  fakultaet *= i;\n}" },
    { difficulty: 7, task: "Berechne mit einer Schleife das Produkt der Zahlen von 2 bis 5 und speichere es in produkt.", solution: "let produkt = 1;\nfor (let i = 2; i <= 5; i++) {\n  produkt *= i;\n}" },
    { difficulty: 7, task: "Berechne mit einer Schleife die Fakultät von 7 und speichere sie in fakultaet.", solution: "let fakultaet = 1;\nfor (let i = 1; i <= 7; i++) {\n  fakultaet *= i;\n}" },
    { difficulty: 7, task: "Berechne mit einer Schleife 3 hoch 4 (also 3*3*3*3) und speichere das Ergebnis in potenz.", solution: "let potenz = 1;\nfor (let i = 1; i <= 4; i++) {\n  potenz *= 3;\n}" },
    { difficulty: 7, task: "Berechne mit einer Schleife das Produkt aller geraden Zahlen von 2 bis 8 und speichere es in produkt.", solution: "let produkt = 1;\nfor (let i = 2; i <= 8; i += 2) {\n  produkt *= i;\n}" },
    { difficulty: 7, task: "Berechne mit einer Schleife die Fakultät von 2 und speichere sie in fakultaet.", solution: "let fakultaet = 1;\nfor (let i = 1; i <= 2; i++) {\n  fakultaet *= i;\n}" },

    // ---------- Schwierigkeit 8: Vielfache ausgeben ----------
    { difficulty: 8, task: "Gib mit einer Schleife die ersten 5 Vielfachen von 3 aus (3, 6, 9, 12, 15).", solution: "for (let i = 1; i <= 5; i++) {\n  console.log(i * 3);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife die ersten 5 Vielfachen von 4 aus (4, 8, 12, 16, 20).", solution: "for (let i = 1; i <= 5; i++) {\n  console.log(i * 4);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife die ersten 10 Vielfachen von 2 aus.", solution: "for (let i = 1; i <= 10; i++) {\n  console.log(i * 2);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife das kleine Einmaleins der 5 aus (5, 10, ... bis 50).", solution: "for (let i = 1; i <= 10; i++) {\n  console.log(i * 5);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife die ersten 6 Vielfachen von 7 aus.", solution: "for (let i = 1; i <= 6; i++) {\n  console.log(i * 7);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife die ersten 4 Vielfachen von 9 aus.", solution: "for (let i = 1; i <= 4; i++) {\n  console.log(i * 9);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife das kleine Einmaleins der 6 aus (6 bis 60).", solution: "for (let i = 1; i <= 10; i++) {\n  console.log(i * 6);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife die ersten 5 Vielfachen von 10 aus.", solution: "for (let i = 1; i <= 5; i++) {\n  console.log(i * 10);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife die ersten 3 Vielfachen von 8 aus.", solution: "for (let i = 1; i <= 3; i++) {\n  console.log(i * 8);\n}" },
    { difficulty: 8, task: "Gib mit einer Schleife die ersten 7 Vielfachen von 3 aus.", solution: "for (let i = 1; i <= 7; i++) {\n  console.log(i * 3);\n}" },

    // ---------- Schwierigkeit 9: Potenz ohne ** ----------
    { difficulty: 9, task: "Berechne mit einer Schleife 2 hoch 8 (ohne den Operator **) und speichere das Ergebnis in potenz.", solution: "let potenz = 1;\nfor (let i = 1; i <= 8; i++) {\n  potenz *= 2;\n}" },
    { difficulty: 9, task: "Berechne mit einer Schleife 2 hoch 10 (ohne **) und speichere das Ergebnis in potenz.", solution: "let potenz = 1;\nfor (let i = 1; i <= 10; i++) {\n  potenz *= 2;\n}" },
    { difficulty: 9, task: "Berechne mit einer Schleife 5 hoch 3 (ohne **) und speichere das Ergebnis in potenz.", solution: "let potenz = 1;\nfor (let i = 1; i <= 3; i++) {\n  potenz *= 5;\n}" },
    { difficulty: 9, task: "Berechne mit einer Schleife 3 hoch 5 (ohne **) und speichere das Ergebnis in potenz.", solution: "let potenz = 1;\nfor (let i = 1; i <= 5; i++) {\n  potenz *= 3;\n}" },
    { difficulty: 9, task: "Berechne mit einer Schleife 10 hoch 4 (ohne **) und speichere das Ergebnis in potenz.", solution: "let potenz = 1;\nfor (let i = 1; i <= 4; i++) {\n  potenz *= 10;\n}" },
    { difficulty: 9, task: "Zähle mit einer Schleife, wie viele Zahlen von 1 bis 20 durch 3 teilbar sind, und speichere das Ergebnis in anzahl.", solution: "let anzahl = 0;\nfor (let i = 1; i <= 20; i++) {\n  if (i % 3 === 0) {\n    anzahl += 1;\n  }\n}" },
    { difficulty: 9, task: "Berechne mit einer Schleife 4 hoch 4 (ohne **) und speichere das Ergebnis in potenz.", solution: "let potenz = 1;\nfor (let i = 1; i <= 4; i++) {\n  potenz *= 4;\n}" },
    { difficulty: 9, task: "Summiere mit einer Schleife nur die geraden Zahlen von 1 bis 20 und speichere das Ergebnis in summe.", solution: "let summe = 0;\nfor (let i = 1; i <= 20; i++) {\n  if (i % 2 === 0) {\n    summe += i;\n  }\n}" },
    { difficulty: 9, task: "Berechne mit einer Schleife 2 hoch 6 (ohne **) und speichere das Ergebnis in potenz.", solution: "let potenz = 1;\nfor (let i = 1; i <= 6; i++) {\n  potenz *= 2;\n}" },
    { difficulty: 9, task: "Zähle mit einer Schleife, wie viele Zahlen von 1 bis 50 durch 5 teilbar sind, und speichere das Ergebnis in anzahl.", solution: "let anzahl = 0;\nfor (let i = 1; i <= 50; i++) {\n  if (i % 5 === 0) {\n    anzahl += 1;\n  }\n}" },

    // ---------- Schwierigkeit 10: Fizz-Variante ----------
    { difficulty: 10, task: "Gib die Zahlen von 1 bis 15 aus, aber gib für jedes Vielfache von 3 stattdessen 'Fizz' aus.", solution: "for (let i = 1; i <= 15; i++) {\n  if (i % 3 === 0) {\n    console.log('Fizz');\n  } else {\n    console.log(i);\n  }\n}" },
    { difficulty: 10, task: "Gib die Zahlen von 1 bis 20 aus, aber gib für jedes Vielfache von 5 stattdessen 'Buzz' aus.", solution: "for (let i = 1; i <= 20; i++) {\n  if (i % 5 === 0) {\n    console.log('Buzz');\n  } else {\n    console.log(i);\n  }\n}" },
    { difficulty: 10, task: "Gib die Zahlen von 1 bis 15 aus, aber gib für jede gerade Zahl stattdessen 'gerade' aus.", solution: "for (let i = 1; i <= 15; i++) {\n  if (i % 2 === 0) {\n    console.log('gerade');\n  } else {\n    console.log(i);\n  }\n}" },
    { difficulty: 10, task: "Gib die Zahlen von 1 bis 15 aus. Gib bei Vielfachen von 3 'Fizz', bei Vielfachen von 5 'Buzz' und sonst die Zahl aus.", solution: "for (let i = 1; i <= 15; i++) {\n  if (i % 3 === 0) {\n    console.log('Fizz');\n  } else if (i % 5 === 0) {\n    console.log('Buzz');\n  } else {\n    console.log(i);\n  }\n}" },
    { difficulty: 10, task: "Gib die Zahlen von 1 bis 10 aus, aber gib für jedes Vielfache von 2 stattdessen 'X' aus.", solution: "for (let i = 1; i <= 10; i++) {\n  if (i % 2 === 0) {\n    console.log('X');\n  } else {\n    console.log(i);\n  }\n}" },
    { difficulty: 10, task: "Gib die Zahlen von 1 bis 30 aus, aber gib für jedes Vielfache von 10 stattdessen 'Zehner' aus.", solution: "for (let i = 1; i <= 30; i++) {\n  if (i % 10 === 0) {\n    console.log('Zehner');\n  } else {\n    console.log(i);\n  }\n}" },
    { difficulty: 10, task: "Gib die Zahlen von 1 bis 15 aus, aber gib für jedes Vielfache von 4 stattdessen 'Vier' aus.", solution: "for (let i = 1; i <= 15; i++) {\n  if (i % 4 === 0) {\n    console.log('Vier');\n  } else {\n    console.log(i);\n  }\n}" },
    { difficulty: 10, task: "Gib die Zahlen von 1 bis 20 aus. Gib bei Vielfachen von 2 'Fizz', bei Vielfachen von 3 'Buzz' und sonst die Zahl aus.", solution: "for (let i = 1; i <= 20; i++) {\n  if (i % 2 === 0) {\n    console.log('Fizz');\n  } else if (i % 3 === 0) {\n    console.log('Buzz');\n  } else {\n    console.log(i);\n  }\n}" },
    { difficulty: 10, task: "Gib die Zahlen von 1 bis 12 aus, aber gib für jedes Vielfache von 6 stattdessen 'Sechs' aus.", solution: "for (let i = 1; i <= 12; i++) {\n  if (i % 6 === 0) {\n    console.log('Sechs');\n  } else {\n    console.log(i);\n  }\n}" },
    { difficulty: 10, task: "Gib die Zahlen von 1 bis 15 aus, aber gib für jedes Vielfache von 3 'Fizz' aus (sonst die Zahl).", solution: "for (let i = 1; i <= 15; i++) {\n  if (i % 3 === 0) {\n    console.log('Fizz');\n  } else {\n    console.log(i);\n  }\n}" },
];
