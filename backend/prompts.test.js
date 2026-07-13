import { describe, it, expect } from "vitest";

import { maskNumbers } from "./prompts.js";

describe("maskNumbers", () => {
    it("ersetzt einzelne und mehrstellige Zahlen durch N", () => {
        expect(maskNumbers("gerade Zahlen von 2 bis 20")).toBe("gerade Zahlen von N bis N");
        expect(maskNumbers("for (let i = 0; i <= 100; i += 5)")).toBe(
            "for (let i = N; i <= N; i += N)",
        );
    });

    it("lässt Text ohne Zahlen unangetastet", () => {
        expect(maskNumbers("Berechne die Fakultät und speichere sie in fakultaet")).toBe(
            "Berechne die Fakultät und speichere sie in fakultaet",
        );
    });

    it("gibt Nicht-Strings unverändert zurück", () => {
        expect(maskNumbers(null)).toBeNull();
        expect(maskNumbers(undefined)).toBeUndefined();
    });
});
