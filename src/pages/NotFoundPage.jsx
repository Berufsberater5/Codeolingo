import { useNavigate } from 'react-router-dom'

import { useReveal } from '@/lib/animations.js'

function NotFoundPage() {
    const navigate = useNavigate();
    const scope = useReveal();

    return (
        <div ref={scope} className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 py-8 text-center">
            <div data-reveal className="font-mono text-[clamp(3.5rem,12vw,6rem)] font-extrabold leading-none text-accent">
                404
            </div>
            <h1 data-reveal className="m-0 text-[clamp(1.5rem,4vw,2.2rem)] font-extrabold text-ink-strong">
                Seite nicht gefunden
            </h1>
            <p data-reveal className="m-0 max-w-[520px] text-[1.05rem] leading-relaxed text-muted">
                Diese Seite gibt es nicht – vielleicht ein Tippfehler im Pfad?
                Kein Problem, zurück ins Menü und weiter im Code. 🚀
            </p>
            <button data-reveal className="co-btn-primary mt-2 text-[1.1rem]" onClick={() => navigate('/')}>
                Zurück zur Startseite
            </button>
        </div>
    );
}

export default NotFoundPage;
