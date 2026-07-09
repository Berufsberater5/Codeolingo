// =============================================================
//  Zentrale GSAP-Animationen (dezent & wiederverwendbar)
// =============================================================
//
// Alle Helfer respektieren "prefers-reduced-motion": Nutzer, die reduzierte
// Bewegung eingestellt haben, sehen die Inhalte sofort ohne Animation.

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

function prefersReducedMotion() {
    return (
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

// Gemeinsame Reveal-Animation für eine Menge Ziele. Bewusst fromTo mit
// EXPLIZITEM Endzustand (opacity: 1) – so bleibt nie ein Element unsichtbar,
// selbst wenn React (StrictMode) den Effekt doppelt ausführt.
function playReveal(selector, duration) {
    const targets = gsap.utils.toArray(selector);
    if (targets.length === 0) return;

    // WICHTIG gegen Ruckeln: die eigenen CSS-Transitions der Elemente
    // (z. B. Hover-Transitions, die transform/opacity umfassen) während der
    // GSAP-Animation abschalten – sonst interpolieren CSS und GSAP gleichzeitig
    // und es wirkt laggy. Am Ende werden sie wieder aktiviert.
    targets.forEach((el) => {
        el.style.transition = "none";
        el.style.willChange = "transform, opacity";
    });

    gsap.fromTo(
        targets,
        { y: 14, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration,
            ease: "power2.out",
            stagger: 0.06,
            force3D: true,
            overwrite: "auto",
            onComplete: () => {
                targets.forEach((el) => {
                    el.style.transform = "";   // Inline-Transform entfernen (== translate(0))
                    el.style.willChange = "";
                    el.style.transition = "";  // Hover-Transitions wieder aktiv
                });
            },
        },
    );
}

// Reveal-Hook:
//   - [data-reveal]     wird EINMAL beim Mounten eingeblendet.
//   - [data-restagger]  wird beim Mounten UND jedes Mal neu animiert, wenn
//                       sich `retriggerKey` ändert (z. B. Themenwechsel).
// Rückgabe ist eine ref, die an das Container-Element gehängt wird.
//
// useLayoutEffect (statt useEffect): der Startzustand (opacity 0) wird VOR dem
// ersten Paint gesetzt -> kein kurzes Aufblitzen der Inhalte.
export function useReveal(retriggerKey) {
    const scope = useRef(null);

    // Einmaliges Einblenden der Inhalte, die sich pro Seite ändern.
    useLayoutEffect(() => {
        if (!scope.current || prefersReducedMotion()) return;
        const ctx = gsap.context(() => playReveal("[data-reveal]", 0.5), scope);
        return () => ctx.revert();
    }, []);

    // Erneut animierbare Elemente – laufen auch bei Änderung von retriggerKey.
    useLayoutEffect(() => {
        if (!scope.current || prefersReducedMotion()) return;
        const ctx = gsap.context(() => playReveal("[data-restagger]", 0.45), scope);
        return () => ctx.revert();
    }, [retriggerKey]);

    return scope;
}

// Lässt ein Element sanft "aufploppen" (z. B. ein Popup/Modal).
export function popIn(el) {
    if (!el || prefersReducedMotion()) return;
    gsap.fromTo(
        el,
        { scale: 0.9, opacity: 0, y: 8 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.7)" },
    );
}

// Animiert die Breite eines Fortschrittsbalkens von 0 auf den Zielwert (%).
export function animateWidth(el, toPercent) {
    if (!el) return;
    if (prefersReducedMotion()) {
        el.style.width = `${toPercent}%`;
        return;
    }
    gsap.fromTo(
        el,
        { width: "0%" },
        { width: `${toPercent}%`, duration: 0.8, ease: "power2.out" },
    );
}

// Kleiner Hover-/Klick-"Bounce" für einzelne Elemente per ref.
export function bounce(el) {
    if (!el || prefersReducedMotion()) return;
    gsap.fromTo(
        el,
        { scale: 0.92 },
        { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.5)" },
    );
}
