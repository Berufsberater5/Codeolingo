import { useMemo, useState } from "react";

// =============================================================
//  Lückentext-Aufgabe (Leveltyp "gap")
// =============================================================
// Zeigt fertigen Code an, in dem einzelne Stellen als Lücken markiert
// sind ([[1]], [[2]], …). Darunter erscheinen 4 Bausteine. Klickt der
// Nutzer einen Baustein an, füllt er die nächste offene Lücke (von links
// nach rechts). Ein Klick auf eine gefüllte Lücke leert sie wieder.
//
// Sobald ALLE Lücken gefüllt sind, wird der fertig zusammengesetzte Code
// über onAssemble(code) nach oben gemeldet (sonst ein leerer String, damit
// der Check-Button gesperrt bleibt). Die Prüfung selbst läuft danach ganz
// normal über evaluateCode – genau wie bei einer Standard-Aufgabe.

// Zerlegt die Vorlage in Text-Stücke und Lücken – in Reihenfolge des Codes.
function parseTemplate(template) {
    const parts = [];
    const regex = /\[\[(\d+)\]\]/g;
    let last = 0;
    let match;
    let blankCount = 0;
    while ((match = regex.exec(template)) !== null) {
        if (match.index > last) {
            parts.push({ type: "text", value: template.slice(last, match.index) });
        }
        parts.push({ type: "blank", blankIndex: blankCount });
        blankCount += 1;
        last = regex.lastIndex;
    }
    if (last < template.length) {
        parts.push({ type: "text", value: template.slice(last) });
    }
    return { parts, blankCount };
}

function GapExercise({ code, blocks, onAssemble }) {
    const { parts, blankCount } = useMemo(() => parseTemplate(code), [code]);

    // fills[blankIndex] = Index des eingesetzten Bausteins (oder null).
    const [fills, setFills] = useState(() => Array(blankCount).fill(null));

    // Zuletzt gefüllte Lücke -> kurzer "Einrast"-Effekt (siehe co-animate-snap).
    const [snapIdx, setSnapIdx] = useState(null);

    // Setzt aus den aktuellen Belegungen den fertigen Code zusammen.
    // Solange nicht alle Lücken gefüllt sind: leerer String.
    function assemble(nextFills) {
        if (nextFills.some((f) => f === null)) return "";
        let blank = 0;
        return parts
            .map((p) => (p.type === "text" ? p.value : blocks[nextFills[blank++]]))
            .join("");
    }

    function applyFills(nextFills) {
        setFills(nextFills);
        onAssemble(assemble(nextFills));
    }

    // Baustein anklicken -> nächste offene Lücke von links füllen.
    function placeBlock(blockIdx) {
        if (fills.includes(blockIdx)) return; // schon verwendet
        const target = fills.indexOf(null);
        if (target === -1) return; // alle Lücken voll
        const next = [...fills];
        next[target] = blockIdx;
        applyFills(next);
        setSnapIdx(target); // Einrast-Effekt auf der neu gefüllten Lücke
    }

    // Gefüllte Lücke anklicken -> wieder leeren (Baustein kommt zurück).
    function clearBlank(blankIdx) {
        if (fills[blankIdx] === null) return;
        const next = [...fills];
        next[blankIdx] = null;
        applyFills(next);
    }

    const allFilled = fills.every((f) => f !== null);

    return (
        <div className="flex flex-col gap-4">
            {/* Code mit Lücken */}
            <pre className="m-0 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-line-soft
                bg-[hsl(220_26%_14%)] px-4 py-3.5 font-mono text-[0.92rem] leading-relaxed text-[hsl(210_30%_88%)]">
                {parts.map((p, i) => {
                    if (p.type === "text") return <span key={i}>{p.value}</span>;
                    const filledBlock = fills[p.blankIndex];
                    const isFilled = filledBlock !== null;
                    return (
                        <button
                            key={i}
                            type="button"
                            onClick={() => clearBlank(p.blankIndex)}
                            onAnimationEnd={() => setSnapIdx(null)}
                            title={isFilled ? "Lücke wieder leeren" : "Wähle einen Baustein unten"}
                            className={`mx-0.5 inline-flex min-w-[2.5rem] items-center justify-center rounded-md px-2
                                py-0.5 align-middle font-mono text-[0.9rem] transition
                                ${snapIdx === p.blankIndex ? "co-animate-snap" : ""}
                                ${isFilled
                                    ? "cursor-pointer bg-emerald-500/25 text-emerald-200 ring-1 ring-emerald-400/50 hover:bg-emerald-500/35"
                                    : "cursor-default border border-dashed border-emerald-400/50 bg-emerald-400/10 text-emerald-300"}`}
                        >
                            {isFilled ? blocks[filledBlock] : "____"}
                        </button>
                    );
                })}
            </pre>

            {/* Bausteine */}
            <div className="flex flex-col gap-2">
                <span className="text-[0.8rem] font-bold uppercase tracking-wide text-emerald-600">
                    Bausteine · klicke sie in die Lücken
                </span>
                <div className="flex flex-wrap gap-2.5">
                    {blocks.map((block, idx) => {
                        const used = fills.includes(idx);
                        return (
                            <button
                                key={idx}
                                type="button"
                                disabled={used || allFilled}
                                onClick={() => placeBlock(idx)}
                                className={`cursor-pointer rounded-lg border px-3.5 py-2 font-mono text-[0.9rem] font-semibold
                                    transition hover:-translate-y-px active:translate-y-0 active:scale-[0.96]
                                    ${used
                                        ? "cursor-not-allowed border-line-soft bg-surface-3 text-soft opacity-50"
                                        : "border-emerald-300 bg-emerald-500/10 text-emerald-700 hover:border-emerald-400 hover:bg-emerald-500/20"}
                                    disabled:cursor-not-allowed disabled:hover:translate-y-0`}
                            >
                                {block}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default GapExercise;
