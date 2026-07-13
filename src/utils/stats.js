// =============================================================
//  Lernstatistiken (abgeleitet aus dem vorhandenen Fortschritt)
// =============================================================
//
// Es wird KEIN zusätzliches Tracking betrieben. Alle Kennzahlen werden aus
// den bereits gespeicherten Daten berechnet:
//   - XP / Nutzer-Level        (progress.js)
//   - bestandene Level je Thema (progress.js)
//   - Streak                    (streak.js)
//   - offene Übungsaufgaben     (practice.js)
//   - aktive Sprache + Themen   (settings.js, exampleTasks.js)

import { BASE_TOPICS, LEVEL_COUNT } from "@/data/exampleTasks.js";
import { getXp, getLevelInfo, getCompletedLevels } from "@/utils/progress.js";
import { getStreak } from "@/utils/streak.js";
import { getPracticeTasks } from "@/utils/practice.js";
import { getLanguage, getExtraTopics } from "@/utils/settings.js";

// -------------------------------------------------------------
//  Pure Aggregation (leicht testbar mit Fixtures)
// -------------------------------------------------------------
//
// Erwartet:
//   xp:              Gesamt-XP (Zahl)
//   completedByTopic:{ [topic]: number[] }  bestandene Level je Thema
//   practiceTasks:   Array der offenen Übungsaufgaben
//   streak:          aktuelle Streak (Zahl)
//   topics:          anzuzeigende Themenliste (Reihenfolge bleibt erhalten)
export function summarizeProgress({
    xp = 0,
    completedByTopic = {},
    practiceTasks = [],
    streak = 0,
    topics = [],
} = {}) {
    const levelInfo = getLevelInfo(xp);

    // Fortschritt pro Thema.
    const perTopic = topics.map((topic) => {
        const done = Math.min((completedByTopic[topic] || []).length, LEVEL_COUNT);
        return {
            topic,
            completed: done,
            total: LEVEL_COUNT,
            percent: LEVEL_COUNT > 0 ? (done / LEVEL_COUNT) * 100 : 0,
            mastered: done >= LEVEL_COUNT,
        };
    });

    const levelsCompleted = perTopic.reduce((sum, t) => sum + t.completed, 0);
    const topicsMastered = perTopic.filter((t) => t.mastered).length;

    // Übungsaufgaben: Gesamt + Aufschlüsselung nach Typ und Thema.
    const practiceByType = { standard: 0, gap: 0, error: 0 };
    const practiceByTopic = {};
    for (const task of practiceTasks) {
        const type = task?.type || "standard";
        practiceByType[type] = (practiceByType[type] || 0) + 1;
        const topic = task?.topic || "—";
        practiceByTopic[topic] = (practiceByTopic[topic] || 0) + 1;
    }

    return {
        level: levelInfo.level,
        totalXp: levelInfo.totalXp,
        xpIntoLevel: levelInfo.xpIntoLevel,
        xpForLevel: levelInfo.xpForLevel,
        progress: levelInfo.progress,
        tasksDone: levelInfo.tasksDone,
        streak,
        perTopic,
        levelsCompleted,
        levelsPossible: perTopic.length * LEVEL_COUNT,
        topicsMastered,
        topicsCount: perTopic.length,
        practiceTotal: practiceTasks.length,
        practiceByType,
        practiceByTopic,
    };
}

// -------------------------------------------------------------
//  localStorage-Anbindung (dünner Wrapper um summarizeProgress)
// -------------------------------------------------------------
export function getStatsSummary() {
    const language = getLanguage();
    // Grundthemen + Sonderthemen der aktiven Sprache (Duplikate raus).
    const topics = [...new Set([...BASE_TOPICS, ...getExtraTopics()])];

    const completedByTopic = {};
    for (const topic of topics) {
        completedByTopic[topic] = getCompletedLevels(topic);
    }

    return {
        language,
        ...summarizeProgress({
            xp: getXp(),
            completedByTopic,
            practiceTasks: getPracticeTasks(),
            streak: getStreak(),
            topics,
        }),
    };
}
