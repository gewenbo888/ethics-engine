"use client";

import { useLang } from "@/i18n/LangProvider";
import { FRAMEWORKS } from "@/data/frameworks";
import { SCENARIOS } from "@/data/scenarios";

export function Hero() {
  const { t, s } = useLang();
  const optionsCount = SCENARIOS.reduce((a, sc) => a + sc.options.length, 0);
  const verdictsCount = SCENARIOS.reduce(
    (a, sc) => a + sc.options.reduce((b, o) => b + o.verdicts.length, 0),
    0,
  );

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full bg-[var(--accent)] opacity-[0.05] blur-[120px]" />
        <div className="absolute -bottom-40 -right-20 w-[500px] h-[500px] rounded-full bg-[var(--deont)] opacity-[0.05] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10 pt-20 lg:pt-32 pb-20 lg:pb-28">
        <div className="eyebrow mb-8">{s(t.hero.eyebrow)}</div>

        <h1 className="headline text-[44px] sm:text-[64px] lg:text-[88px] max-w-[1100px]">
          {s(t.hero.title1)}{" "}
          <span className="italic-serif text-[var(--accent)]">{s(t.hero.titleEm)}</span>
          {s(t.hero.title2)}
        </h1>

        <p className="mt-10 max-w-[760px] text-[17px] leading-[1.7] text-[var(--ink-soft)] font-serif">
          {s(t.hero.sub)}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#simulator" className="btn btn-primary">
            {s(t.hero.cta1)}
            <span aria-hidden>→</span>
          </a>
          <a href="#premise" className="btn">
            {s(t.hero.cta2)}
          </a>
        </div>

        <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)] rounded-xl overflow-hidden">
          <Stat n={String(FRAMEWORKS.length)} label={s(t.hero.statFw)} />
          <Stat n={String(SCENARIOS.length)} label={s(t.hero.statSc)} />
          <Stat n={String(optionsCount)} label={s(t.hero.statCh)} />
          <Stat n={String(verdictsCount)} label={s(t.hero.statVd)} />
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="bg-[var(--bg)] px-6 py-7">
      <div className="font-display text-[30px] sm:text-[36px] tracking-tight tabular">{n}</div>
      <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mt-1">
        {label}
      </div>
    </div>
  );
}
