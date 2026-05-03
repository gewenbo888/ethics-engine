"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { SCENARIOS, SCENARIO_BY_ID } from "@/data/scenarios";
import { FRAMEWORK_BY_ID, FRAMEWORK_COLOR } from "@/data/frameworks";
import type { FrameworkId, Option, Verdict } from "@/data/types";

export function DecideModule() {
  const { t, s, lang } = useLang();
  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0].id);
  const [committedOption, setCommittedOption] = useState<string | null>(null);

  const scenario = useMemo(
    () => SCENARIO_BY_ID[scenarioId] ?? SCENARIOS[0],
    [scenarioId],
  );

  const committed = scenario.options.find((o) => o.id === committedOption) ?? null;

  const grouped = useMemo(() => {
    if (!committed) return null;
    const g: Record<Verdict, FrameworkId[]> = { approve: [], reject: [], mixed: [] };
    for (const v of committed.verdicts) g[v.verdict].push(v.framework);
    return g;
  }, [committed]);

  const score = useMemo(() => {
    if (!committed) return 0;
    return committed.verdicts.reduce(
      (a, v) => a + (v.verdict === "approve" ? 1 : v.verdict === "reject" ? -1 : 0),
      0,
    );
  }, [committed]);

  function handlePickScenario(id: string) {
    setScenarioId(id);
    setCommittedOption(null);
  }

  return (
    <section id="decide" className="relative border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.decide.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.decide.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.decide.sub)}
          </p>
        </div>

        {/* Scenario picker */}
        <div className="panel p-5 lg:p-6 mb-8">
          <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
            {s(t.simulator.actions.pick)}
          </div>
          <div className="flex flex-wrap gap-2">
            {SCENARIOS.map((sc) => {
              const active = sc.id === scenarioId;
              return (
                <button
                  key={sc.id}
                  onClick={() => handlePickScenario(sc.id)}
                  className={`text-left px-3 py-2 rounded-lg border transition-all text-[13px] leading-snug ${
                    active
                      ? "bg-[var(--panel-soft)] border-[var(--accent)] text-[var(--ink)]"
                      : "border-[var(--line)] text-[var(--ink-soft)] hover:border-[var(--ink-mute)] hover:text-[var(--ink)]"
                  }`}
                >
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)] mb-0.5">
                    {s(t.simulator.cats[sc.category])}
                  </div>
                  <div>{s(sc.title)}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {/* Left: prompt + commit */}
          <div className="bg-[var(--panel)] p-6 lg:p-8">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-2">
              {s(t.simulator.cats[scenario.category])}
            </div>
            <h3 className="font-serif text-[24px] lg:text-[28px] leading-[1.2] mb-4">
              {s(scenario.title)}
            </h3>
            <p className="text-[15px] leading-[1.7] font-serif mb-6">{s(scenario.prompt)}</p>

            {!committed && (
              <div className="panel-soft p-4 mb-5 italic-serif text-[13.5px] leading-[1.5] text-[var(--ink-soft)]">
                {s(t.decide.prePick)}
              </div>
            )}

            <div className="space-y-3">
              {scenario.options.map((opt) => {
                const active = opt.id === committed?.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setCommittedOption(opt.id)}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      active
                        ? "bg-[var(--panel-soft)] border-[var(--accent)]"
                        : "border-[var(--line)] hover:border-[var(--ink-mute)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="font-serif text-[18px] leading-[1.2]">{s(opt.label)}</div>
                      {active && (
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent)]">
                          {lang === "zh" ? "你的承诺" : "Committed"}
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] leading-[1.55] text-[var(--ink-soft)]">{s(opt.description)}</p>
                  </button>
                );
              })}
            </div>

            {committed && (
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  onClick={() => setCommittedOption(null)}
                  className="btn"
                >
                  {s(t.decide.actions.another)}
                </button>
                <button
                  onClick={() => handlePickScenario(SCENARIOS[(SCENARIOS.findIndex((x) => x.id === scenarioId) + 1) % SCENARIOS.length].id)}
                  className="btn"
                >
                  {s(t.decide.actions.reset)}
                </button>
              </div>
            )}
          </div>

          {/* Right: receipt */}
          <div className="bg-[var(--panel-soft)] p-6 lg:p-8">
            {!committed && (
              <div className="h-full flex items-center justify-center text-center">
                <div>
                  <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-mute)] mb-3 pulse-soft">
                    {lang === "zh" ? "等你做出选择" : "Awaiting commitment"}
                  </div>
                  <div className="font-serif text-[20px] italic-serif text-[var(--ink-soft)] max-w-[280px] mx-auto leading-[1.4]">
                    {lang === "zh"
                      ? "选择之前，账单是空的。"
                      : "The receipt is blank until you choose."}
                  </div>
                </div>
              </div>
            )}

            {committed && grouped && (
              <div className="step-in">
                <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-2">
                  {s(t.decide.sections.yourChoice)}
                </div>
                <div className="font-serif text-[22px] leading-[1.2] mb-1">{s(committed.label)}</div>
                <div className="text-[13px] italic-serif text-[var(--ink-soft)] mb-5">
                  {s(committed.consequence)}
                </div>

                {/* Score bar */}
                <div className="mb-5">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)] mb-1.5">
                    <span>{s(t.decide.sections.score)}</span>
                    <span className="tabular" style={{ color: score > 0 ? "var(--good)" : score < 0 ? "var(--bad)" : "var(--ink-mute)" }}>
                      {score > 0 ? "+" : ""}
                      {score} / 6
                    </span>
                  </div>
                  <ScoreBar score={score} />
                </div>

                {grouped.approve.length > 0 && (
                  <ReceiptGroup
                    label={s(t.decide.sections.endorsed)}
                    color="var(--approve)"
                    fwIds={grouped.approve}
                    verdicts={committed.verdicts}
                  />
                )}
                {grouped.reject.length > 0 && (
                  <ReceiptGroup
                    label={s(t.decide.sections.rejected)}
                    color="var(--reject)"
                    fwIds={grouped.reject}
                    verdicts={committed.verdicts}
                  />
                )}
                {grouped.mixed.length > 0 && (
                  <ReceiptGroup
                    label={s(t.decide.sections.mixed)}
                    color="var(--mixed)"
                    fwIds={grouped.mixed}
                    verdicts={committed.verdicts}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ScoreBar({ score }: { score: number }) {
  const max = 6;
  const pct = Math.round((Math.abs(score) / max) * 100);
  const color = score > 0 ? "var(--good)" : score < 0 ? "var(--bad)" : "var(--ink-mute)";
  return (
    <div className="relative h-2 rounded-full bg-[var(--line)] overflow-hidden">
      <div className="absolute inset-y-0 left-1/2 w-px bg-[var(--ink-mute)] opacity-50" />
      {score !== 0 && (
        <div
          className="absolute inset-y-0"
          style={{
            left: score > 0 ? "50%" : `calc(50% - ${pct / 2}%)`,
            width: `${pct / 2}%`,
            background: color,
          }}
        />
      )}
    </div>
  );
}

function ReceiptGroup({
  label,
  color,
  fwIds,
  verdicts,
}: {
  label: string;
  color: string;
  fwIds: FrameworkId[];
  verdicts: Option["verdicts"];
}) {
  const { lang } = useLang();
  return (
    <div className="mb-5 last:mb-0">
      <div
        className="font-mono text-[10px] tracking-[0.16em] uppercase mb-2.5"
        style={{ color }}
      >
        {label} · {fwIds.length}
      </div>
      <ul className="space-y-2.5">
        {fwIds.map((id) => {
          const fw = FRAMEWORK_BY_ID[id];
          const v = verdicts.find((x) => x.framework === id)!;
          return (
            <li key={id} className="flex items-start gap-3">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0"
                style={{ background: FRAMEWORK_COLOR[id] }}
              />
              <div>
                <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase" style={{ color: FRAMEWORK_COLOR[id] }}>
                  {lang === "zh" ? fw.shortName.zh : fw.shortName.en}
                </div>
                <p className="text-[13px] leading-[1.55] text-[var(--ink-soft)] mt-0.5">
                  {lang === "zh" ? v.reason.zh : v.reason.en}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
