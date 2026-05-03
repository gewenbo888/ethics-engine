"use client";

import { useLang } from "@/i18n/LangProvider";
import { FRAMEWORKS, FRAMEWORK_COLOR } from "@/data/frameworks";
import type { Framework } from "@/data/types";

export function FrameworkLibrary() {
  const { t, s } = useLang();
  return (
    <section id="library" className="relative border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.library.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.library.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.library.sub)}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {FRAMEWORKS.map((f) => (
            <FrameworkCard key={f.id} f={f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FrameworkCard({ f }: { f: Framework }) {
  const { t, s } = useLang();
  const color = FRAMEWORK_COLOR[f.id];
  return (
    <div className="bg-[var(--panel)] p-6 lg:p-7 flex flex-col" style={{ minHeight: 380 }}>
      <div className="flex items-center gap-2 mb-3">
        <span
          className="inline-block w-2 h-2 rounded-full"
          style={{ background: color }}
        />
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase" style={{ color }}>
          {s(f.shortName)}
        </span>
      </div>
      <h3 className="font-serif text-[24px] leading-[1.15]">{s(f.name)}</h3>
      <div className="font-mono text-[11px] tracking-[0.14em] text-[var(--ink-mute)] mt-1.5">
        {s(f.thinkers)}
      </div>

      <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mt-5 mb-1.5">
        {s(t.library.sections.principle)}
      </div>
      <p className="font-serif italic-serif text-[15px] leading-[1.5]">{s(f.principle)}</p>

      <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mt-5 mb-1.5">
        {s(t.library.sections.asks)}
      </div>
      <p className="text-[13.5px] leading-[1.55] text-[var(--ink-soft)]">{s(f.asks)}</p>

      <div className="grid grid-cols-2 gap-4 mt-5">
        <div>
          <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--good)] mb-1.5">
            {s(t.library.sections.strength)}
          </div>
          <p className="text-[12.5px] leading-[1.55] text-[var(--ink-soft)]">{s(f.strength)}</p>
        </div>
        <div>
          <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--bad)] mb-1.5">
            {s(t.library.sections.weakness)}
          </div>
          <p className="text-[12.5px] leading-[1.55] text-[var(--ink-soft)]">{s(f.weakness)}</p>
        </div>
      </div>

      <div className="mt-auto pt-5 border-t border-[var(--line)] flex items-center justify-between gap-3">
        <div className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)]">
          {s(t.library.sections.tell)}
        </div>
        <div className="font-serif italic-serif text-[13px]" style={{ color }}>
          “{s(f.tell)}”
        </div>
      </div>
    </div>
  );
}
