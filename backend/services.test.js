// @vitest-environment node
//
// Node-Umgebung erzwingen: services.js lädt transitiv den OpenAI-Client
// (openai.js). In einer browserähnlichen Umgebung (happy-dom) würde dessen
// Konstruktor meckern. Getestet werden nur die reinen Helfer – kein Netzaufruf.

import { describe, it, expect } from "vitest";

import {
    normalizeCode,
    shuffle,
    filterSuggestedTopics,
    countGapMarkers,
    countCodeDifferences,
    isBareLiteral,
    hasDeclarationNameBlank,
    assembledCodeLooksValid,
    buildGapSolution,
    buildGapBlocks,
} from "./services.js";

describe("normalizeCode", () => {
    it("wandelt literale \\n in echte Zeilenumbrüche, wenn der Code einzeilig ist", () => {
        expect(normalizeCode("let a = 1;\\nlet b = 2;")).toBe("let a = 1;\nlet b = 2;");
    });

    it("wandelt literale \\t in Tabs", () => {
        expect(normalizeCode("if (x) {\\n\\treturn;")).toBe("if (x) {\n\treturn;");
    });

    it("lässt bereits mehrzeiligen Code unangetastet (echte \\n in Strings bleiben)", () => {
        const code = 'console.log("a\\nb");\nconsole.log("c");';
        expect(normalizeCode(code)).toBe(code);
    });

    it("gibt Nicht-Strings unverändert zurück", () => {
        expect(normalizeCode(null)).toBeNull();
        expect(normalizeCode(42)).toBe(42);
    });
});

describe("shuffle", () => {
    it("erhält Länge und Multimenge der Elemente", () => {
        const input = ["a", "b", "c", "d", "e"];
        const result = shuffle(input);
        expect(result).toHaveLength(input.length);
        expect([...result].sort()).toEqual([...input].sort());
    });

    it("verändert das Eingabe-Array nicht", () => {
        const input = [1, 2, 3];
        shuffle(input);
        expect(input).toEqual([1, 2, 3]);
    });
});

describe("filterSuggestedTopics", () => {
    it("entfernt Grundthemen", () => {
        expect(filterSuggestedTopics(["Variablen", "Closures"])).toEqual(["Closures"]);
    });

    it("entfernt bereits vorhandene Themen (case-insensitive)", () => {
        expect(
            filterSuggestedTopics(["closures", "Promises"], { existing: ["Closures"] }),
        ).toEqual(["Promises"]);
    });

    it("entfernt Duplikate", () => {
        expect(filterSuggestedTopics(["Promises", "Promises", "Async"])).toEqual([
            "Promises",
            "Async",
        ]);
    });

    it("begrenzt auf maximal 6 Themen", () => {
        const many = ["a", "b", "c", "d", "e", "f", "g", "h"];
        expect(filterSuggestedTopics(many)).toHaveLength(6);
    });

    it("kommt mit Nicht-Array-Eingaben klar", () => {
        expect(filterSuggestedTopics(null)).toEqual([]);
        expect(filterSuggestedTopics(undefined)).toEqual([]);
    });

    it("trimmt und ignoriert leere Einträge", () => {
        expect(filterSuggestedTopics(["  Async  ", "  ", ""])).toEqual(["Async"]);
    });
});

describe("countGapMarkers", () => {
    it("zählt alle [[n]]-Marker", () => {
        expect(countGapMarkers("for (let i = [[1]]; i <= 20; i [[2]]) {")).toBe(2);
    });

    it("ist 0 ohne Marker und bei Nicht-Strings", () => {
        expect(countGapMarkers("kein Marker hier")).toBe(0);
        expect(countGapMarkers(null)).toBe(0);
    });
});

describe("countCodeDifferences", () => {
    it("zählt geänderte Zeilen zwischen fehlerhaftem Code und Lösung", () => {
        const code = "let a = 1;\nlet b = 3;\nreturn a - b;";
        const solution = "let a = 1;\nlet b = 2;\nreturn a + b;";
        expect(countCodeDifferences(code, solution)).toBe(2);
    });

    it("ist 0, wenn sich code und solution nicht unterscheiden (kein Fehler)", () => {
        const same = "let a = 1;\nreturn a;";
        expect(countCodeDifferences(same, same)).toBe(0);
    });

    it("ignoriert reine Whitespace- und Leerzeilen-Unterschiede", () => {
        const code = "let a = 1;\n\n  return  a;";
        const solution = "let a = 1;\nreturn a;";
        expect(countCodeDifferences(code, solution)).toBe(0);
    });

    it("kommt mit Nicht-Strings klar", () => {
        expect(countCodeDifferences(null, undefined)).toBe(0);
    });
});

describe("isBareLiteral", () => {
    it("erkennt reine Zahlen als nackten Literalwert", () => {
        expect(isBareLiteral("5")).toBe(true);
        expect(isBareLiteral("-3")).toBe(true);
        expect(isBareLiteral("2.5")).toBe(true);
    });

    it("erkennt String-Literale als nackten Literalwert", () => {
        expect(isBareLiteral('"text"')).toBe(true);
        expect(isBareLiteral("'x'")).toBe(true);
        expect(isBareLiteral("`y`")).toBe(true);
    });

    it("erkennt echte Codebausteine NICHT als Literal", () => {
        expect(isBareLiteral("zahl1 + zahl2")).toBe(false);
        expect(isBareLiteral("% 2 === 0")).toBe(false);
        expect(isBareLiteral("+= 2")).toBe(false);
        expect(isBareLiteral("let")).toBe(false);
        expect(isBareLiteral("ergebnis")).toBe(false);
    });

    it("kommt mit leeren Werten und Nicht-Strings klar", () => {
        expect(isBareLiteral("")).toBe(false);
        expect(isBareLiteral("   ")).toBe(false);
        expect(isBareLiteral(null)).toBe(false);
    });
});

describe("hasDeclarationNameBlank", () => {
    it("erkennt einen ausgeblendeten Namen direkt nach let/const/var", () => {
        expect(hasDeclarationNameBlank("let [[1]] = 5;", ["zahl1"])).toBe(true);
        expect(hasDeclarationNameBlank("const [[1]] = 10;", ["preis"])).toBe(true);
    });

    it("erkennt einen ausgeblendeten Funktionsnamen", () => {
        expect(hasDeclarationNameBlank("function [[1]](a, b) {", ["add"])).toBe(true);
    });

    it("beanstandet Namen an einer Benutzungsstelle NICHT", () => {
        expect(hasDeclarationNameBlank("let ergebnis = [[1]] + zahl2;", ["zahl1"])).toBe(false);
    });

    it("beanstandet Nicht-Namen (Ausdrücke, Operatoren) NICHT", () => {
        expect(hasDeclarationNameBlank("let ergebnis = [[1]];", ["zahl1 + zahl2"])).toBe(false);
        expect(hasDeclarationNameBlank("let x = 5 [[1]] 3;", ["+"])).toBe(false);
    });

    it("kommt mit Nicht-Strings/Nicht-Arrays klar", () => {
        expect(hasDeclarationNameBlank(null, ["x"])).toBe(false);
        expect(hasDeclarationNameBlank("let [[1]] = 5;", null)).toBe(false);
    });
});

describe("assembledCodeLooksValid", () => {
    it("akzeptiert gültigen JavaScript-Code", () => {
        expect(assembledCodeLooksValid("function isEven(num) { return num % 2 === 0; }")).toBe(true);
        expect(assembledCodeLooksValid("let a = 5;\nlet b = a + 3;")).toBe(true);
    });

    it("lehnt kaputten Code ab (z. B. Überlappungs-Bullshit)", () => {
        // Entsteht aus "if (num [[1]] 0)" + answer "% 2 === 0" -> doppelte 0.
        expect(assembledCodeLooksValid("if (num % 2 === 0 0) { return true; }")).toBe(false);
        expect(assembledCodeLooksValid("let a = ;")).toBe(false);
        expect(assembledCodeLooksValid("for (let i = 0 i < n; i++) {}")).toBe(false);
    });

    it("lehnt leeren Code ab", () => {
        expect(assembledCodeLooksValid("   ")).toBe(false);
    });

    it("prüft nur JavaScript – andere Sprachen werden nicht blockiert", () => {
        // Python-Syntax ist kein gültiges JS, darf aber nicht abgelehnt werden.
        expect(assembledCodeLooksValid("def f(x):\n    return x % 2 == 0", "Python")).toBe(true);
    });
});

describe("buildGapSolution", () => {
    it("ersetzt jeden Marker durch die passende Antwort", () => {
        const code = "for (let i = [[1]]; i <= 20; i [[2]]) {\n  console.log(i);\n}";
        const solution = buildGapSolution(code, ["2", "+= 2"]);
        expect(solution).toBe("for (let i = 2; i <= 20; i += 2) {\n  console.log(i);\n}");
        expect(solution).not.toContain("[[");
    });

    it("behandelt $-Zeichen in Antworten wörtlich (keine Regex-Ersetzungsmuster)", () => {
        expect(buildGapSolution("x = [[1]]", ["`$${n}`"])).toBe("x = `$${n}`");
    });

    it("lässt Marker ohne passende Antwort einfach weg", () => {
        expect(buildGapSolution("a[[1]]b[[2]]c", ["X"])).toBe("aXbc");
    });
});

describe("buildGapBlocks", () => {
    it("enthält immer alle Antworten plus Ablenker", () => {
        const blocks = buildGapBlocks(["2", "+= 2"], ["1", "-= 2"]);
        expect(blocks).toEqual(expect.arrayContaining(["2", "+= 2", "1", "-= 2"]));
        expect(blocks).toHaveLength(4);
    });

    it("entfernt Ablenker, die einer Antwort entsprechen", () => {
        const blocks = buildGapBlocks(["2", "+= 2"], ["2", "-= 2"]);
        expect(blocks.filter((b) => b === "2")).toHaveLength(1);
    });

    it("begrenzt die Gesamtzahl, behält aber alle Antworten", () => {
        const answers = ["a", "b", "c"];
        const distractors = ["d", "e", "f", "g", "h"];
        const blocks = buildGapBlocks(answers, distractors, 6);
        expect(blocks).toHaveLength(6);
        expect(blocks).toEqual(expect.arrayContaining(answers));
    });
});
