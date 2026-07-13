import { describe, it, expect } from "vitest";

import { getConceptForLevel } from "./exampleTasks.js";

describe("getConceptForLevel", () => {
    it("liefert das Konzept passend zu Thema und Level", () => {
        expect(getConceptForLevel("Schleifen", 4)).toBe("gerade Zahlen (Schrittweite)");
        expect(getConceptForLevel("Variablen", 1)).toBe("eine Zahl-Variable");
    });

    it("matcht das Thema unabhängig von Groß-/Kleinschreibung", () => {
        expect(getConceptForLevel("schleifen", 5)).toBe("Summe bilden");
    });

    it("gibt null für unbekannte (Sonder-)Themen zurück", () => {
        expect(getConceptForLevel("List Comprehensions", 3)).toBeNull();
    });

    it("begrenzt das Level auf den gültigen Bereich", () => {
        expect(getConceptForLevel("Ausgabe", 99)).toBe("formatierte Ausgabe");
    });
});
