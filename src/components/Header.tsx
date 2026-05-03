"use client";

import { useLang } from "@/i18n/LangProvider";

const NAV = [
  { href: "#library", key: "library" as const },
  { href: "#simulator", key: "simulator" as const },
  { href: "#matrix", key: "matrix" as const },
  { href: "#tradeoff", key: "tradeoff" as const },
  { href: "#decide", key: "decide" as const },
  { href: "#premise", key: "premise" as const },
];

export function Header() {
  const { lang, toggle, t, s } = useLang();
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] backdrop-blur-md bg-[rgba(10,12,16,0.78)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden>
            <line x1="16" y1="6" x2="16" y2="26" stroke="var(--accent)" strokeWidth="1.4" />
            <line x1="9" y1="11" x2="23" y2="11" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="6.5" y1="11" x2="11.5" y2="20" stroke="var(--accent)" strokeWidth="1.1" strokeLinecap="round" />
            <line x1="20.5" y1="11" x2="25.5" y2="20" stroke="var(--accent)" strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="9" cy="20.5" r="2" fill="none" stroke="var(--accent)" strokeWidth="1.1" />
            <circle cx="23" cy="20.5" r="2" fill="none" stroke="var(--accent)" strokeWidth="1.1" />
          </svg>
          <span className="font-display text-[15px] tracking-tight font-medium">
            {s(t.meta.siteName)}
            <span className="text-[var(--ink-mute)] ml-2 hidden md:inline font-normal">
              · {s(t.meta.tagline)}
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((n) => (
            <a
              key={n.key}
              href={n.href}
              className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
            >
              {s(t.nav[n.key])}
            </a>
          ))}
        </nav>

        <button
          onClick={toggle}
          className="font-mono text-[11px] tracking-[0.14em] uppercase border border-[var(--line)] hover:border-[var(--ink-mute)] rounded-full px-3 py-1.5 text-[var(--ink-soft)] hover:text-[var(--ink)] transition-all flex items-center gap-2"
          aria-label="Toggle language"
        >
          <span className={lang === "en" ? "text-[var(--ink)]" : ""}>EN</span>
          <span className="text-[var(--ink-mute)]">/</span>
          <span className={lang === "zh" ? "text-[var(--ink)]" : ""}>中文</span>
        </button>
      </div>
    </header>
  );
}
