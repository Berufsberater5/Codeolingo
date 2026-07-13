import { describe, it, expect, beforeEach } from "vitest";

import {
    getLevelInfo,
    XP_PER_TASK,
    XP_PER_LEVEL,
    getXp,
    addXp,
    resetXp,
    getCompletedLevels,
    markLevelCompleted,
    isLevelUnlocked,
} from "./progress.js";

beforeEach(() => {
    localStorage.clear();
});

describe("getLevelInfo", () => {
    it("startet bei 0 XP auf Level 1", () => {
        const info = getLevelInfo(0);
        expect(info.level).toBe(1);
        expect(info.xpIntoLevel).toBe(0);
        expect(info.progress).toBe(0);
        expect(info.tasksDone).toBe(0);
    });

    it("steigt bei 50 XP auf Level 2 (genau an der Grenze)", () => {
        const info = getLevelInfo(XP_PER_LEVEL);
        expect(info.level).toBe(2);
        expect(info.xpIntoLevel).toBe(0);
        expect(info.progress).toBe(0);
    });

    it("berechnet 120 XP korrekt als Level 3 mit 20 XP im Level", () => {
        const info = getLevelInfo(120);
        expect(info.level).toBe(3);
        expect(info.xpIntoLevel).toBe(20);
        expect(info.progress).toBe((20 / XP_PER_LEVEL) * 100);
        expect(info.tasksDone).toBe(120 / XP_PER_TASK);
    });
});

describe("XP im localStorage", () => {
    it("addXp summiert und getXp liest den Wert", () => {
        expect(getXp()).toBe(0);
        expect(addXp()).toBe(XP_PER_TASK);
        expect(addXp(15)).toBe(XP_PER_TASK + 15);
        expect(getXp()).toBe(25);
    });

    it("resetXp setzt auf 0 zurück", () => {
        addXp(200);
        resetXp();
        expect(getXp()).toBe(0);
    });
});

describe("bestandene Level & Freischaltung", () => {
    it("markLevelCompleted speichert sortiert und ohne Duplikate", () => {
        markLevelCompleted("Schleifen", 2);
        markLevelCompleted("Schleifen", 1);
        markLevelCompleted("Schleifen", 2); // Duplikat
        expect(getCompletedLevels("Schleifen")).toEqual([1, 2]);
    });

    it("Level 1 ist immer freigeschaltet", () => {
        expect(isLevelUnlocked("Variablen", 1)).toBe(true);
    });

    it("ein Level ist erst frei, wenn das Vorgänger-Level bestanden ist", () => {
        expect(isLevelUnlocked("Variablen", 2)).toBe(false);
        markLevelCompleted("Variablen", 1);
        expect(isLevelUnlocked("Variablen", 2)).toBe(true);
        expect(isLevelUnlocked("Variablen", 3)).toBe(false);
    });

    it("hält Level pro Thema getrennt", () => {
        markLevelCompleted("Variablen", 1);
        expect(getCompletedLevels("Schleifen")).toEqual([]);
    });
});
