import { describe, it, expect, beforeEach } from "vitest";

import {
    getLanguage,
    setLanguage,
    getCachedTopics,
    setCachedTopics,
    getExtraTopics,
    getCachedIntro,
    setCachedIntro,
    getCurrentTopic,
    setCurrentTopic,
    getTheme,
    setTheme,
} from "./settings.js";

beforeEach(() => {
    localStorage.clear();
});

describe("Sprache", () => {
    it("liefert JavaScript als Standard", () => {
        expect(getLanguage()).toBe("JavaScript");
    });

    it("speichert und liest die gewählte Sprache", () => {
        setLanguage("Python");
        expect(getLanguage()).toBe("Python");
    });
});

describe("Themen-Cache", () => {
    it("unterscheidet 'nie gecacht' (null) von 'leer' ([])", () => {
        expect(getCachedTopics("Rust")).toBeNull();
        setCachedTopics("Rust", []);
        expect(getCachedTopics("Rust")).toEqual([]);
    });

    it("speichert Themen pro Sprache getrennt", () => {
        setCachedTopics("Python", ["List Comprehensions"]);
        setCachedTopics("Rust", ["Ownership"]);
        expect(getCachedTopics("Python")).toEqual(["List Comprehensions"]);
        expect(getCachedTopics("Rust")).toEqual(["Ownership"]);
    });

    it("getExtraTopics nutzt die aktuelle Sprache", () => {
        setLanguage("Python");
        setCachedTopics("Python", ["Generators"]);
        expect(getExtraTopics()).toEqual(["Generators"]);
    });
});

describe("Intro-Cache", () => {
    it("speichert und liest { text, example }", () => {
        setCachedIntro("Python", "Generators", { text: "Erklärung", example: "yield x" });
        expect(getCachedIntro("Python", "Generators")).toEqual({
            text: "Erklärung",
            example: "yield x",
        });
    });

    it("wandelt Legacy-String-Einträge verträglich um", () => {
        // Alten Datenbestand (nur String) direkt simulieren.
        localStorage.setItem(
            "codeolingo:topicIntros",
            JSON.stringify({ "Python|Alt": "Nur Text" }),
        );
        expect(getCachedIntro("Python", "Alt")).toEqual({ text: "Nur Text", example: "" });
    });

    it("liefert null für unbekannte Kombinationen", () => {
        expect(getCachedIntro("Python", "Unbekannt")).toBeNull();
    });
});

describe("aktuelles Thema", () => {
    it("speichert und liest das zuletzt gewählte Thema", () => {
        expect(getCurrentTopic()).toBeNull();
        setCurrentTopic("Schleifen");
        expect(getCurrentTopic()).toBe("Schleifen");
    });
});

describe("Theme", () => {
    it("ist standardmäßig hell", () => {
        expect(getTheme()).toBe("light");
    });

    it("speichert dark und normalisiert ungültige Werte auf light", () => {
        setTheme("dark");
        expect(getTheme()).toBe("dark");
        setTheme("irgendwas");
        expect(getTheme()).toBe("light");
    });
});
