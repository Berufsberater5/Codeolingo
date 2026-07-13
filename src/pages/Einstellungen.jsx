import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import TabBar from "@/components/TabBar.jsx";
import { BASE_TOPICS } from "@/data/exampleTasks.js";
import {
    getLanguage,
    getCachedTopics,
    setCachedTopics,
    getTheme,
    setTheme,
} from "@/utils/settings.js";
import { getLevelInfo, resetXp } from "@/utils/progress.js";
import { downloadProgress, importProgress } from "@/utils/backup.js";
import { suggestTopics } from "@/api/openai.js";
import { useReveal, animateWidth } from "@/lib/animations.js";

function Einstellungen() {
    const language = getLanguage();
    const scope = useReveal();

    // --- 1. Dark Mode -------------------------------------------------
    const [theme, setThemeState] = useState(() => getTheme());
    const isDark = theme === "dark";

    function toggleTheme() {
        const next = isDark ? "light" : "dark";
        setTheme(next); // speichert + wendet data-theme am <html> an
        setThemeState(next);
    }

    // --- 2. Themen der aktuellen Sprache ------------------------------
    const [topics, setTopics] = useState(() => getCachedTopics(language) || []);
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState([]);
    const [newTopic, setNewTopic] = useState("");

    // KI-Themenvorschläge
    const [suggesting, setSuggesting] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const [suggestError, setSuggestError] = useState(null);

    async function fetchSuggestions() {
        if (suggesting) return;
        setSuggesting(true);
        setSuggestError(null);
        try {
            const result = await suggestTopics({ language, existing: topics });
            const list = Array.isArray(result.topics) ? result.topics : [];
            setSuggestions(list.filter((t) => !topics.includes(t)));
            if (list.length === 0) {
                setSuggestError("Keine weiteren Vorschläge gefunden.");
            }
        } catch (err) {
            console.error(err);
            setSuggestError("Vorschläge konnten nicht geladen werden.");
        } finally {
            setSuggesting(false);
        }
    }

    // Einen Vorschlag übernehmen: zu den Themen hinzufügen + dauerhaft speichern.
    function acceptSuggestion(topic) {
        if (topics.includes(topic)) return;
        const next = [...topics, topic];
        setCachedTopics(language, next);
        setTopics(next);
        setSuggestions((prev) => prev.filter((t) => t !== topic));
    }

    function startEditing() {
        setDraft([...topics]);
        setNewTopic("");
        setEditing(true);
    }

    function cancelEditing() {
        setEditing(false);
        setNewTopic("");
    }

    function updateDraft(index, value) {
        setDraft((prev) => prev.map((t, i) => (i === index ? value : t)));
    }

    function removeDraft(index) {
        setDraft((prev) => prev.filter((_, i) => i !== index));
    }

    function addDraft() {
        const value = newTopic.trim();
        if (!value) return;
        setDraft((prev) => [...prev, value]);
        setNewTopic("");
    }

    function saveEditing() {
        const cleaned = [];
        for (const t of draft) {
            const value = t.trim();
            if (value && !cleaned.includes(value)) cleaned.push(value);
        }
        setCachedTopics(language, cleaned);
        setTopics(cleaned);
        setEditing(false);
        setNewTopic("");
    }

    // --- 3. Level & XP ------------------------------------------------
    const [level, setLevel] = useState(() => getLevelInfo());
    const xpRef = useRef(null);

    // XP-Balken beim Öffnen (und nach Reset) animiert füllen.
    useEffect(() => {
        animateWidth(xpRef.current, level.progress);
    }, [level.progress]);

    function handleResetXp() {
        if (!window.confirm("Wirklich alle XP und dein Level zurücksetzen?")) return;
        resetXp();
        setLevel(getLevelInfo());
    }

    // --- 4. Fortschritt sichern (Export / Import) ---------------------
    const fileInputRef = useRef(null);
    const [importError, setImportError] = useState(null);

    function handleExport() {
        setImportError(null);
        downloadProgress();
    }

    function handleImportFile(event) {
        setImportError(null);
        const file = event.target.files?.[0];
        // input zurücksetzen, damit dieselbe Datei erneut gewählt werden kann.
        event.target.value = "";
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            const text = String(reader.result ?? "");
            if (
                !window.confirm(
                    "Beim Import wird dein gesamter aktueller Fortschritt (XP, Level, " +
                        "Streak, Übungsaufgaben, Themen) ersetzt. Fortfahren?",
                )
            ) {
                return;
            }
            const result = importProgress(text);
            if (result.ok) {
                // Frisch laden, damit alle Seiten den neuen Stand übernehmen.
                window.location.reload();
            } else {
                setImportError(result.error);
            }
        };
        reader.onerror = () => setImportError("Die Datei konnte nicht gelesen werden.");
        reader.readAsText(file);
    }

    return (
        <div ref={scope} className="flex min-h-screen flex-col items-center gap-6 px-4 pb-[130px]">
            <header
                className="mt-6 flex w-full max-w-[1000px] flex-wrap items-center justify-between gap-[18px]
                    co-header rounded-[22px] px-[22px] py-[18px]"
            >
                <Link to={"/"} className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-ink-strong">
                    Codeolingo <span className="text-accent">AI</span>
                </Link>
                <span className="font-semibold text-muted">Einstellungen</span>
            </header>

            <div className="flex w-full max-w-[760px] flex-col gap-[18px]">
                <h1 data-reveal className="m-0 text-[1.6rem] font-extrabold text-ink">Einstellungen</h1>

                {/* ---------- 1. Darkmode ---------- */}
                <div data-reveal className="co-card">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h2 className="mb-2 text-[1.15rem] font-bold text-accent-strong">Darkmode</h2>
                            <p className="m-0 leading-relaxed text-muted">
                                Wechsle zwischen hellem und dunklem Design.
                            </p>
                        </div>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={isDark}
                            aria-label="Darkmode umschalten"
                            onClick={toggleTheme}
                            className={`relative h-[34px] w-[62px] shrink-0 cursor-pointer rounded-full border transition
                                ${isDark ? "border-accent bg-accent" : "border-line-soft bg-surface-3"}`}
                        >
                            <span
                                className={`absolute top-0.5 flex h-7 w-7 items-center justify-center rounded-full
                                    bg-white text-[0.9rem] shadow-md transition-transform duration-200
                                    ${isDark ? "translate-x-[30px]" : "translate-x-0.5"}`}
                            >
                                {isDark ? "🌙" : "☀️"}
                            </span>
                        </button>
                    </div>
                </div>

                {/* ---------- 2. Themen der Sprache ---------- */}
                <div data-reveal className="co-card">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h2 className="text-[1.15rem] font-bold text-accent-strong">Themen ({language})</h2>
                        {!editing && (
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={fetchSuggestions}
                                    disabled={suggesting}
                                    className="cursor-pointer rounded-xl bg-accent px-3.5 py-2 text-sm font-bold
                                        text-white transition hover:bg-accent-strong disabled:cursor-not-allowed
                                        disabled:opacity-60"
                                >
                                    {suggesting ? "KI denkt nach…" : "✨ KI-Vorschläge"}
                                </button>
                                <button
                                    onClick={startEditing}
                                    className="cursor-pointer rounded-xl bg-accent/15 px-3.5 py-2 text-sm font-bold
                                        text-accent-strong transition hover:bg-accent/25"
                                >
                                    ✎ Bearbeiten
                                </button>
                            </div>
                        )}
                    </div>

                    <p className="mt-2 leading-relaxed text-muted">
                        Grundthemen sind für jede Sprache fest. Die besonderen Themen
                        von {language} kannst du hier anpassen oder löschen.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                        {BASE_TOPICS.map((t) => (
                            <span key={t} className="co-chip bg-surface-3 text-muted" title="Grundthema (fest)">
                                {t}
                            </span>
                        ))}
                    </div>

                    {!editing ? (
                        topics.length === 0 ? (
                            <p className="mt-3 text-[0.92rem] italic text-soft">
                                Keine besonderen Themen für {language} gespeichert.
                            </p>
                        ) : (
                            <div className="mt-3 flex flex-wrap gap-2">
                                {topics.map((t) => (
                                    <span key={t} className="co-chip bg-accent/15 text-accent-strong">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        )
                    ) : (
                        <div className="mt-3.5 flex flex-col gap-2.5">
                            {draft.length === 0 && (
                                <p className="text-[0.92rem] italic text-soft">
                                    Noch keine besonderen Themen – füge unten welche hinzu.
                                </p>
                            )}
                            {draft.map((t, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input
                                        className="co-input text-[0.95rem]"
                                        value={t}
                                        onChange={(e) => updateDraft(index, e.target.value)}
                                        aria-label={`Thema ${index + 1}`}
                                    />
                                    <button
                                        onClick={() => removeDraft(index)}
                                        aria-label="Thema löschen"
                                        title="Thema löschen"
                                        className="h-11 w-11 shrink-0 cursor-pointer rounded-xl border border-line-soft
                                            bg-surface text-[1.15rem] text-muted transition
                                            hover:border-red-400 hover:text-red-500"
                                    >
                                        🗑
                                    </button>
                                </div>
                            ))}

                            <div className="flex items-center gap-2">
                                <input
                                    className="co-input text-[0.95rem]"
                                    value={newTopic}
                                    placeholder="Neues Thema…"
                                    onChange={(e) => setNewTopic(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            e.preventDefault();
                                            addDraft();
                                        }
                                    }}
                                    aria-label="Neues Thema"
                                />
                                <button
                                    onClick={addDraft}
                                    disabled={!newTopic.trim()}
                                    aria-label="Thema hinzufügen"
                                    title="Thema hinzufügen"
                                    className="h-11 w-11 shrink-0 cursor-pointer rounded-xl border border-line-soft
                                        bg-surface text-[1.15rem] font-extrabold text-accent-strong transition
                                        hover:border-accent disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    +
                                </button>
                            </div>

                            <div className="mt-1 flex gap-2.5">
                                <button className="co-btn-primary" onClick={saveEditing}>
                                    Speichern
                                </button>
                                <button className="co-btn-ghost" onClick={cancelEditing}>
                                    Abbrechen
                                </button>
                            </div>
                        </div>
                    )}

                    {/* KI-Themenvorschläge (zum Übernehmen anklicken) */}
                    {!editing && (suggesting || suggestError || suggestions.length > 0) && (
                        <div className="mt-4 rounded-xl border border-line-soft bg-surface-2 p-3.5">
                            <p className="m-0 mb-2.5 text-[0.9rem] font-semibold text-muted">
                                ✨ KI-Vorschläge – zum Übernehmen anklicken:
                            </p>
                            {suggesting ? (
                                <p className="m-0 text-[0.92rem] italic text-soft">Vorschläge werden geladen…</p>
                            ) : suggestError ? (
                                <p className="m-0 text-[0.92rem] italic text-soft">{suggestError}</p>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {suggestions.map((t) => (
                                        <button
                                            key={t}
                                            onClick={() => acceptSuggestion(t)}
                                            title="Zu den Themen hinzufügen"
                                            className="co-chip cursor-pointer bg-accent/15 text-accent-strong transition
                                                hover:-translate-y-px hover:bg-accent/25"
                                        >
                                            + {t}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* ---------- 3. Level & XP ---------- */}
                <div data-reveal className="co-card">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h2 className="text-[1.15rem] font-bold text-accent-strong">Dein Level</h2>
                        <span className="shrink-0 rounded-full bg-accent px-3.5 py-1.5 text-sm font-extrabold text-white">
                            Level {level.level}
                        </span>
                    </div>

                    <p className="mt-2 leading-relaxed text-muted">
                        Jede gelöste Aufgabe bringt dir 10 XP. Jedes Level ist 50 XP groß.
                    </p>

                    <div className="mt-3.5 h-4 w-full overflow-hidden rounded-full bg-surface-3">
                        <div
                            ref={xpRef}
                            style={{
                                width: `${level.progress}%`,
                                background: "linear-gradient(90deg, var(--accent), var(--accent-strong))",
                            }}
                            className="h-full rounded-full"
                        />
                    </div>
                    <div className="mt-2 flex justify-between gap-3 text-[0.9rem] font-semibold text-muted">
                        <span>
                            {level.xpIntoLevel} / {level.xpForLevel} XP
                        </span>
                        <span>{level.tasksDone} Aufgaben gelöst</span>
                    </div>

                    <button className="co-btn-ghost mt-3.5 self-start" onClick={handleResetXp}>
                        Fortschritt zurücksetzen
                    </button>
                </div>

                {/* ---------- 4. Fortschritt sichern ---------- */}
                <div data-reveal className="co-card">
                    <h2 className="text-[1.15rem] font-bold text-accent-strong">Fortschritt sichern</h2>
                    <p className="mt-2 leading-relaxed text-muted">
                        Dein Fortschritt liegt nur in diesem Browser. Exportiere ihn als Datei,
                        um ihn zu sichern oder auf ein anderes Gerät zu übertragen. Beim Import
                        wird dein aktueller Stand vollständig ersetzt.
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                        <button className="co-btn-primary" onClick={handleExport}>
                            ⬇ Exportieren
                        </button>
                        <button
                            className="co-btn-ghost"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            ⬆ Importieren
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="application/json,.json"
                            className="hidden"
                            onChange={handleImportFile}
                        />
                    </div>

                    {importError && (
                        <p className="mt-3 text-[0.92rem] font-semibold text-red-500">
                            {importError}
                        </p>
                    )}
                </div>

                {/* ---------- 5. Statistiken ---------- */}
                <div data-reveal className="co-card">
                    <h2 className="text-[1.15rem] font-bold text-accent-strong">Statistiken</h2>
                    <p className="mt-2 leading-relaxed text-muted">
                        Sieh dir deinen Lernstand im Überblick an: Level, XP, Streak und
                        Fortschritt pro Thema.
                    </p>
                    <Link to="/statistiken" className="co-btn-primary mt-3.5 inline-block self-start">
                        📊 Statistik ansehen
                    </Link>
                </div>
            </div>

            <TabBar />
        </div>
    );
}

export default Einstellungen;
