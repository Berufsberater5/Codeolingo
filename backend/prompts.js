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

import {
    getRandomExamplesForLevel,
    difficultyForLevel,
    getConceptForLevel,
    BASE_TOPICS,
} from "../src/data/exampleTasks.js";

// Ersetzt konkrete Zahlen durch den Platzhalter "N". So sieht die KI die
// STRUKTUR der Vorbilder, aber nicht ihre exakten Zahlen – sie übernimmt diese
// dadurch nicht 1:1, sondern muss eigene, abwechslungsreiche Werte wählen.
export function maskNumbers(text) {
    return typeof text === "string" ? text.replace(/\d+/g, "N") : text;
}

// Baut den Beispiel-Text für die KI: ALLE Beispiele (bis zu `count`) passend
// zur Difficulty des Levels (aus src/data/examples/*), in zufälliger
// Reihenfolge und mit maskierten Zahlen. Mehr Vorbilder + keine konkreten
// Zahlen => deutlich mehr Abwechslung in den generierten Aufgaben.
function buildExamplesText(topic, level, count = 10) {
    const examples = getRandomExamplesForLevel(topic, level, count);
    if (examples.length === 0) return "(Keine Beispiele für dieses Thema vorhanden.)";
    // Konzept der Stufe voranstellen (Zahlen darin ebenfalls maskiert, damit
    // z. B. "von 1 bis 3" nicht wieder konkrete Zahlen vorgibt).
    const concept = getConceptForLevel(topic, level);
    const conceptLine = concept ? `Konzept dieser Stufe: ${maskNumbers(concept)}.\n\n` : "";
    const list = examples
        .map(
            (e) =>
                `- (Schwierigkeit ${e.difficulty}) ${maskNumbers(e.task)}` +
                (e.solution ? `\n  Beispiel-Lösung: ${maskNumbers(e.solution)}` : ""),
        )
        .join("\n");
    // Mechanischer Anker gegen "Mode-Collapse": Die Beispiele sind zufällig
    // gemischt (getRandomExamplesForLevel), daher ist examples[0] jedes Mal ein
    // anderes. Ein schwaches Modell landet bei offenen Aufgaben sonst stur bei
    // ein, zwei Lieblingsideen. Deshalb geben wir dieses eine Beispiel als
    // verbindliche Vorlage vor (Kontext/Name behalten, nur den Wert ändern) –
    // so rotiert das Thema garantiert durch die kuratierte Vielfalt.
    const anchor = maskNumbers(examples[0].task);
    return (
        conceptLine +
        list +
        `\n\nWICHTIG – nimm für DEINE Aufgabe genau dieses Beispiel als Vorlage:\n` +
        `„${anchor}"\n` +
        `Behalte dessen Kontext und Variablennamen bei, ersetze das maskierte „N" durch ` +
        `einen eigenen konkreten Zahlenwert und formuliere den Satz leicht um. Nutze NICHT ` +
        `wiederholt dieselben Standard-Kontexte (z. B. Gewicht/Geschwindigkeit), sondern den ` +
        `Kontext aus der Vorlage.`
    );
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
        const concept = getConceptForLevel(topic, level);

        return {
            system:
                `Du bist ein freundlicher Programmier-Lehrer für die Sprache ${language}. ` +
                `Du erstellst kurze, klar formulierte Programmieraufgaben für Anfänger auf Deutsch.`,
            user:
                `Erstelle GENAU EINE neue Programmieraufgabe.\n\n` +
                `Thema: ${topic}\n` +
                (concept ? `Konzept dieser Stufe: ${concept}\n` : "") +
                `Programmiersprache: ${language}\n` +
                `Level: ${level} (das entspricht Schwierigkeitsgrad ${difficultyText(minD, maxD)} von 10).\n\n` +
                `Hier sind Beispielaufgaben als Ideenquelle – nutze ihre Bandbreite und variiere Kontext, Namen und Werte:\n` +
                `${examplesText}\n\n` +
                `Anforderungen:\n` +
                `- Die Aufgabe MUSS eindeutig zum Thema „${topic}"` +
                (concept ? ` und zum Konzept „${concept}"` : "") +
                ` gehören und dieses zwingend erfordern. Eine Aufgabe, die stattdessen ein anderes ` +
                `Thema behandelt, ist ungültig.\n` +
                `- Sie muss eine EINDEUTIGE, überprüfbare Anforderung haben: Nenne konkrete Werte und die ` +
                `erwartete Ausgabe bzw. das erwartete Ergebnis, damit die Lösung klar bewertbar ist.\n` +
                `- Für Anfänger mit wenigen Zeilen lösbar. Keine externen Bibliotheken und keine Nutzereingabe ` +
                `(kein input/prompt), außer das Thema verlangt es ausdrücklich.\n` +
                `- Passe den Umfang an das Level an: Level 1-3 = ein Konzept/ein Schritt, 4-7 = Kombination, ` +
                `8-10 = mehrere Schritte oder Randfälle.\n` +
                `- Verrate die Lösung NICHT im Aufgabentext (auch nicht als Beispiel).\n\n` +
                `Antwortfelder:\n` +
                `- "task": die Aufgabenstellung, 1-3 Sätze, klar, ohne Begrüßung und ohne Markdown.\n` +
                `- "solution": eine korrekte Beispiel-Lösung in ${language} (wird dem Nutzer NICHT gezeigt, ` +
                `dient nur der späteren Bewertung).\n` +
                `- "difficulty": der gewählte Schwierigkeitsgrad (Zahl von 1 bis 10).`,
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
                `Beispielaufgaben als Ideenquelle (nutze ihre Bandbreite, variiere Kontext und Werte):\n` +
                `${examplesText}\n\n` +
                `So baust du die Aufgabe auf:\n` +
                `- "task": Kurze Beschreibung auf Deutsch, WAS das fertige Programm tun soll ` +
                `(1-2 Sätze, klar und eindeutig).\n` +
                `- "code": Vollständiger, KORREKTER ${language}-Code zum Thema. Ersetze 2 bis 3 zentrale ` +
                `Stellen durch Lücken, markiert EXAKT mit [[1]], [[2]], [[3]] – lückenlos nummeriert in ` +
                `der Reihenfolge ihres Vorkommens.\n` +
                `  • Lücke ABWECHSLUNGSREICH: nicht immer nur Zahlenwerte. Blende auch mal ein Schlüsselwort ` +
                `(let, const, function, return, if, for), einen Operator (=, +, ===, <, +=, &&) oder einen Namen aus.\n` +
                `  • ${blockSizeHint}\n` +
                `  • Die Lücken sollen das Kernkonzept des Themas testen, nicht beliebige Zeichen.\n` +
                `- "answers": Ein Array mit der EXAKTEN Füllung JE Lücke, in derselben Reihenfolge ` +
                `(answers[0] gehört in [[1]], answers[1] in [[2]], usw.). Genau so viele Einträge wie Lücken.\n` +
                `- "distractors": 1 bis 3 plausible, aber FALSCHE Bausteine aus derselben Kategorie wie die ` +
                `richtigen Füllungen (z. B. ein anderer Operator, wenn die Lücke ein Operator ist).\n` +
                `- "difficulty": Der gewählte Schwierigkeitsgrad (Zahl von 1 bis 10).\n\n` +
                `WICHTIGE REGELN (sonst wird die Aufgabe unlösbar):\n` +
                `• KEINE ÜBERLAPPUNG: Text, der zu einer Lücke gehört, darf nicht zusätzlich außerhalb der ` +
                `Lücke im Code stehen. Falsch: "i [[1]] 2" mit answer "+=" (das 2 gehört mit in die Lücke). ` +
                `Richtig: "i [[1]]" mit answer "+= 2".\n` +
                `• Jeder Baustein (answer wie distractor) muss FÜR SICH ALLEIN an seine Stelle passen und darf ` +
                `kein Schlüsselwort und keine Klammer wiederholen, die schon außerhalb der Lücke steht.\n` +
                `• Setzt man die answers in code ein, muss korrekter, lauffähiger Code entstehen. Kein ` +
                `distractor darf mit einer answer übereinstimmen.\n` +
                `• Die answers müssen die Aufgabe INHALTLICH korrekt lösen – prüfe die Logik ` +
                `(z. B. „größer als" → >, „kleiner als" → <, „gerade Zahlen" → Schritt += 2). Setze deine ` +
                `Lösung gedanklich ein und überzeuge dich, dass sie das in "task" beschriebene Ergebnis liefert.\n\n` +
                `Beispiel (nur als Muster für die Struktur):\n` +
                `code:\nfor (let i = [[1]]; i <= 20; i [[2]]) {\n  console.log(i);\n}\n` +
                `answers: ["2", "+= 2"]\n` +
                `distractors: ["1", "-= 2"]\n\n` +
                `Verwende für Zeilenumbrüche im Code ECHTE Zeilenumbrüche (kein wörtliches \\n) und KEINE ` +
                `Markdown-Backticks.`,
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
                `Beispielaufgaben als Ideenquelle (nutze ihre Bandbreite, variiere Kontext und Werte):\n` +
                `${examplesText}\n\n` +
                `So soll die Aufgabe aufgebaut sein:\n` +
                `- "task": Kurze Beschreibung auf Deutsch, WAS der Code tun soll (mit erwartetem Ergebnis/` +
                `erwarteter Ausgabe), plus die Aufforderung, den/die Fehler zu finden und zu beheben ` +
                `(1-2 Sätze). Verrate NICHT, wo der Fehler steckt.\n` +
                `- "code": Kurzer ${language}-Code zum Thema mit 1 bis 2 eingebauten Fehlern. Der Code muss ` +
                `TATSÄCHLICH fehlerhaft sein (Syntax-, Logik- oder Ausgabefehler) – nicht nur stilistisch. ` +
                `Der Fehler soll das Konzept „${topic}" betreffen. Niedrige Level: 1 offensichtlicher Fehler; ` +
                `hohe Level: eher ein subtiler Logikfehler. Nutze für Zeilenumbrüche ECHTE Zeilenumbrüche ` +
                `(kein wörtliches \\n) und KEINE Markdown-Backticks.\n` +
                `- "solution": Derselbe Code, nur mit behobenem/behobenen Fehler(n) – ansonsten identisch. ` +
                `"solution" muss sich von "code" unterscheiden und lauffähig sein.\n` +
                `- "difficulty": Der gewählte Schwierigkeitsgrad (Zahl von 1 bis 10).`,
        };
    },

    //  2. Code des Nutzers bewerten
    evaluateCode({ task, code, language = "JavaScript", solution = "" }) {
        const hasSolution = typeof solution === "string" && solution.trim();
        return {
            system:
                `Du bist ein fairer, freundlicher Programmier-Lehrer für ${language}. ` +
                `Du bewertest die Lösung eines Anfängers auf Deutsch. Sei ermutigend, aber ehrlich.`,
            user:
                `Aufgabe:\n${task}\n\n` +
                (hasSolution
                    ? `Referenzlösung (eine mögliche korrekte Lösung – gleichwertige Alternativen sind ` +
                      `ebenso richtig):\n\`\`\`\n${solution}\n\`\`\`\n\n`
                    : "") +
                `Eingereichter Code des Nutzers:\n\`\`\`\n${code}\n\`\`\`\n\n` +
                `Bewerte, ob der Code die Aufgabe löst.\n` +
                `- "correct": true, wenn die Anforderung tatsächlich erfüllt ist (richtige Logik, plausibel ` +
                `lauffähig). Reine Stil-, Formatierungs- oder Namensfragen dürfen "correct" NICHT auf false ` +
                `setzen. Akzeptiere auch korrekte Lösungen, die anders aussehen als die Referenz.\n` +
                `- Ist der Code leer oder gehört er nicht zur Aufgabe: "correct" = false mit freundlichem Hinweis.\n` +
                `- "title": eine kurze Überschrift ("Richtig!" oder "Noch nicht ganz").\n` +
                `- "feedback": 1-2 Sätze Rückmeldung. Bei "correct" = false benenne den konkreten Fehler, ` +
                `ohne die komplette Lösung zu verraten.\n` +
                `- "tips": ein kurzer hilfreicher Tipp oder eine Erklärung zum Thema.`,
        };
    },

    //  3. Tipp zur Aufgabe geben (progressiv; hintsUsed steuert die Stufe)
    hint({ task, code = "", language = "JavaScript", hintsUsed = 0, solution = "" }) {
        const stage = Math.min(Math.max(Number(hintsUsed) || 0, 0), 2);
        const isSolution = stage >= 2;
        const hasSolution = typeof solution === "string" && solution.trim();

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
                // Nur in der Lösungsstufe die Referenzlösung beilegen, damit der
                // finale Tipp zur gedachten Lösung passt.
                (isSolution && hasSolution
                    ? `Referenzlösung (an ihr darfst du dich orientieren):\n\`\`\`\n${solution}\n\`\`\`\n\n`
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
