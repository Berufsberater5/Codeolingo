// =============================================================
//  Beispielaufgaben – Thema "Funktionen" (JavaScript)
// =============================================================
// 10 Beispiele je Schwierigkeitsgrad (1-10).

export const funktionenExamples = [
    // ---------- Schwierigkeit 1: Funktion gibt Text zurück ----------
    { difficulty: 1, task: "Schreibe eine Funktion begruessung, die den Text 'Hallo!' zurückgibt.", solution: "function begruessung() {\n  return 'Hallo!';\n}" },
    { difficulty: 1, task: "Schreibe eine Funktion gruss, die den Text 'Hi!' zurückgibt.", solution: "function gruss() {\n  return 'Hi!';\n}" },
    { difficulty: 1, task: "Schreibe eine Funktion name, die den Text 'Tom' zurückgibt.", solution: "function name() {\n  return 'Tom';\n}" },
    { difficulty: 1, task: "Schreibe eine Funktion stadt, die den Text 'Berlin' zurückgibt.", solution: "function stadt() {\n  return 'Berlin';\n}" },
    { difficulty: 1, task: "Schreibe eine Funktion willkommen, die den Text 'Willkommen' zurückgibt.", solution: "function willkommen() {\n  return 'Willkommen';\n}" },
    { difficulty: 1, task: "Schreibe eine Funktion tier, die den Text 'Katze' zurückgibt.", solution: "function tier() {\n  return 'Katze';\n}" },
    { difficulty: 1, task: "Schreibe eine Funktion farbe, die den Text 'blau' zurückgibt.", solution: "function farbe() {\n  return 'blau';\n}" },
    { difficulty: 1, task: "Schreibe eine Funktion frage, die den Text 'Wie geht es?' zurückgibt.", solution: "function frage() {\n  return 'Wie geht es?';\n}" },
    { difficulty: 1, task: "Schreibe eine Funktion titel, die den Text 'Codeolingo' zurückgibt.", solution: "function titel() {\n  return 'Codeolingo';\n}" },
    { difficulty: 1, task: "Schreibe eine Funktion ok, die den Text 'OK' zurückgibt.", solution: "function ok() {\n  return 'OK';\n}" },

    // ---------- Schwierigkeit 2: Funktion gibt Zahl zurück ----------
    { difficulty: 2, task: "Schreibe eine Funktion gibFuenf, die die Zahl 5 zurückgibt.", solution: "function gibFuenf() {\n  return 5;\n}" },
    { difficulty: 2, task: "Schreibe eine Funktion gibNull, die die Zahl 0 zurückgibt.", solution: "function gibNull() {\n  return 0;\n}" },
    { difficulty: 2, task: "Schreibe eine Funktion gibZehn, die die Zahl 10 zurückgibt.", solution: "function gibZehn() {\n  return 10;\n}" },
    { difficulty: 2, task: "Schreibe eine Funktion gibHundert, die die Zahl 100 zurückgibt.", solution: "function gibHundert() {\n  return 100;\n}" },
    { difficulty: 2, task: "Schreibe eine Funktion gibEins, die die Zahl 1 zurückgibt.", solution: "function gibEins() {\n  return 1;\n}" },
    { difficulty: 2, task: "Schreibe eine Funktion gibPi, die die Zahl 3.14 zurückgibt.", solution: "function gibPi() {\n  return 3.14;\n}" },
    { difficulty: 2, task: "Schreibe eine Funktion gibJahr, die die Zahl 2024 zurückgibt.", solution: "function gibJahr() {\n  return 2024;\n}" },
    { difficulty: 2, task: "Schreibe eine Funktion gibSieben, die die Zahl 7 zurückgibt.", solution: "function gibSieben() {\n  return 7;\n}" },
    { difficulty: 2, task: "Schreibe eine Funktion gibMinusEins, die die Zahl -1 zurückgibt.", solution: "function gibMinusEins() {\n  return -1;\n}" },
    { difficulty: 2, task: "Schreibe eine Funktion gibZwoelf, die die Zahl 12 zurückgibt.", solution: "function gibZwoelf() {\n  return 12;\n}" },

    // ---------- Schwierigkeit 3: ein Parameter, einfache Rechnung ----------
    { difficulty: 3, task: "Schreibe eine Funktion quadrat(n), die das Quadrat von n (n * n) zurückgibt.", solution: "function quadrat(n) {\n  return n * n;\n}" },
    { difficulty: 3, task: "Schreibe eine Funktion verdopple(n), die das Doppelte von n zurückgibt.", solution: "function verdopple(n) {\n  return n * 2;\n}" },
    { difficulty: 3, task: "Schreibe eine Funktion plusEins(n), die n + 1 zurückgibt.", solution: "function plusEins(n) {\n  return n + 1;\n}" },
    { difficulty: 3, task: "Schreibe eine Funktion halbiere(n), die die Hälfte von n zurückgibt.", solution: "function halbiere(n) {\n  return n / 2;\n}" },
    { difficulty: 3, task: "Schreibe eine Funktion minusZwei(n), die n - 2 zurückgibt.", solution: "function minusZwei(n) {\n  return n - 2;\n}" },
    { difficulty: 3, task: "Schreibe eine Funktion malZehn(n), die n * 10 zurückgibt.", solution: "function malZehn(n) {\n  return n * 10;\n}" },
    { difficulty: 3, task: "Schreibe eine Funktion negativ(n), die das Negative von n (-n) zurückgibt.", solution: "function negativ(n) {\n  return -n;\n}" },
    { difficulty: 3, task: "Schreibe eine Funktion kubik(n), die n hoch 3 (n * n * n) zurückgibt.", solution: "function kubik(n) {\n  return n * n * n;\n}" },
    { difficulty: 3, task: "Schreibe eine Funktion plusZehn(n), die n + 10 zurückgibt.", solution: "function plusZehn(n) {\n  return n + 10;\n}" },
    { difficulty: 3, task: "Schreibe eine Funktion malDrei(n), die n * 3 zurückgibt.", solution: "function malDrei(n) {\n  return n * 3;\n}" },

    // ---------- Schwierigkeit 4: zwei Parameter ----------
    { difficulty: 4, task: "Schreibe eine Funktion addiere(a, b), die die Summe der beiden Zahlen zurückgibt.", solution: "function addiere(a, b) {\n  return a + b;\n}" },
    { difficulty: 4, task: "Schreibe eine Funktion multipliziere(a, b), die das Produkt der beiden Zahlen zurückgibt.", solution: "function multipliziere(a, b) {\n  return a * b;\n}" },
    { difficulty: 4, task: "Schreibe eine Funktion subtrahiere(a, b), die a minus b zurückgibt.", solution: "function subtrahiere(a, b) {\n  return a - b;\n}" },
    { difficulty: 4, task: "Schreibe eine Funktion teile(a, b), die a geteilt durch b zurückgibt.", solution: "function teile(a, b) {\n  return a / b;\n}" },
    { difficulty: 4, task: "Schreibe eine Funktion rechteck(laenge, breite), die die Fläche (laenge * breite) zurückgibt.", solution: "function rechteck(laenge, breite) {\n  return laenge * breite;\n}" },
    { difficulty: 4, task: "Schreibe eine Funktion differenz(a, b), die a - b zurückgibt.", solution: "function differenz(a, b) {\n  return a - b;\n}" },
    { difficulty: 4, task: "Schreibe eine Funktion durchschnitt(a, b), die den Mittelwert (a + b) / 2 zurückgibt.", solution: "function durchschnitt(a, b) {\n  return (a + b) / 2;\n}" },
    { difficulty: 4, task: "Schreibe eine Funktion summe3(a, b, c), die die Summe der drei Zahlen zurückgibt.", solution: "function summe3(a, b, c) {\n  return a + b + c;\n}" },
    { difficulty: 4, task: "Schreibe eine Funktion rest(a, b), die den Rest von a geteilt durch b zurückgibt.", solution: "function rest(a, b) {\n  return a % b;\n}" },
    { difficulty: 4, task: "Schreibe eine Funktion potenz(a, b), die a hoch b (a ** b) zurückgibt.", solution: "function potenz(a, b) {\n  return a ** b;\n}" },

    // ---------- Schwierigkeit 5: Boolean zurückgeben ----------
    { difficulty: 5, task: "Schreibe eine Funktion istGerade(n), die true zurückgibt, wenn n gerade ist, sonst false.", solution: "function istGerade(n) {\n  return n % 2 === 0;\n}" },
    { difficulty: 5, task: "Schreibe eine Funktion istPositiv(n), die true zurückgibt, wenn n größer als 0 ist, sonst false.", solution: "function istPositiv(n) {\n  return n > 0;\n}" },
    { difficulty: 5, task: "Schreibe eine Funktion istUngerade(n), die true zurückgibt, wenn n ungerade ist, sonst false.", solution: "function istUngerade(n) {\n  return n % 2 !== 0;\n}" },
    { difficulty: 5, task: "Schreibe eine Funktion istNull(n), die true zurückgibt, wenn n gleich 0 ist, sonst false.", solution: "function istNull(n) {\n  return n === 0;\n}" },
    { difficulty: 5, task: "Schreibe eine Funktion istVolljaehrig(alter), die true zurückgibt, wenn alter mindestens 18 ist.", solution: "function istVolljaehrig(alter) {\n  return alter >= 18;\n}" },
    { difficulty: 5, task: "Schreibe eine Funktion istNegativ(n), die true zurückgibt, wenn n kleiner als 0 ist.", solution: "function istNegativ(n) {\n  return n < 0;\n}" },
    { difficulty: 5, task: "Schreibe eine Funktion durchDreiTeilbar(n), die true zurückgibt, wenn n durch 3 teilbar ist.", solution: "function durchDreiTeilbar(n) {\n  return n % 3 === 0;\n}" },
    { difficulty: 5, task: "Schreibe eine Funktion sindGleich(a, b), die true zurückgibt, wenn a und b gleich sind.", solution: "function sindGleich(a, b) {\n  return a === b;\n}" },
    { difficulty: 5, task: "Schreibe eine Funktion istGross(n), die true zurückgibt, wenn n größer als 100 ist.", solution: "function istGross(n) {\n  return n > 100;\n}" },
    { difficulty: 5, task: "Schreibe eine Funktion istLeer(text), die true zurückgibt, wenn text der leere String '' ist.", solution: "function istLeer(text) {\n  return text === '';\n}" },

    // ---------- Schwierigkeit 6: Maximum mit if ----------
    { difficulty: 6, task: "Schreibe eine Funktion max(a, b), die die größere der beiden Zahlen zurückgibt.", solution: "function max(a, b) {\n  if (a > b) {\n    return a;\n  }\n  return b;\n}" },
    { difficulty: 6, task: "Schreibe eine Funktion min(a, b), die die kleinere der beiden Zahlen zurückgibt.", solution: "function min(a, b) {\n  if (a < b) {\n    return a;\n  }\n  return b;\n}" },
    { difficulty: 6, task: "Schreibe eine Funktion vorzeichen(n), die 'positiv' bei n > 0, sonst 'nicht positiv' zurückgibt.", solution: "function vorzeichen(n) {\n  if (n > 0) {\n    return 'positiv';\n  }\n  return 'nicht positiv';\n}" },
    { difficulty: 6, task: "Schreibe eine Funktion note(punkte), die 'bestanden' zurückgibt, wenn punkte >= 50 sind, sonst 'durchgefallen'.", solution: "function note(punkte) {\n  if (punkte >= 50) {\n    return 'bestanden';\n  }\n  return 'durchgefallen';\n}" },
    { difficulty: 6, task: "Schreibe eine Funktion betrag(n), die den Betrag von n zurückgibt (negatives n wird positiv).", solution: "function betrag(n) {\n  if (n < 0) {\n    return -n;\n  }\n  return n;\n}" },
    { difficulty: 6, task: "Schreibe eine Funktion groesserAlsZehn(n), die 'ja' zurückgibt, wenn n > 10 ist, sonst 'nein'.", solution: "function groesserAlsZehn(n) {\n  if (n > 10) {\n    return 'ja';\n  }\n  return 'nein';\n}" },
    { difficulty: 6, task: "Schreibe eine Funktion ampel(farbe), die 'stop' zurückgibt, wenn farbe 'rot' ist, sonst 'fahren'.", solution: "function ampel(farbe) {\n  if (farbe === 'rot') {\n    return 'stop';\n  }\n  return 'fahren';\n}" },
    { difficulty: 6, task: "Schreibe eine Funktion groesserGleich(a, b), die die größere Zahl zurückgibt (bei Gleichheit a).", solution: "function groesserGleich(a, b) {\n  if (a >= b) {\n    return a;\n  }\n  return b;\n}" },
    { difficulty: 6, task: "Schreibe eine Funktion geradeText(n), die 'gerade' zurückgibt, wenn n gerade ist, sonst 'ungerade'.", solution: "function geradeText(n) {\n  if (n % 2 === 0) {\n    return 'gerade';\n  }\n  return 'ungerade';\n}" },
    { difficulty: 6, task: "Schreibe eine Funktion bestehen(note), die 'ok' zurückgibt, wenn note <= 4 ist, sonst 'nicht ok'.", solution: "function bestehen(note) {\n  if (note <= 4) {\n    return 'ok';\n  }\n  return 'nicht ok';\n}" },

    // ---------- Schwierigkeit 7: String bauen ----------
    { difficulty: 7, task: "Schreibe eine Funktion begruesse(name), die 'Hallo ' + name + '!' zurückgibt (z. B. 'Hallo Anna!').", solution: "function begruesse(name) {\n  return 'Hallo ' + name + '!';\n}" },
    { difficulty: 7, task: "Schreibe eine Funktion vorstellen(name), die 'Ich heiße ' + name zurückgibt.", solution: "function vorstellen(name) {\n  return 'Ich heiße ' + name;\n}" },
    { difficulty: 7, task: "Schreibe eine Funktion vollerName(vorname, nachname), die vorname + ' ' + nachname zurückgibt.", solution: "function vollerName(vorname, nachname) {\n  return vorname + ' ' + nachname;\n}" },
    { difficulty: 7, task: "Schreibe eine Funktion dateiname(name), die name + '.txt' zurückgibt.", solution: "function dateiname(name) {\n  return name + '.txt';\n}" },
    { difficulty: 7, task: "Schreibe eine Funktion frage(name), die 'Wie geht es dir, ' + name + '?' zurückgibt.", solution: "function frage(name) {\n  return 'Wie geht es dir, ' + name + '?';\n}" },
    { difficulty: 7, task: "Schreibe eine Funktion preisText(preis), die 'Preis: ' + preis + '€' zurückgibt.", solution: "function preisText(preis) {\n  return 'Preis: ' + preis + '€';\n}" },
    { difficulty: 7, task: "Schreibe eine Funktion wiederhole(wort), die wort + wort zurückgibt.", solution: "function wiederhole(wort) {\n  return wort + wort;\n}" },
    { difficulty: 7, task: "Schreibe eine Funktion label(nr), die 'Nr. ' + nr zurückgibt.", solution: "function label(nr) {\n  return 'Nr. ' + nr;\n}" },
    { difficulty: 7, task: "Schreibe eine Funktion email(name), die name + '@mail.de' zurückgibt.", solution: "function email(name) {\n  return name + '@mail.de';\n}" },
    { difficulty: 7, task: "Schreibe eine Funktion satz(subjekt, verb), die subjekt + ' ' + verb + '.' zurückgibt.", solution: "function satz(subjekt, verb) {\n  return subjekt + ' ' + verb + '.';\n}" },

    // ---------- Schwierigkeit 8: Schleife in Funktion ----------
    { difficulty: 8, task: "Schreibe eine Funktion summeBis(n), die die Summe aller Zahlen von 1 bis n zurückgibt.", solution: "function summeBis(n) {\n  let summe = 0;\n  for (let i = 1; i <= n; i++) {\n    summe += i;\n  }\n  return summe;\n}" },
    { difficulty: 8, task: "Schreibe eine Funktion fakultaet(n), die die Fakultät von n zurückgibt.", solution: "function fakultaet(n) {\n  let ergebnis = 1;\n  for (let i = 1; i <= n; i++) {\n    ergebnis *= i;\n  }\n  return ergebnis;\n}" },
    { difficulty: 8, task: "Schreibe eine Funktion produktBis(n), die das Produkt aller Zahlen von 1 bis n zurückgibt.", solution: "function produktBis(n) {\n  let produkt = 1;\n  for (let i = 1; i <= n; i++) {\n    produkt *= i;\n  }\n  return produkt;\n}" },
    { difficulty: 8, task: "Schreibe eine Funktion zaehle(n), die zählt, wie viele Zahlen von 1 bis n gerade sind, und die Anzahl zurückgibt.", solution: "function zaehle(n) {\n  let anzahl = 0;\n  for (let i = 1; i <= n; i++) {\n    if (i % 2 === 0) {\n      anzahl += 1;\n    }\n  }\n  return anzahl;\n}" },
    { difficulty: 8, task: "Schreibe eine Funktion potenz2(n), die 2 hoch n mit einer Schleife berechnet und zurückgibt.", solution: "function potenz2(n) {\n  let ergebnis = 1;\n  for (let i = 1; i <= n; i++) {\n    ergebnis *= 2;\n  }\n  return ergebnis;\n}" },
    { difficulty: 8, task: "Schreibe eine Funktion summeGerade(n), die die Summe aller geraden Zahlen von 1 bis n zurückgibt.", solution: "function summeGerade(n) {\n  let summe = 0;\n  for (let i = 1; i <= n; i++) {\n    if (i % 2 === 0) {\n      summe += i;\n    }\n  }\n  return summe;\n}" },
    { difficulty: 8, task: "Schreibe eine Funktion malN(zahl, n), die zahl n-mal aufaddiert (also zahl * n) mit einer Schleife berechnet und zurückgibt.", solution: "function malN(zahl, n) {\n  let ergebnis = 0;\n  for (let i = 1; i <= n; i++) {\n    ergebnis += zahl;\n  }\n  return ergebnis;\n}" },
    { difficulty: 8, task: "Schreibe eine Funktion summeVon(a, b), die die Summe aller Zahlen von a bis b zurückgibt.", solution: "function summeVon(a, b) {\n  let summe = 0;\n  for (let i = a; i <= b; i++) {\n    summe += i;\n  }\n  return summe;\n}" },
    { difficulty: 8, task: "Schreibe eine Funktion zaehleDurch3(n), die zählt, wie viele Zahlen von 1 bis n durch 3 teilbar sind, und die Anzahl zurückgibt.", solution: "function zaehleDurch3(n) {\n  let anzahl = 0;\n  for (let i = 1; i <= n; i++) {\n    if (i % 3 === 0) {\n      anzahl += 1;\n    }\n  }\n  return anzahl;\n}" },
    { difficulty: 8, task: "Schreibe eine Funktion potenz3(n), die 3 hoch n mit einer Schleife berechnet und zurückgibt.", solution: "function potenz3(n) {\n  let ergebnis = 1;\n  for (let i = 1; i <= n; i++) {\n    ergebnis *= 3;\n  }\n  return ergebnis;\n}" },

    // ---------- Schwierigkeit 9: Primzahl / komplexere Logik ----------
    { difficulty: 9, task: "Schreibe eine Funktion istPrim(n), die true zurückgibt, wenn n eine Primzahl ist, sonst false.", solution: "function istPrim(n) {\n  if (n < 2) {\n    return false;\n  }\n  for (let i = 2; i < n; i++) {\n    if (n % i === 0) {\n      return false;\n    }\n  }\n  return true;\n}" },
    { difficulty: 9, task: "Schreibe eine Funktion maxVon3(a, b, c), die die größte der drei Zahlen zurückgibt.", solution: "function maxVon3(a, b, c) {\n  let max = a;\n  if (b > max) {\n    max = b;\n  }\n  if (c > max) {\n    max = c;\n  }\n  return max;\n}" },
    { difficulty: 9, task: "Schreibe eine Funktion zaehleTeiler(n), die zurückgibt, wie viele Teiler n hat (von 1 bis n).", solution: "function zaehleTeiler(n) {\n  let anzahl = 0;\n  for (let i = 1; i <= n; i++) {\n    if (n % i === 0) {\n      anzahl += 1;\n    }\n  }\n  return anzahl;\n}" },
    { difficulty: 9, task: "Schreibe eine Funktion istQuadratzahl(n), die true zurückgibt, wenn n eine Quadratzahl ist.", solution: "function istQuadratzahl(n) {\n  for (let i = 0; i <= n; i++) {\n    if (i * i === n) {\n      return true;\n    }\n  }\n  return false;\n}" },
    { difficulty: 9, task: "Schreibe eine Funktion ggt(a, b), die den größten gemeinsamen Teiler von a und b zurückgibt.", solution: "function ggt(a, b) {\n  let g = 1;\n  for (let i = 1; i <= a && i <= b; i++) {\n    if (a % i === 0 && b % i === 0) {\n      g = i;\n    }\n  }\n  return g;\n}" },
    { difficulty: 9, task: "Schreibe eine Funktion quersumme(n), die die Quersumme einer Zahl n zurückgibt.", solution: "function quersumme(n) {\n  let summe = 0;\n  while (n > 0) {\n    summe += n % 10;\n    n = Math.floor(n / 10);\n  }\n  return summe;\n}" },
    { difficulty: 9, task: "Schreibe eine Funktion istPalindromZahl(n), die true zurückgibt, wenn n vorwärts wie rückwärts gleich ist.", solution: "function istPalindromZahl(n) {\n  let text = String(n);\n  let rueck = '';\n  for (let i = text.length - 1; i >= 0; i--) {\n    rueck += text[i];\n  }\n  return text === rueck;\n}" },
    { difficulty: 9, task: "Schreibe eine Funktion summeDerZahlen(n), die die Summe der Ziffern von 1 bis n zurückgibt (also 1+2+...+n).", solution: "function summeDerZahlen(n) {\n  let summe = 0;\n  for (let i = 1; i <= n; i++) {\n    summe += i;\n  }\n  return summe;\n}" },
    { difficulty: 9, task: "Schreibe eine Funktion anzahlPrimBis(n), die zählt, wie viele Primzahlen es von 2 bis n gibt.", solution: "function anzahlPrimBis(n) {\n  let anzahl = 0;\n  for (let z = 2; z <= n; z++) {\n    let prim = true;\n    for (let i = 2; i < z; i++) {\n      if (z % i === 0) {\n        prim = false;\n      }\n    }\n    if (prim) {\n      anzahl += 1;\n    }\n  }\n  return anzahl;\n}" },
    { difficulty: 9, task: "Schreibe eine Funktion fibonacci(n), die die n-te Fibonacci-Zahl zurückgibt (Start 0, 1).", solution: "function fibonacci(n) {\n  let a = 0;\n  let b = 1;\n  for (let i = 0; i < n; i++) {\n    let temp = a;\n    a = b;\n    b = temp + b;\n  }\n  return a;\n}" },

    // ---------- Schwierigkeit 10: String verarbeiten ----------
    { difficulty: 10, task: "Schreibe eine Funktion umkehren(text), die den Text rückwärts zurückgibt (z. B. 'abc' wird zu 'cba').", solution: "function umkehren(text) {\n  let ergebnis = '';\n  for (let i = text.length - 1; i >= 0; i--) {\n    ergebnis += text[i];\n  }\n  return ergebnis;\n}" },
    { difficulty: 10, task: "Schreibe eine Funktion zaehleZeichen(text), die die Anzahl der Zeichen im Text zurückgibt (ohne .length zu benutzen).", solution: "function zaehleZeichen(text) {\n  let anzahl = 0;\n  for (let zeichen of text) {\n    anzahl += 1;\n  }\n  return anzahl;\n}" },
    { difficulty: 10, task: "Schreibe eine Funktion zaehleA(text), die zählt, wie oft der Buchstabe 'a' im Text vorkommt.", solution: "function zaehleA(text) {\n  let anzahl = 0;\n  for (let zeichen of text) {\n    if (zeichen === 'a') {\n      anzahl += 1;\n    }\n  }\n  return anzahl;\n}" },
    { difficulty: 10, task: "Schreibe eine Funktion grossAnfang(text), die den ersten Buchstaben des Textes zurückgibt.", solution: "function grossAnfang(text) {\n  return text[0];\n}" },
    { difficulty: 10, task: "Schreibe eine Funktion zaehleVokale(text), die zählt, wie viele Vokale (a, e, i, o, u) im Text vorkommen.", solution: "function zaehleVokale(text) {\n  let anzahl = 0;\n  for (let zeichen of text) {\n    if (zeichen === 'a' || zeichen === 'e' || zeichen === 'i' || zeichen === 'o' || zeichen === 'u') {\n      anzahl += 1;\n    }\n  }\n  return anzahl;\n}" },
    { difficulty: 10, task: "Schreibe eine Funktion wiederholeN(text, n), die den Text n-mal aneinandergehängt zurückgibt.", solution: "function wiederholeN(text, n) {\n  let ergebnis = '';\n  for (let i = 0; i < n; i++) {\n    ergebnis += text;\n  }\n  return ergebnis;\n}" },
    { difficulty: 10, task: "Schreibe eine Funktion letztesZeichen(text), die das letzte Zeichen des Textes zurückgibt.", solution: "function letztesZeichen(text) {\n  return text[text.length - 1];\n}" },
    { difficulty: 10, task: "Schreibe eine Funktion istPalindrom(text), die true zurückgibt, wenn der Text vorwärts wie rückwärts gleich ist.", solution: "function istPalindrom(text) {\n  let rueck = '';\n  for (let i = text.length - 1; i >= 0; i--) {\n    rueck += text[i];\n  }\n  return text === rueck;\n}" },
    { difficulty: 10, task: "Schreibe eine Funktion zaehleWorte(text), die zählt, wie viele Leerzeichen im Text vorkommen, und die Zahl + 1 (Wortanzahl) zurückgibt.", solution: "function zaehleWorte(text) {\n  let leer = 0;\n  for (let zeichen of text) {\n    if (zeichen === ' ') {\n      leer += 1;\n    }\n  }\n  return leer + 1;\n}" },
    { difficulty: 10, task: "Schreibe eine Funktion entferneLeerzeichen(text), die den Text ohne Leerzeichen zurückgibt.", solution: "function entferneLeerzeichen(text) {\n  let ergebnis = '';\n  for (let zeichen of text) {\n    if (zeichen !== ' ') {\n      ergebnis += zeichen;\n    }\n  }\n  return ergebnis;\n}" },
];
