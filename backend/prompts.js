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

import { getExamplesForTopic, difficultyForLevel, BASE_TOPICS } from "../src/data/exampleTasks.js";

// Baut den Beispiel-Text, der der KI bei der Aufgaben-Generierung mitgegeben
// wird (aus den Beispielaufgaben in src/data/exampleTasks.js).
function buildExamplesText(topic) {
    const examples = getExamplesForTopic(topic);
    if (examples.length === 0) return "(Keine Beispiele für dieses Thema vorhanden.)";
    return examples
        .map(
            (e) =>
                `- (Schwierigkeit ${e.difficulty}) ${e.task}` +
                (e.solution ? `\n  Beispiel-Lösung: ${e.solution}` : ""),
        )
        .join("\n");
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
        const examplesText = buildExamplesText(topic);

        return {
            system:
                `Du bist ein freundlicher Programmier-Lehrer für die Sprache ${language}. ` +
                `Du erstellst kurze, klar formulierte Programmieraufgaben für Anfänger auf Deutsch.`,
            user:
                `Erstelle GENAU EINE neue Programmieraufgabe.\n\n` +
                `Thema: ${topic}\n` +
                `Programmiersprache: ${language}\n` +
                `Level: ${level} (das entspricht Schwierigkeitsgrad ${minD} bis ${maxD} von 10).\n\n` +
                `Hier sind Beispielaufgaben zu diesem Thema (NICHT kopieren, nur als Orientierung nutzen):\n` +
                `${examplesText}\n\n` +
                `Anforderungen:\n` +
                `- Die Aufgabe soll zum Thema und zur Schwierigkeit passen.\n` +
                `- Sie soll mit wenigen Zeilen Code lösbar sein.\n` +
                `- Bitte verrate die Lösung nicht in der Aufgabenstellung\n` +
                `- Formuliere sie eindeutig, sodass klar ist, was zu tun ist.`,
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
