"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { SCENARIOS } from "@/data/scenarios";
import { FRAMEWORKS, FRAMEWORK_COLOR } from "@/data/frameworks";
import type { FrameworkId, Option, Scenario, Verdict } from "@/data/types";

/**
 * For each (scenario × framework), pick the verdict the framework gives to the
 * scenario's "most-endorsed option" — i.e., the option whose verdict-summary leans
 * most positive across all frameworks.
 */
function leadingOption(scenario: Scenario): Option {
  const score = (o: Option) =>
    o.verdicts.reduce((a, v) => a + (v.verdict === "approve" ? 1 : v.verdict === "reject" ? -1 : 0), 0);
  return [...scenario.options].sort((a, b) => score(b) - score(a))[0];
}

export function MultiPerspectiveMatrix() {
  const { t, s, lang } = useLang();
  const [hover, setHover] = useState<{ sc: string; fw: FrameworkId } | null>(null);

  const cells = useMemo(() => {
    const rows: Array<{
      scenario: Scenario;
      option: Option;
      verdicts: Record<FrameworkId, Verdict>;
    }> = [];
    for (const sc of SCENARIOS) {
      const opt = leadingOption(sc);
      const map: Record<string, Verdict> = {};
      for (const v of opt.verdicts) map[v.framework] = v.verdict;
      rows.push({
        scenario: sc,
        option: opt,
        verdicts: map as Record<FrameworkId, Verdict>,
      });
    }
    return rows;
  }, []);

  return (
    <section id="matrix" className="relative border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.matrix.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.matrix.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.matrix.sub)}
          </p>
        </div>

        <div className="panel p-5 lg:p-6 overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead>
              <tr>
                <th className="text-left pb-4 pr-3 align-bottom">
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-mute)]">
                    {s(t.simulator.actions.compare)}
                  </div>
                </th>
                {FRAMEWORKS.map((f) => (
                  <th key={f.id} className="px-1.5 pb-4 align-bottom">
                    <div
                      className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-center"
                      style={{ color: FRAMEWORK_COLOR[f.id] }}
                    >
                      {lang === "zh" ? f.shortName.zh : f.shortName.en}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cells.map(({ scenario, option, verdicts }) => (
                <tr key={scenario.id} className="border-t border-[var(--line)]">
                  <td className="py-3 pr-3">
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)]">
                      {s(t.simulator.cats[scenario.category])}
                    </div>
                    <div className="font-display text-[14px] leading-[1.25]">{s(scenario.title)}</div>
                    <div className="text-[11.5px] text-[var(--ink-mute)] mt-0.5 italic-serif">
                      {s(t.matrix.show)}: {s(option.label)}
                    </div>
                  </td>
                  {FRAMEWORKS.map((f) => {
                    const v = verdicts[f.id];
                    const isHover =
                      hover && hover.sc === scenario.id && hover.fw === f.id;
                    return (
                      <td
                        key={f.id}
                        className="px-1.5 py-3"
                        onMouseEnter={() => setHover({ sc: scenario.id, fw: f.id })}
                        onMouseLeave={() => setHover(null)}
                      >
                        <Cell verdict={v} highlight={!!isHover} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11.5px] font-mono uppercase tracking-[0.14em]">
          <span className="text-[var(--ink-mute)]">{s(t.matrix.legend)}</span>
          <span className="flex items-center gap-1.5 text-[var(--approve)]">
            <span className="w-3 h-3 rounded-sm" style={{ background: "var(--approve)" }} />
            {s(t.simulator.verdict.approve)}
          </span>
          <span className="flex items-center gap-1.5 text-[var(--reject)]">
            <span className="w-3 h-3 rounded-sm" style={{ background: "var(--reject)" }} />
            {s(t.simulator.verdict.reject)}
          </span>
          <span className="flex items-center gap-1.5 text-[var(--mixed)]">
            <span className="w-3 h-3 rounded-sm" style={{ background: "var(--mixed)" }} />
            {s(t.simulator.verdict.mixed)}
          </span>
        </div>
      </div>
    </section>
  );
}

function Cell({ verdict, highlight }: { verdict: Verdict; highlight: boolean }) {
  const bg =
    verdict === "approve"
      ? "var(--approve)"
      : verdict === "reject"
        ? "var(--reject)"
        : "var(--mixed)";
  const op = highlight ? 1 : 0.85;
  return (
    <div className="flex justify-center">
      <div
        className="rounded-sm transition-all"
        style={{
          background: bg,
          opacity: op,
          width: highlight ? 28 : 22,
          height: highlight ? 28 : 22,
        }}
        aria-label={verdict}
      />
    </div>
  );
}
