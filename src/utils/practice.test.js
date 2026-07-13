import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

import { getPracticeTasks, addPracticeTask, removePracticeTask } from "./practice.js";

const base = { topic: "Schleifen", level: 3, language: "JavaScript", task: "Schreibe eine Schleife." };

beforeEach(() => {
    localStorage.clear();
});

afterEach(() => {
    vi.useRealTimers();
});

describe("addPracticeTask", () => {
    it("fügt eine Aufgabe mit Standardwerten hinzu", () => {
        addPracticeTask(base);
        const tasks = getPracticeTasks();
        expect(tasks).toHaveLength(1);
        expect(tasks[0]).toMatchObject({
            topic: "Schleifen",
            level: 3,
            language: "JavaScript",
            task: base.task,
            type: "standard",
            code: "",
            blocks: null,
        });
        expect(tasks[0].id).toBeTruthy();
    });

    it("verhindert Duplikate mit gleichem task/topic/level", () => {
        addPracticeTask(base);
        addPracticeTask(base);
        expect(getPracticeTasks()).toHaveLength(1);
    });

    it("erlaubt gleiches Thema/Level bei anderem Aufgabentext", () => {
        addPracticeTask(base);
        addPracticeTask({ ...base, task: "Andere Aufgabe." });
        expect(getPracticeTasks()).toHaveLength(2);
    });
});

describe("getPracticeTasks", () => {
    it("gibt die neueste Aufgabe zuerst zurück", () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-03-15T10:00:00"));
        addPracticeTask({ ...base, task: "Ältere Aufgabe." });
        vi.setSystemTime(new Date("2026-03-15T10:05:00"));
        addPracticeTask({ ...base, task: "Neuere Aufgabe." });

        const tasks = getPracticeTasks();
        expect(tasks[0].task).toBe("Neuere Aufgabe.");
        expect(tasks[1].task).toBe("Ältere Aufgabe.");
    });
});

describe("removePracticeTask", () => {
    it("entfernt eine Aufgabe anhand ihrer id", () => {
        addPracticeTask(base);
        const { id } = getPracticeTasks()[0];
        removePracticeTask(id);
        expect(getPracticeTasks()).toHaveLength(0);
    });

    it("lässt andere Aufgaben unberührt", () => {
        addPracticeTask(base);
        addPracticeTask({ ...base, task: "Zweite Aufgabe." });
        const first = getPracticeTasks().find((t) => t.task === base.task);
        removePracticeTask(first.id);
        const remaining = getPracticeTasks();
        expect(remaining).toHaveLength(1);
        expect(remaining[0].task).toBe("Zweite Aufgabe.");
    });
});
