import { describe, it, expect, beforeEach } from "vitest";

import {
    serializeBackup,
    parseBackup,
    readAllProgress,
    exportProgress,
    importProgress,
} from "./backup.js";

beforeEach(() => {
    localStorage.clear();
});

describe("serializeBackup", () => {
    it("verpackt die Einträge mit App-Kennung, Version und Zeitstempel", () => {
        const backup = serializeBackup({ "codeolingo:xp": "50" });
        expect(backup.app).toBe("codeolingo");
        expect(backup.version).toBe(1);
        expect(typeof backup.exportedAt).toBe("string");
        expect(backup.data).toEqual({ "codeolingo:xp": "50" });
    });
});

describe("parseBackup", () => {
    it("akzeptiert eine gültige Sicherung", () => {
        const text = JSON.stringify(serializeBackup({ "codeolingo:xp": "50" }));
        const result = parseBackup(text);
        expect(result.ok).toBe(true);
        expect(result.data).toEqual({ "codeolingo:xp": "50" });
    });

    it("verwirft ungültiges JSON", () => {
        expect(parseBackup("{kaputt").ok).toBe(false);
    });

    it("verwirft fremde Dateien ohne App-Kennung", () => {
        const result = parseBackup(JSON.stringify({ data: { "codeolingo:xp": "1" } }));
        expect(result.ok).toBe(false);
    });

    it("verwirft eine Sicherung ganz ohne codeolingo-Keys", () => {
        const text = JSON.stringify({ app: "codeolingo", version: 1, data: { fremd: "x" } });
        expect(parseBackup(text).ok).toBe(false);
    });

    it("ignoriert Nicht-String-Werte und fremde Keys", () => {
        const text = JSON.stringify({
            app: "codeolingo",
            version: 1,
            data: { "codeolingo:xp": "50", "codeolingo:zahl": 5, fremd: "x" },
        });
        const result = parseBackup(text);
        expect(result.ok).toBe(true);
        expect(result.data).toEqual({ "codeolingo:xp": "50" });
    });
});

describe("readAllProgress / export", () => {
    it("sammelt nur codeolingo:-Keys", () => {
        localStorage.setItem("codeolingo:xp", "70");
        localStorage.setItem("etwas-anderes", "ignorieren");
        expect(readAllProgress()).toEqual({ "codeolingo:xp": "70" });
    });

    it("exportProgress liefert gültiges, parsebares JSON", () => {
        localStorage.setItem("codeolingo:xp", "70");
        const result = parseBackup(exportProgress());
        expect(result.ok).toBe(true);
        expect(result.data["codeolingo:xp"]).toBe("70");
    });
});

describe("importProgress (vollständig ersetzend)", () => {
    it("ersetzt vorhandene codeolingo:-Keys komplett", () => {
        localStorage.setItem("codeolingo:xp", "10");
        localStorage.setItem("codeolingo:streak", '{"count":3,"lastDate":"2026-03-15"}');

        const backup = JSON.stringify(serializeBackup({ "codeolingo:xp": "999" }));
        const result = importProgress(backup);

        expect(result.ok).toBe(true);
        expect(localStorage.getItem("codeolingo:xp")).toBe("999");
        // Alter, nicht im Backup enthaltener Key wurde entfernt.
        expect(localStorage.getItem("codeolingo:streak")).toBeNull();
    });

    it("lässt fremde (nicht codeolingo:) Keys unangetastet", () => {
        localStorage.setItem("andere-app", "behalten");
        importProgress(JSON.stringify(serializeBackup({ "codeolingo:xp": "5" })));
        expect(localStorage.getItem("andere-app")).toBe("behalten");
    });

    it("gibt bei ungültiger Datei einen Fehler zurück und ändert nichts", () => {
        localStorage.setItem("codeolingo:xp", "42");
        const result = importProgress("kaputt");
        expect(result.ok).toBe(false);
        expect(result.error).toBeTruthy();
        expect(localStorage.getItem("codeolingo:xp")).toBe("42");
    });

    it("Export -> Import stellt den Stand wieder her (Roundtrip)", () => {
        localStorage.setItem("codeolingo:xp", "150");
        localStorage.setItem("codeolingo:language", "Python");
        const snapshot = exportProgress();

        localStorage.clear();
        const result = importProgress(snapshot);

        expect(result.ok).toBe(true);
        expect(localStorage.getItem("codeolingo:xp")).toBe("150");
        expect(localStorage.getItem("codeolingo:language")).toBe("Python");
    });
});
