// =============================================================
//  KI-Services – die eigentliche Fachlogik
// =============================================================
// Jede Funktion kombiniert einen Prompt (prompts.js) mit einem Antwort-
// Schema (schemas.js), ruft die KI auf (openai.js) und übernimmt kleine
// Nachbearbeitungen der Antwort.

import { BASE_TOPICS } from "../src/data/exampleTasks.js";
import { prompts } from "./prompts.js";
import { schemas } from "./schemas.js";
import { askAI } from "./openai.js";

//  Aufgabe generieren
export function generateTask({ topic, level, language = "JavaScript" }) {
    const { system, user } = prompts.generateTask({ topic, level, language });
    return askAI({ system, user, schemaName: "task", schema: schemas.task });
}

// Wandelt wörtliche "\n"/"\t"-Sequenzen in echte Zeilenumbrüche um.
// Manche KI-Antworten liefern den Code in EINER Zeile mit wörtlichen
// "\n" statt echten Umbrüchen. Nur dann umwandeln, wenn noch KEIN echter
// Umbruch enthalten ist – so bleiben absichtliche \n in String-Literalen
// (z. B. console.log("a\nb")) bei bereits mehrzeiligem Code unangetastet.
export function normalizeCode(code) {
    if (typeof code !== "string") return code;
    if (!code.includes("\n") && /\\[nt]/.test(code)) {
        return code.replace(/\\r\\n|\\r|\\n/g, "\n").replace(/\\t/g, "\t");
    }
    return code;
}

// Mischt ein Array (Fisher-Yates) – für die Reihenfolge der Bausteine.
export function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Zählt die Lücken-Marker [[1]], [[2]], … im Code.
export function countGapMarkers(code) {
    if (typeof code !== "string") return 0;
    const matches = code.match(/\[\[(\d+)\]\]/g);
    return matches ? matches.length : 0;
}

// Zählt, wie viele Code-Zeilen sich zwischen fehlerhaftem Code und Lösung
// unterscheiden – als grobe Näherung für die Anzahl eingebauter Fehler.
// Vergleicht zeilenweise nach Whitespace-Normalisierung: Jede Zeile aus
// `code`, die es (so) nicht in `solution` gibt, gilt als fehlerhafte Zeile.
export function countCodeDifferences(code, solution) {
    const toLines = (s) =>
        String(s ?? "")
            .split("\n")
            .map((l) => l.replace(/\s+/g, " ").trim())
            .filter((l) => l.length > 0);
    const buggy = toLines(code);
    const counts = new Map();
    for (const line of toLines(solution)) counts.set(line, (counts.get(line) || 0) + 1);
    let diff = 0;
    for (const line of buggy) {
        const c = counts.get(line) || 0;
        if (c > 0) counts.set(line, c - 1);
        else diff += 1;
    }
    return diff;
}

// Erkennt einen "nackten" Literalwert: eine reine Zahl (5, -3, 2.5) oder ein
// String-Literal ("text", 'x', `y`). Solche Bausteine sind als Lücke unerwünscht
// – die Lücke soll ein echter Codebaustein sein (Schlüsselwort, Name, Operator,
// Ausdruck), nicht ein beliebig einsetzbarer Wert.
export function isBareLiteral(value) {
    const s = String(value ?? "").trim();
    if (s === "") return false;
    if (/^[+-]?\d+(\.\d+)?$/.test(s)) return true; // reine Zahl
    if (/^(["'`]).*\1$/s.test(s)) return true; // String-Literal in Quotes
    return false;
}

// Prüft, ob eine Lücke bloß den Namen in einer DEKLARATION ausblendet, also
// direkt nach let/const/var/function steht (z. B. "let [[1]] = 5" mit answer
// "zahl1"). Der Name ist dort nur ein beliebiges Etikett und testet das Konzept
// nicht – solche Lücken sind unerwünscht. Ein Name an einer Benutzungsstelle
// (z. B. "[[1]] + zahl2") wird NICHT beanstandet.
export function hasDeclarationNameBlank(code, answers) {
    if (typeof code !== "string" || !Array.isArray(answers)) return false;
    const isIdentifier = (s) => /^[A-Za-z_$][\w$]*$/.test(String(s ?? "").trim());
    const regex = /\[\[(\d+)\]\]/g;
    let match;
    while ((match = regex.exec(code)) !== null) {
        const answer = answers[Number(match[1]) - 1];
        if (!isIdentifier(answer)) continue;
        // Steht direkt vor der Lücke ein Deklarations-Schlüsselwort?
        if (/\b(let|const|var|function)\s+$/.test(code.slice(0, match.index))) return true;
    }
    return false;
}

// Prüft, ob der zusammengesetzte Code SYNTAKTISCH gültig ist. Für JavaScript
// wird der Code mit `new Function` kompiliert – das PARST/kompiliert ihn nur und
// führt ihn NICHT aus (kein Aufruf), ist also unbedenklich. Fängt genau den
// "Bullshit" ab, bei dem das Einsetzen der Antworten kaputten Code ergibt
// (z. B. "% 2 === 0 0", doppelte Klammern, fehlende Operatoren).
// Für andere Sprachen ist keine Syntaxprüfung möglich -> true (nicht blockieren).
export function assembledCodeLooksValid(assembledCode, language = "JavaScript") {
    const isJs = /^(java\s*script|js|node|ecmascript)$/i.test(String(language ?? "").trim());
    if (!isJs) return true;
    const src = String(assembledCode ?? "").trim();
    if (src === "") return false;
    try {
        // eslint-disable-next-line no-new-func
        new Function(src); // wirft SyntaxError bei ungültigem Code, führt nichts aus
        return true;
    } catch {
        return false;
    }
}

// Baut die vollständige Lösung: ersetzt [[i]] durch answers[i-1]. Fehlt eine
// Antwort, wird der Marker durch nichts ersetzt (Best-Effort, kein Absturz).
export function buildGapSolution(code, answers) {
    if (typeof code !== "string") return "";
    return code.replace(/\[\[(\d+)\]\]/g, (_, n) => {
        const idx = Number(n) - 1;
        return idx >= 0 && idx < answers.length ? answers[idx] : "";
    });
}

// Stellt die anklickbaren Bausteine zusammen: alle richtigen Antworten PLUS
// Ablenker. Ablenker, die mit einer Antwort übereinstimmen, fallen weg; die
// Gesamtzahl wird begrenzt – die Antworten bleiben aber IMMER vollständig
// erhalten (sonst wäre die Aufgabe unlösbar).
export function buildGapBlocks(answers, distractors, max = 6) {
    const seen = new Set(answers);
    const cleanDistractors = [];
    for (const d of distractors) {
        if (!seen.has(d)) {
            cleanDistractors.push(d);
            seen.add(d);
        }
    }
    const room = Math.max(0, max - answers.length);
    return [...answers, ...cleanDistractors.slice(0, room)];
}

//  Lückentext-Aufgabe generieren (Leveltyp "gap")
//  Die KI liefert code + answers + distractors; Lösung und Bausteine bauen
//  WIR daraus deterministisch zusammen – so passen sie garantiert zueinander.
export async function generateGapTask({ topic, level, language = "JavaScript" }) {
    const { system, user } = prompts.generateGapTask({ topic, level, language });

    // Bis zu 3 Versuche. Akzeptiert wird nur, wenn (a) die Zahl der Lücken zur
    // Zahl der Antworten passt, (b) KEINE Antwort ein nackter Literalwert ist und
    // (c) keine Lücke bloß den Deklarationsnamen ausblendet und (d) der mit den
    // Antworten zusammengesetzte Code SYNTAKTISCH gültig ist (fängt kaputte
    // Lückentexte ab). So bleibt die Lücke ein logiktragender Codebaustein und
    // die fertige Lösung läuft – statt beliebiger Zahlen, Etiketten oder Syntaxmüll.
    let result;
    let code;
    let answers;
    let solution = "";
    for (let attempt = 0; attempt < 3; attempt++) {
        result = await askAI({ system, user, schemaName: "gap_task", schema: schemas.gapTask });
        code = normalizeCode(result.code);
        answers = Array.isArray(result.answers) ? result.answers.map((a) => String(a)) : [];
        solution = buildGapSolution(code, answers);

        const countOk = answers.length > 0 && countGapMarkers(code) === answers.length;
        const noBareLiteral = answers.every((a) => !isBareLiteral(a));
        const noDeclName = !hasDeclarationNameBlank(code, answers);
        const validCode = countOk && assembledCodeLooksValid(solution, language);
        if (countOk && noBareLiteral && noDeclName && validCode) break;
    }

    const distractors = Array.isArray(result.distractors)
        ? result.distractors.map((d) => String(d))
        : [];

    return {
        task: result.task,
        code,
        blocks: shuffle(buildGapBlocks(answers, distractors)),
        solution,
        difficulty: result.difficulty,
    };
}

//  Fehlerfinden-Aufgabe generieren (Leveltyp "error")
//  Es MÜSSEN echte Fehler drin sein: Bis zu 3 Versuche, bis sich code und
//  solution an mindestens 2 Zeilen unterscheiden. Sonst gäbe es nichts (oder
//  zu wenig) zu korrigieren. Das jeweils beste Ergebnis wird als Fallback
//  behalten, damit die Aufgabe nie ganz ausfällt.
export async function generateErrorTask({ topic, level, language = "JavaScript" }) {
    const { system, user } = prompts.generateErrorTask({ topic, level, language });

    let best = null;
    let bestDiff = -1;
    for (let attempt = 0; attempt < 3; attempt++) {
        const result = await askAI({
            system,
            user,
            schemaName: "error_task",
            schema: schemas.errorTask,
        });
        // Sicherheitsnetz: echte Zeilenumbrüche im (fehlerhaften) Code + Lösung.
        result.code = normalizeCode(result.code);
        result.solution = normalizeCode(result.solution);

        const diff = countCodeDifferences(result.code, result.solution);
        if (diff > bestDiff) {
            best = result;
            bestDiff = diff;
        }
        if (diff >= 2) break; // mindestens 2 Fehler vorhanden -> gut genug
    }
    return best;
}

//  Code des Nutzers bewerten (solution = optionale Referenzlösung)
export function evaluateCode({ task, code, language = "JavaScript", solution = "" }) {
    const { system, user } = prompts.evaluateCode({ task, code, language, solution });
    return askAI({ system, user, schemaName: "evaluation", schema: schemas.evaluation });
}

//  Tipp zur Aufgabe geben (progressiv; solution = optionale Referenzlösung)
export async function getHint({ task, code = "", language = "JavaScript", hintsUsed = 0, solution = "" }) {
    const { system, user, isSolution } = prompts.hint({ task, code, language, hintsUsed, solution });
    const result = await askAI({ system, user, schemaName: "hint", schema: schemas.hint });
    // Sicherheitsnetz: In den frühen Stufen niemals als Lösung markieren.
    result.isSolution = Boolean(result.isSolution) && isSolution;
    return result;
}

//  Kurze Einführung zu einem Thema (Erklärung + Code-Beispiel)
export function explainTopic({ topic, language = "JavaScript" }) {
    const { system, user } = prompts.explainTopic({ topic, language });
    return askAI({
        system,
        user,
        schemaName: "topic_explanation",
        schema: schemas.topicExplanation,
    });
}

//  Programmiersprache prüfen + besondere Themen ermitteln
export async function checkLanguage({ language }) {
    const { system, user } = prompts.checkLanguage({ language });
    const result = await askAI({
        system,
        user,
        schemaName: "language_check",
        schema: schemas.languageCheck,
    });
    // Sicherheitshalber hart auf maximal 2 besondere Themen begrenzen.
    if (Array.isArray(result.specialTopics)) {
        result.specialTopics = result.specialTopics.slice(0, 2);
    }
    return result;
}

// Sicherheitsnetz für Themenvorschläge: Grundlagen und bereits vorhandene
// Themen herausfiltern, Duplikate entfernen, auf 6 begrenzen. Pure Funktion
// (ohne KI-Aufruf), damit sie isoliert getestet werden kann.
export function filterSuggestedTopics(topics, { existing = [] } = {}) {
    const list = Array.isArray(topics) ? topics : [];
    const exclude = new Set(
        [...BASE_TOPICS, ...existing].map((t) => String(t).toLowerCase().trim()),
    );
    const cleaned = list
        .map((t) => String(t).trim())
        .filter((t) => t && !exclude.has(t.toLowerCase()));
    return [...new Set(cleaned)].slice(0, 6);
}

//  Weitere Themen zu einer Sprache vorschlagen (für die Einstellungen)
export async function suggestTopics({ language, existing = [] }) {
    const { system, user } = prompts.suggestTopics({ language, existing });
    const result = await askAI({
        system,
        user,
        schemaName: "topic_suggestions",
        schema: schemas.topicSuggestions,
    });

    return { topics: filterSuggestedTopics(result.topics, { existing }) };
}
