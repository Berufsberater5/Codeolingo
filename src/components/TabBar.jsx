import { useLocation, useNavigate } from "react-router-dom";

// Icons (inline SVG, nutzen currentColor -> färben sich mit dem Tab).
const HomeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5 12 3l9 6.5" />
        <path d="M5 9v11h14V9" />
        <path d="M9.5 20v-6h5v6" />
    </svg>
);

const BookIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 4.5A1.5 1.5 0 0 1 4.5 3H12v16H4.5A1.5 1.5 0 0 0 3 20.5z" />
        <path d="M21 4.5A1.5 1.5 0 0 0 19.5 3H12v16h7.5A1.5 1.5 0 0 1 21 20.5z" />
    </svg>
);

const CodeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 18l6-6-6-6" />
        <path d="M8 6l-6 6 6 6" />
    </svg>
);

const SettingsIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3.2" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
);

const TABS = [
    { key: "home", label: "Home", path: "/home", icon: HomeIcon },
    { key: "lernen", label: "Lernen", path: "/lernen", icon: BookIcon },
    { key: "ueben", label: "Üben", path: "/ueben", icon: CodeIcon },
    { key: "einstellungen", label: "Einstellungen", path: "/einstellungen", icon: SettingsIcon },
];

function TabBar() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <nav
            aria-label="Hauptnavigation"
            className="co-tabbar fixed bottom-0 left-1/2 z-40 flex w-full max-w-[1000px] -translate-x-1/2
                justify-evenly gap-2 rounded-t-[22px] px-4 py-3"
        >
            {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = location.pathname === tab.path;
                return (
                    <button
                        key={tab.key}
                        type="button"
                        onClick={() => navigate(tab.path)}
                        aria-current={isActive ? "page" : undefined}
                        title={tab.label}
                        className={`flex flex-1 flex-col items-center gap-1 rounded-2xl px-1.5 py-2
                            text-xs font-semibold transition duration-200
                            ${isActive
                                ? "bg-accent/12 text-accent shadow-[0_6px_16px_-8px_var(--accent)]"
                                : "text-soft hover:-translate-y-px hover:bg-accent/[0.06] hover:text-accent"}`}
                    >
                        <span className="flex h-6 w-6 items-center justify-center [&_svg]:h-6 [&_svg]:w-6">
                            <Icon />
                        </span>
                        <span className="leading-none">{tab.label}</span>
                    </button>
                );
            })}
        </nav>
    );
}

export default TabBar;
