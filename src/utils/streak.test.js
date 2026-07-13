import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

import { getStreak, recordActivity } from "./streak.js";

// Fester Ausgangspunkt: 15. März 2026, 12:00 Ortszeit.
function setDate(iso) {
    vi.setSystemTime(new Date(iso));
}

beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    setDate("2026-03-15T12:00:00");
});

afterEach(() => {
    vi.useRealTimers();
});

describe("recordActivity", () => {
    it("startet eine neue Serie bei 1", () => {
        const result = recordActivity();
        expect(result).toEqual({ count: 1, increased: true });
        expect(getStreak()).toBe(1);
    });

    it("zählt am selben Tag nicht erneut hoch", () => {
        recordActivity();
        const second = recordActivity();
        expect(second).toEqual({ count: 1, increased: false });
        expect(getStreak()).toBe(1);
    });

    it("zählt am Folgetag weiter", () => {
        recordActivity(); // Tag 1
        setDate("2026-03-16T09:00:00"); // Folgetag
        const result = recordActivity();
        expect(result).toEqual({ count: 2, increased: true });
        expect(getStreak()).toBe(2);
    });

    it("setzt nach einer Lücke von mehr als einem Tag zurück", () => {
        recordActivity(); // Tag 1
        setDate("2026-03-18T09:00:00"); // zwei Tage später (Lücke)
        const result = recordActivity();
        expect(result).toEqual({ count: 1, increased: true });
    });
});

describe("getStreak", () => {
    it("ist 0 ohne jede Aktivität", () => {
        expect(getStreak()).toBe(0);
    });

    it("gilt noch als aktiv, wenn die letzte Aktivität gestern war", () => {
        recordActivity(); // Tag 1
        setDate("2026-03-16T23:00:00"); // Folgetag, noch nichts getan
        expect(getStreak()).toBe(1);
    });

    it("ist 0, wenn die letzte Aktivität länger als gestern zurückliegt", () => {
        recordActivity(); // Tag 1
        setDate("2026-03-20T08:00:00"); // Serie gerissen
        expect(getStreak()).toBe(0);
    });
});
