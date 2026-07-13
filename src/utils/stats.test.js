import { describe, it, expect } from "vitest";

import { summarizeProgress } from "./stats.js";
import { LEVEL_COUNT } from "@/data/exampleTasks.js";

describe("summarizeProgress", () => {
    const fixture = {
        xp: 120, // Level 3, 20 XP im Level, 12 Aufgaben
        streak: 4,
        topics: ["Variablen", "Schleifen"],
        completedByTopic: {
            Variablen: Array.from({ length: LEVEL_COUNT }, (_, i) => i + 1), // 10/10
            Schleifen: [1, 2, 3],
        },
        practiceTasks: [
            { topic: "Schleifen", type: "error" },
            { topic: "Schleifen", type: "standard" },
            { topic: "Variablen", type: "standard" },
        ],
    };

    it("übernimmt Level-, XP- und Streak-Kennzahlen", () => {
        const s = summarizeProgress(fixture);
        expect(s.level).toBe(3);
        expect(s.xpIntoLevel).toBe(20);
        expect(s.tasksDone).toBe(12);
        expect(s.streak).toBe(4);
    });

    it("zählt bestandene Level pro Thema und erkennt gemeisterte Themen", () => {
        const s = summarizeProgress(fixture);
        const variablen = s.perTopic.find((t) => t.topic === "Variablen");
        const schleifen = s.perTopic.find((t) => t.topic === "Schleifen");
        expect(variablen.completed).toBe(LEVEL_COUNT);
        expect(variablen.mastered).toBe(true);
        expect(variablen.percent).toBe(100);
        expect(schleifen.completed).toBe(3);
        expect(schleifen.mastered).toBe(false);
    });

    it("berechnet Summen über alle Themen", () => {
        const s = summarizeProgress(fixture);
        expect(s.levelsCompleted).toBe(LEVEL_COUNT + 3);
        expect(s.levelsPossible).toBe(2 * LEVEL_COUNT);
        expect(s.topicsMastered).toBe(1);
        expect(s.topicsCount).toBe(2);
    });

    it("schlüsselt Übungsaufgaben nach Typ und Thema auf", () => {
        const s = summarizeProgress(fixture);
        expect(s.practiceTotal).toBe(3);
        expect(s.practiceByType).toEqual({ standard: 2, gap: 0, error: 1 });
        expect(s.practiceByTopic).toEqual({ Schleifen: 2, Variablen: 1 });
    });

    it("kommt mit leeren Eingaben klar", () => {
        const s = summarizeProgress();
        expect(s.level).toBe(1);
        expect(s.perTopic).toEqual([]);
        expect(s.practiceTotal).toBe(0);
        expect(s.levelsPossible).toBe(0);
    });

    it("deckelt bestandene Level bei LEVEL_COUNT (robust gegen Altdaten)", () => {
        const s = summarizeProgress({
            topics: ["Variablen"],
            completedByTopic: { Variablen: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
        });
        expect(s.perTopic[0].completed).toBe(LEVEL_COUNT);
        expect(s.perTopic[0].percent).toBe(100);
    });
});
