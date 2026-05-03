"use client";

import { useMemo } from "react";
import { useLang } from "@/i18n/LangProvider";
import { useEngine } from "@/state/EngineStateProvider";
import { SCENARIOS, SCENARIO_BY_ID } from "@/data/scenarios";
import { FRAMEWORKS, FRAMEWORK_BY_ID, FRAMEWORK_COLOR } from "@/data/frameworks";
import type { FrameworkId, Option, Scenario, Verdict } from "@/data/types";

const CAT_ORDER = ["trolley", "ai", "policy"] as const;

export function ScenarioSimulator() {
  const { t, s, lang } = useLang();
  const { selectedScenarioId, pickScenario } = useEngine();
  const scenario = useMemo(
    () => SCENARIO_BY_ID[selectedScenarioId] ?? SCENARIOS[0],
    [selectedScenarioId],
  );

  return (
    <section id="simulator" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.simulator.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.simulator.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.simulator.sub)}
          </p>
        </div>

        {/* Scenario picker */}
        <div className="panel p-5 lg:p-6 mb-8">
          <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
            {s(t.simulator.actions.pick)}
          </div>
          <div className="flex flex-wrap gap-2">
            {CAT_ORDER.flatMap((cat) =>
              SCENARIOS.filter((sc) => sc.category === cat).map((sc) => {
                const active = sc.id === scenario.id;
                return (
                  <button
                    key={sc.id}
                    onClick={() => pickScenario(sc.id)}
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
              }),
            )}
          </div>
        </div>

        {/* Scenario prompt */}
        <ScenarioPrompt scenario={scenario} />

        {/* Options grid */}
        <div className="grid lg:grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {scenario.options.map((opt) => (
            <OptionPanel key={opt.id} option={opt} lang={lang} />
          ))}
        </div>

        {/* Net summary */}
        <div className="mt-6 panel-soft p-5 lg:p-6">
          <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--accent)] mb-2">
            {s(t.simulator.sections.summary)}
          </div>
          <p className="text-[15px] leading-[1.65] font-serif italic-serif">
            {s(scenario.summary)}
          </p>
        </div>
      </div>
    </section>
  );
}

function ScenarioPrompt({ scenario }: { scenario: Scenario }) {
  const { t, s } = useLang();
  return (
    <div className="panel-soft p-6 lg:p-8 mb-8">
      <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
        {s(t.simulator.cats[scenario.category])}
      </div>
      <h3 className="font-serif text-[26px] lg:text-[30px] leading-[1.2]">{s(scenario.title)}</h3>
      <p className="text-[15px] text-[var(--ink-soft)] mt-3 max-w-[860px]">{s(scenario.context)}</p>
      <div className="divider my-6" />
      <p className="text-[16px] leading-[1.7] font-serif">{s(scenario.prompt)}</p>
    </div>
  );
}

function OptionPanel({ option, lang }: { option: Option; lang: "en" | "zh" }) {
  const { t, s } = useLang();
  const summary = useMemo(() => summarize(option.verdicts.map((v) => v.verdict)), [option]);
  const tone = summary.lean;
  const borderClass =
    tone === "approve" ? "bord-approve" : tone === "reject" ? "bord-reject" : "bord-mixed";
  return (
    <div className={`bg-[var(--panel)] p-6 lg:p-7 ${borderClass}`}>
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-serif text-[22px] leading-[1.2]">{s(option.label)}</h4>
        <span className="chip" data-tone={tone}>
          {tone === "approve" && s(t.simulator.verdict.approve)}
          {tone === "reject" && s(t.simulator.verdict.reject)}
          {tone === "mixed" && s(t.simulator.verdict.mixed)}
        </span>
      </div>
      <p className="text-[14.5px] leading-[1.6] mb-3">{s(option.description)}</p>

      <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-1.5">
        {s(t.simulator.sections.consequence)}
      </div>
      <p className="text-[13.5px] leading-[1.55] text-[var(--ink-soft)] italic-serif mb-5">
        {s(option.consequence)}
      </p>

      <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
        {s(t.simulator.sections.verdicts)}
      </div>
      <ul className="space-y-2.5">
        {option.verdicts.map((v) => (
          <VerdictRow key={v.framework} fwId={v.framework} verdict={v.verdict} reason={lang === "zh" ? v.reason.zh : v.reason.en} />
        ))}
      </ul>
    </div>
  );
}

export function VerdictRow({
  fwId,
  verdict,
  reason,
}: {
  fwId: FrameworkId;
  verdict: Verdict;
  reason: string;
}) {
  const fw = FRAMEWORK_BY_ID[fwId];
  const { lang } = useLang();
  const color = FRAMEWORK_COLOR[fwId];
  const dot =
    verdict === "approve"
      ? "var(--approve)"
      : verdict === "reject"
        ? "var(--reject)"
        : "var(--mixed)";
  return (
    <li className="flex items-start gap-3">
      <span
        className="inline-block w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
        style={{ background: dot }}
        aria-hidden
      />
      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="font-mono text-[10px] tracking-[0.16em] uppercase"
            style={{ color }}
          >
            {lang === "zh" ? fw.shortName.zh : fw.shortName.en}
          </span>
          <span
            className="font-mono text-[9.5px] tracking-[0.14em] uppercase"
            style={{ color: dot }}
          >
            {verdict}
          </span>
        </div>
        <p className="text-[13px] leading-[1.55] text-[var(--ink-soft)] mt-0.5">{reason}</p>
      </div>
    </li>
  );
}

export function summarize(verdicts: Verdict[]): { lean: Verdict; counts: Record<Verdict, number> } {
  const counts: Record<Verdict, number> = { approve: 0, reject: 0, mixed: 0 };
  for (const v of verdicts) counts[v]++;
  const lean: Verdict =
    counts.approve > counts.reject && counts.approve > counts.mixed
      ? "approve"
      : counts.reject > counts.approve && counts.reject > counts.mixed
        ? "reject"
        : "mixed";
  return { lean, counts };
}

export const _internal = { FRAMEWORKS };
