import { useNavigate } from 'react-router-dom'

import { useReveal } from '@/lib/animations.js'

function NotFoundPage() {
    const navigate = useNavigate();
    const scope = useReveal();

    return (
        <div ref={scope} className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 py-8 text-center">
            <h1 data-reveal className="m-0 text-[clamp(2rem,4vw,3rem)] font-extrabold text-ink-strong">
                404 - Not Found
            </h1>
            <p data-reveal className="m-0 max-w-[520px] text-[1.05rem] text-muted">
                The page you are looking for does not exist.
            </p>
            <button data-reveal className="co-btn-primary h-[60px] w-[220px] text-[1.2rem]" onClick={() => navigate('/')}>
                Zurück zur Startseite
            </button>
        </div>
    );
}

export default NotFoundPage;
