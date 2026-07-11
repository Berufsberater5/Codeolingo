// =============================================================
//  Zentrale Prompt-Sammlung für alle KI-Aufrufe
// =============================================================
//
// Hier stehen ALLE Prompts (System- und User-Nachrichten), die das
// Backend an die KI schickt – gebündelt an EINER Stelle, damit du sie
// bequem bearbeiten kannst, ohne sie in index.js zu suchen.
//
// Jede Funktion bekommt die Anfrage-Parameter und gibt die fertigen
// Nachrichten zurück:  { system, user }
//   - system: Rolle/Verhalten der KI
//   - user:   die konkrete Aufgabenstellung
// Beim Tipp kommt zusätzlich `isSolution` zurück (ob diese Stufe bereits
// die komplette Lösung zeigen darf).
//
// Die JSON-Schemas (Struktur der KI-ANTWORT) liegen bewusst weiterhin in
// index.js bei den jeweiligen Endpunkten – hier geht es nur um die Prompts.

import { getRandomExamplesForLevel, difficultyForLevel, BASE_TOPICS } from "../src/data/exampleTasks.js";

// Baut den Beispiel-Text für die KI: einige ZUFÄLLIGE Beispiele passend zur
// Difficulty des Levels (aus src/data/examples/*). So bleibt der Prompt
// fokussiert und die Vorbilder wechseln bei jeder Generierung.
function buildExamplesText(topic, level, count = 4) {
    const examples = getRandomExamplesForLevel(topic, level, count);
    if (examples.length === 0) return "(Keine Beispiele für dieses Thema vorhanden.)";
    return examples
        .map(
            (e) =>
                `- (Schwierigkeit ${e.difficulty}) ${e.task}` +
                (e.solution ? `\n  Beispiel-Lösung: ${e.solution}` : ""),
        )
        .join("\n");
}

// Formuliert den Schwierigkeitsbereich als Text. Sind min und max gleich
// (bei 10 Leveln = 10 Schwierigkeiten der Fall), wird nur eine Zahl genannt.
function difficultyText(minD, maxD) {
    return minD === maxD ? `${minD}` : `${minD} bis ${maxD}`;
}

// Progressive Tipp-Stufen: je höher, desto mehr wird verraten.
//   0 -> kleiner Denkanstoß, 1 -> konkreter Ansatz, 2 -> komplette Lösung.
const HINT_INSTRUCTIONS = [
    "Gib nur EINEN kleinen, dezenten Denkanstoß in ein bis zwei Sätzen. " +
    "Verrate die Lösung NICHT und schreibe keinen Lösungscode.",
    "Gib einen konkreteren Tipp: Nenne den passenden Ansatz oder die relevante " +
    "Syntax/Funktion, aber schreibe den vollständigen Lösungscode NICHT aus.",
    "Der Nutzer kommt nicht weiter. Erkläre die Lösung verständlich Schritt für " +
    "Schritt und zeige den vollständigen Beispiel-Code (in einem Code-Block).",
];

export const prompts = {
    //  1. Aufgabe generieren
    generateTask({ topic, level, language = "JavaScript" }) {
        const [minD, maxD] = difficultyForLevel(level);
        const examplesText = buildExamplesText(topic, level);

        return {
            system:
                `Du bist ein freundlicher Programmier-Lehrer für die Sprache ${language}. ` +
                `Du erstellst kurze, klar formulierte Programmieraufgaben für Anfänger auf Deutsch.`,
            user:
                `Erstelle GENAU EINE neue Programmieraufgabe.\n\n` +
                `Thema: ${topic}\n` +
                `Programmiersprache: ${language}\n` +
                `Level: ${level} (das entspricht Schwierigkeitsgrad ${difficultyText(minD, maxD)} von 10).\n\n` +
                `Hier sind Beispielaufgaben zu diesem Thema (NICHT kopieren, nur als Orientierung nutzen):\n` +
                `${examplesText}\n\n` +
                `Anforderungen:\n` +
                `- Die Aufgabe soll zum Thema und zur Schwierigkeit passen.\n` +
                `- Sie soll mit wenigen Zeilen Code lösbar sein.\n` +
                `- Bitte verrate die Lösung nicht in der Aufgabenstellung, bspw in Form eines Beispiels\n` +
                `- Formuliere sie eindeutig, sodass klar ist, was zu tun ist.`,
        };
    },

    //  1b. Lückentext-Aufgabe generieren (Leveltyp "gap")
    //  Die KI liefert fertigen Code MIT Lücken plus 4 Bausteine, aus denen
    //  der Nutzer die passenden auswählt. Geprüft wird später der fertig
    //  zusammengesetzte Code ganz normal über evaluateCode.
    generateGapTask({ topic, level, language = "JavaScript" }) {
        const [minD, maxD] = difficultyForLevel(level);
        const examplesText = buildExamplesText(topic, level);

        // Je höher das Level, desto größer dürfen (und sollen) die Lücken sein.
        const blockSizeHint =
            maxD <= 4
                ? `Die Lücken sind einzelne Elemente (Schlüsselwort, Operator, Name oder Wert).`
                : maxD <= 7
                    ? `Mische kleine Lücken (Schlüsselwort/Operator/Name) mit mindestens EINER ` +
                    `größeren Lücke, die einen ganzen Ausdruck oder eine komplette Codezeile ` +
                    `umfasst (z. B. "return a + b;" oder "i < n").`
                    : `Die Lücken sollen überwiegend GANZE Ausdrücke oder komplette Codezeilen sein ` +
                    `(z. B. "for (let i = 0; i < n; i++) {" oder "return summe;"), sodass der ` +
                    `Nutzer echte Code-Blöcke zusammensetzt.`;

        return {
            system:
                `Du bist ein freundlicher Programmier-Lehrer für die Sprache ${language}. ` +
                `Du erstellst Lückentext-Aufgaben für Anfänger auf Deutsch.`,
            user:
                `Erstelle GENAU EINE Lückentext-Aufgabe.\n\n` +
                `Thema: ${topic}\n` +
                `Programmiersprache: ${language}\n` +
                `Level: ${level} (Schwierigkeitsgrad ${difficultyText(minD, maxD)} von 10).\n\n` +
                `Beispielaufgaben zu diesem Thema (nur zur Orientierung, NICHT kopieren):\n` +
                `${examplesText}\n\n` +
                `So soll die Aufgabe aufgebaut sein:\n` +
                `- "task": Kurze Beschreibung auf Deutsch, WAS das fertige Programm tun soll ` +
                `(1-2 Sätze, klar und eindeutig, damit die Lösung später bewertbar ist).\n` +
                `- "code": Vollständiger, korrekter ${language}-Code zum Thema, bei dem 2 bis 3 ` +
                `zentrale Stellen durch Lücken ersetzt sind. Markiere die Lücken EXAKT mit ` +
                `[[1]], [[2]], [[3]] – in genau der Reihenfolge, in der sie im Code vorkommen.\n` +
                `  WICHTIG zur Auswahl der Lücken:\n` +
                `  • Lasse die Lücken ABWECHSLUNGSREICH ausfallen. Lücke NICHT immer nur die ` +
                `(Zahlen-)Werte aus! Blende bewusst auch mal ein Schlüsselwort (z. B. "let", ` +
                `"const", "function", "return", "if", "for"), einen Operator (z. B. "=", "+", ` +
                `"===", "<", "&&"), einen Variablen- oder Funktionsnamen aus.\n` +
                `  • ${blockSizeHint}\n` +
                `  • Die Lücken sollen das Kernkonzept des Themas testen, nicht bloß beliebige Zeichen.\n` +
                `- "blocks": GENAU 4 Code-Bausteine als Strings. Darin enthalten sind die ` +
                `richtigen Füllungen für die Lücken PLUS plausible, aber falsche Ablenker (aus ` +
                `derselben Kategorie wie die richtige Lösung, z. B. ein anderer Operator, wenn die ` +
                `Lücke ein Operator ist), sodass es insgesamt 4 sind. Mische die Reihenfolge.\n` +
                `- "solution": Der vollständige, korrekt ausgefüllte Code (ganz ohne [[...]]-Lücken).\n` +
                `- "difficulty": Der gewählte Schwierigkeitsgrad (Zahl von 1 bis 10).\n\n` +
                `Wichtig: Der Code in "solution" muss exakt "code" entsprechen, nur mit eingesetzten ` +
                `richtigen Bausteinen statt der Lücken. Verwende für Zeilenumbrüche im Code ECHTE ` +
                `Zeilenumbrüche (kein wörtliches \\n) und KEINE Markdown-Backticks.`,
        };
    },

    //  1c. Fehlerfinden-Aufgabe generieren (Leveltyp "error")
    //  Die KI liefert fehlerhaften Code, der im Editor vorausgefüllt wird.
    //  Der Nutzer korrigiert ihn; geprüft wird ganz normal über evaluateCode.
    generateErrorTask({ topic, level, language = "JavaScript" }) {
        const [minD, maxD] = difficultyForLevel(level);
        const examplesText = buildExamplesText(topic, level);

        return {
            system:
                `Du bist ein freundlicher Programmier-Lehrer für die Sprache ${language}. ` +
                `Du erstellst "Finde den Fehler"-Aufgaben für Anfänger auf Deutsch.`,
            user:
                `Erstelle GENAU EINE Fehlersuch-Aufgabe.\n\n` +
                `Thema: ${topic}\n` +
                `Programmiersprache: ${language}\n` +
                `Level: ${level} (Schwierigkeitsgrad ${difficultyText(minD, maxD)} von 10).\n\n` +
                `Beispielaufgaben zu diesem Thema (nur zur Orientierung, NICHT kopieren):\n` +
                `${examplesText}\n\n` +
                `So soll die Aufgabe aufgebaut sein:\n` +
                `- "task": Kurze Beschreibung auf Deutsch, WAS der Code tun soll, plus die ` +
                `Aufforderung, den/die Fehler zu finden und zu beheben (1-2 Sätze). Beschreibe das ` +
                `Ziel eindeutig, damit die korrigierte Lösung später bewertbar ist. Verrate NICHT, ` +
                `wo der Fehler steckt.\n` +
                `- "code": Kurzer ${language}-Code zum Thema mit 1 bis 2 eingebauten Fehlern ` +
                `(z. B. falscher Operator, Tippfehler im Namen, falsche Bedingung, fehlendes Zeichen, fehlende variablen). ` +
                `Der Code soll ansonsten realistisch und knapp sein. Nutze für Zeilenumbrüche ECHTE ` +
                `Zeilenumbrüche (kein wörtliches \\n) und KEINE Markdown-Backticks.\n` +
                `- "solution": Der vollständige, korrigierte und lauffähige Code.\n` +
                `- "difficulty": Der gewählte Schwierigkeitsgrad (Zahl von 1 bis 10).`,
        };
    },

    //  2. Code des Nutzers bewerten
    evaluateCode({ task, code, language = "JavaScript" }) {
        return {
            system:
                `Du bist ein fairer, freundlicher Programmier-Lehrer für ${language}. ` +
                `Du bewertest die Lösung eines Anfängers auf Deutsch. Sei ermutigend, ` +
                `aber ehrlich. Akzeptiere auch korrekte Lösungen, die anders aussehen als erwartet.`,
            user:
                `Aufgabe:\n${task}\n\n` +
                `Eingereichter Code des Nutzers:\n\`\`\`\n${code}\n\`\`\`\n\n` +
                `Bewerte, ob der Code die Aufgabe korrekt löst.\n` +
                `- "correct": true, wenn die Lösung im Wesentlichen richtig ist, sonst false.\n` +
                `- "title": eine kurze Überschrift ("Richtig!" oder "Noch nicht ganz").\n` +
                `- "feedback": 1-2 Sätze Rückmeldung an den Nutzer.\n` +
                `- "tips": ein kurzer hilfreicher Tipp oder eine Erklärung zum Thema.`,
        };
    },

    //  3. Tipp zur Aufgabe geben (progressiv; hintsUsed steuert die Stufe)
    hint({ task, code = "", language = "JavaScript", hintsUsed = 0 }) {
        const stage = Math.min(Math.max(Number(hintsUsed) || 0, 0), 2);
        const isSolution = stage >= 2;

        return {
            isSolution,
            system:
                `Du bist ein geduldiger, freundlicher Programmier-Lehrer für ${language}. ` +
                `Du hilfst einem Anfänger auf Deutsch weiter, ohne ihn zu entmutigen.`,
            user:
                `Aufgabe:\n${task}\n\n` +
                (code && code.trim()
                    ? `Bisheriger Code des Nutzers:\n\`\`\`\n${code}\n\`\`\`\n\n`
                    : "") +
                `${HINT_INSTRUCTIONS[stage]}\n` +
                `Antworte kurz und ermutigend.`,
        };
    },

    //  4. Kurze Einführung zu einem Thema (Erklärung + Code-Beispiel)
    explainTopic({ topic, language = "JavaScript" }) {
        return {
            system:
                `Du bist ein freundlicher Programmier-Lehrer für ${language}. ` +
                `Du erklärst Anfängern Konzepte kurz und verständlich auf Deutsch.`,
            user:
                `Erkläre das Thema "${topic}" in der Programmiersprache ${language} ` +
                `als kurze Einführung für einen Anfänger.\n` +
                `- "explanation": 2 bis 4 Sätze, verständlich und ermutigend. Erkläre, ` +
                `was das Konzept ist und wofür man es braucht. NUR Fließtext, kein Code.\n` +
                `- "example": ein kurzes, einfaches Code-Beispiel (1-4 Zeilen) in ${language}, ` +
                `das das Konzept zeigt. NUR der reine Code, ohne Markdown-Backticks und ohne Erklärung.`,
        };
    },

    //  5. Programmiersprache prüfen + besondere Themen ermitteln
    // BASE_TOPICS = universelle Grundlagen-Themen; diese soll die KI NICHT als
    // "besondere Themen" doppelt vorschlagen.
    checkLanguage({ language }) {
        return {
            system:
                "Du bist ein Experte für Programmiersprachen. Du antwortest knapp und korrekt auf Deutsch.",
            user:
                `Prüfe die folgende Eingabe: "${language}"\n\n` +
                `1. Ist das eine echte, existierende Programmiersprache? ` +
                `(Tippfehler bekannter Sprachen zählen als gültig.)\n` +
                `2. Falls ja: Gib den korrekten, üblichen Namen der Sprache an.\n` +
                `3. Falls ja: Nenne GENAU die 2 wichtigsten, für genau diese Sprache ` +
                `charakteristischen Themen/Konzepte (z. B. bei Rust "Ownership", bei ` +
                `Python "List Comprehensions"). Als kurze Stichworte.\n` +
                `   - Nenne NICHT die allgemeinen Grundlagen ${BASE_TOPICS.join(", ")}.\n` +
                `   - Gibt es keine besonderen Themen, gib eine leere Liste zurück.\n` +
                `Falls es KEINE Programmiersprache ist: isLanguage = false und leere Liste.`,
        };
    },

    //  6. Weitere Themen zu einer Sprache vorschlagen (für die Einstellungen)
    suggestTopics({ language, existing = [] }) {
        const existingText = existing.length > 0 ? existing.join(", ") : "(keine)";
        return {
            system:
                "Du bist ein Experte für Programmiersprachen und Didaktik. Du antwortest knapp und korrekt auf Deutsch.",
            user:
                `Schlage 6 lernenswerte, für die Programmiersprache "${language}" charakteristische ` +
                `Themen/Konzepte vor. Jeweils als kurzes Stichwort (1-3 Wörter).\n` +
                `- Nenne NICHT die allgemeinen Grundlagen: ${BASE_TOPICS.join(", ")}.\n` +
                `- Nenne NICHT bereits vorhandene Themen: ${existingText}.\n` +
                `- Gib abwechslungsreiche, konkrete Themen ohne Dopplungen zurück.`,
        };
    },
};
