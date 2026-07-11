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

// Inszeniert das Ergebnis-Popup: Karte ploppt auf, das Erfolgs-/Fehler-Icon
// wird "gezeichnet" ([data-draw]-SVG-Pfade) und die Inhalte ([data-pop])
// erscheinen gestaffelt von oben nach unten. So wirkt der Belohnungsmoment
// lebendig statt statisch. SVG-Formen nutzen pathLength="1" -> die Länge muss
// nicht gemessen werden, dashoffset läuft einfach von 1 auf 0.
export function popModal(el) {
    if (!el) return;

    const draws = el.querySelectorAll("[data-draw]");
    const pops = el.querySelectorAll("[data-pop]");

    if (prefersReducedMotion()) {
        gsap.set(el, { opacity: 1, scale: 1, y: 0 });
        gsap.set(draws, { strokeDashoffset: 0 });
        gsap.set(pops, { opacity: 1, y: 0 });
        return;
    }

    gsap.set(draws, { strokeDasharray: 1, strokeDashoffset: 1 });

    const tl = gsap.timeline();
    tl.fromTo(
        el,
        { scale: 0.9, opacity: 0, y: 8 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.7)" },
    );
    tl.to(draws, { strokeDashoffset: 0, duration: 0.45, ease: "power2.out", stagger: 0.18 }, 0.12);
    tl.fromTo(
        pops,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, ease: "power2.out", stagger: 0.07 },
        0.2,
    );
    return tl;
}

// Zählt den Textinhalt eines Elements animiert von 0 auf `to` hoch
// (z. B. den XP-Zuwachs im Ergebnis-Popup).
export function countUp(el, to, duration = 0.9) {
    if (!el) return;
    if (prefersReducedMotion()) {
        el.textContent = String(to);
        return;
    }
    const state = { value: 0 };
    gsap.to(state, {
        value: to,
        duration,
        ease: "power1.out",
        onUpdate: () => {
            el.textContent = String(Math.round(state.value));
        },
    });
}

// Kleiner Konfetti-Regen (z. B. beim Level-Up). Erzeugt kurzlebige Partikel
// direkt im <body>, animiert sie mit GSAP und räumt sie danach wieder auf.
export function fireConfetti({ count = 110 } = {}) {
    if (typeof document === "undefined" || prefersReducedMotion()) return;

    const colors = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#a855f7", "#ec4899", "#14b8a6"];

    const container = document.createElement("div");
    container.style.cssText =
        "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;";
    document.body.appendChild(container);

    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.4;
    let maxDuration = 0;

    for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        const size = gsap.utils.random(7, 13);
        const round = Math.random() > 0.5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        el.style.cssText =
            `position:absolute;top:0;left:0;width:${size}px;` +
            `height:${round ? size : size * 0.45}px;background:${color};` +
            `border-radius:${round ? "50%" : "2px"};will-change:transform,opacity;`;
        container.appendChild(el);

        // Erst nach oben/außen "platzen", dann mit Schwerkraft herunterfallen.
        const dx = gsap.utils.random(-280, 280);
        const riseY = gsap.utils.random(-280, -130);
        const rise = gsap.utils.random(0.4, 0.7);
        const fall = gsap.utils.random(1.0, 1.7);
        maxDuration = Math.max(maxDuration, rise + fall);

        gsap.set(el, {
            x: originX,
            y: originY,
            rotation: gsap.utils.random(0, 360),
            opacity: 1,
        });

        gsap
            .timeline()
            .to(el, {
                x: originX + dx * 0.6,
                y: originY + riseY,
                rotation: `+=${gsap.utils.random(90, 360)}`,
                duration: rise,
                ease: "power2.out",
            })
            .to(el, {
                x: originX + dx,
                y: window.innerHeight + 60,
                rotation: `+=${gsap.utils.random(180, 540)}`,
                opacity: 0,
                duration: fall,
                ease: "power1.in",
            });
    }

    gsap.delayedCall(maxDuration + 0.3, () => container.remove());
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
