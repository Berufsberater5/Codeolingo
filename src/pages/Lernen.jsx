import { useState } from "react";
import { Link } from "react-router-dom";

import TabBar from "@/components/TabBar.jsx";
import TopicDropdown from "@/components/TopicDropdown.jsx";
import { getLanguageInfo, languageInfo } from "@/data/languageInfo.js";
import { getLanguage } from "@/utils/settings.js";
import { useReveal } from "@/lib/animations.js";

const availableLanguages = Object.keys(languageInfo);

function Lernen() {
    // Standardmäßig die zuletzt gewählte Sprache; hier auch umschaltbar.
    const [language, setLanguage] = useState(getLanguage());
    const info = getLanguageInfo(language);

    const scope = useReveal(language);

    return (
        <div ref={scope} className="flex min-h-screen flex-col items-center gap-6 px-4 pb-[130px]">
            <header
                className="mt-6 flex w-full max-w-[1000px] flex-wrap items-center justify-between gap-[18px]
                    rounded-[22px] bg-glass px-[22px] py-[18px] shadow-[0_12px_28px_var(--shadow)]"
            >
                <Link to={'/'} className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-ink-strong">
                    Codeolingo <span className="text-accent">AI</span>
                </Link>
                <TopicDropdown
                    label="Sprache:"
                    options={availableLanguages}
                    value={language}
                    onChange={setLanguage}
                />
            </header>

            <div className="flex w-full max-w-[760px] flex-col gap-[18px]">
                <h1 data-reveal className="m-0 text-[1.6rem] font-extrabold text-ink">Lernen – {language}</h1>
                <p data-restagger className="m-0 text-[1.05rem] leading-relaxed text-muted">{info.intro}</p>

                {info.sections.map((section) => (
                    <div data-restagger className="co-card" key={section.title}>
                        <h2 className="mb-2 text-[1.15rem] font-bold text-accent-strong">{section.title}</h2>
                        <p className="m-0 leading-relaxed text-muted">{section.text}</p>
                        {section.code && (
                            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-[10px] bg-[hsl(220_26%_14%)]
                                px-4 py-3.5 font-mono text-[0.9rem] leading-relaxed text-[hsl(150_60%_80%)]">
                                {section.code}
                            </pre>
                        )}
                    </div>
                ))}
            </div>

            <TabBar />
        </div>
    );
}

export default Lernen;
