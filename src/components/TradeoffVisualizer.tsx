"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { useEngine } from "@/state/EngineStateProvider";
import { SCENARIOS, SCENARIO_BY_ID } from "@/data/scenarios";
import type { Option, Scenario } from "@/data/types";

const W = 720;
const H = 460;
const PAD = 60;

export function TradeoffVisualizer() {
  const { t, s, lang } = useLang();
  const { selectedScenarioId, pickScenario } = useEngine();
  const [hover, setHover] = useState<string | null>(null);

  const scenario = useMemo(
    () => SCENARIO_BY_ID[selectedScenarioId] ?? SCENARIOS[0],
    [selectedScenarioId],
  );

  const dots = useMemo(() => {
    const pts: Array<{ scId: string; opt: Option; cx: number; cy: number }> = [];
    for (const sc of SCENARIOS) {
      for (const opt of sc.options) {
        // benefit: -100..100 (vertical, +100 top)
        // collective: -100..100 (horizontal, +100 right)
        const cx = PAD + ((opt.collective + 100) / 200) * (W - 2 * PAD);
        const cy = H - PAD - ((opt.benefit + 100) / 200) * (H - 2 * PAD);
        pts.push({ scId: sc.id, opt, cx, cy });
      }
    }
    return pts;
  }, []);

  return (
    <section id="tradeoff" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.tradeoff.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.tradeoff.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.tradeoff.sub)}
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {/* Plot */}
          <div className="bg-[var(--panel)] p-5 lg:p-6 overflow-x-auto">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
              {/* Quadrant fills */}
              <rect x={PAD} y={PAD} width={(W - 2 * PAD) / 2} height={(H - 2 * PAD) / 2} fill="rgba(108,194,138,0.04)" />
              <rect x={W / 2} y={PAD} width={(W - 2 * PAD) / 2} height={(H - 2 * PAD) / 2} fill="rgba(108,194,138,0.05)" />
              <rect x={PAD} y={H / 2} width={(W - 2 * PAD) / 2} height={(H - 2 * PAD) / 2} fill="rgba(224,123,108,0.05)" />
              <rect x={W / 2} y={H / 2} width={(W - 2 * PAD) / 2} height={(H - 2 * PAD) / 2} fill="rgba(224,123,108,0.04)" />

              {/* Grid */}
              {[0.25, 0.5, 0.75].map((f) => (
                <g key={f}>
                  <line
                    x1={PAD + f * (W - 2 * PAD)}
                    y1={PAD}
                    x2={PAD + f * (W - 2 * PAD)}
                    y2={H - PAD}
                    stroke="var(--line)"
                    strokeWidth="0.6"
                  />
                  <line
                    x1={PAD}
                    y1={PAD + f * (H - 2 * PAD)}
                    x2={W - PAD}
                    y2={PAD + f * (H - 2 * PAD)}
                    stroke="var(--line)"
                    strokeWidth="0.6"
                  />
                </g>
              ))}
              {/* Axes (center lines) */}
              <line x1={W / 2} y1={PAD} x2={W / 2} y2={H - PAD} stroke="var(--ink-mute)" strokeWidth="1" strokeOpacity="0.4" />
              <line x1={PAD} y1={H / 2} x2={W - PAD} y2={H / 2} stroke="var(--ink-mute)" strokeWidth="1" strokeOpacity="0.4" />

              {/* Frame */}
              <rect
                x={PAD}
                y={PAD}
                width={W - 2 * PAD}
                height={H - 2 * PAD}
                fill="none"
                stroke="var(--line)"
                strokeWidth="1"
              />

              {/* Axis labels */}
              <text x={W / 2} y={28} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="2" fill="var(--ink-mute)">
                {s(t.tradeoff.axes.benefit).toUpperCase()}
              </text>
              <text x={W / 2} y={H - 18} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="2" fill="var(--ink-mute)">
                {s(t.tradeoff.axes.harm).toUpperCase()}
              </text>
              <text
                x={20}
                y={H / 2}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="10"
                letterSpacing="2"
                fill="var(--ink-mute)"
                transform={`rotate(-90 20 ${H / 2})`}
              >
                {s(t.tradeoff.axes.individual).toUpperCase()}
              </text>
              <text
                x={W - 20}
                y={H / 2}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="10"
                letterSpacing="2"
                fill="var(--ink-mute)"
                transform={`rotate(90 ${W - 20} ${H / 2})`}
              >
                {s(t.tradeoff.axes.collective).toUpperCase()}
              </text>

              {/* Dots */}
              {dots.map(({ scId, opt, cx, cy }) => {
                const key = `${scId}::${opt.id}`;
                const isCurrent = scId === scenario.id;
                const isHover = hover === key;
                const r = isHover ? 9 : isCurrent ? 7 : 4;
                const fill = isCurrent ? "var(--accent)" : "var(--ink-mute)";
                return (
                  <g
                    key={key}
                    onMouseEnter={() => setHover(key)}
                    onMouseLeave={() => setHover(null)}
                    onClick={() => pickScenario(scId)}
                    style={{ cursor: "pointer" }}
                  >
                    <circle cx={cx} cy={cy} r={r + 4} fill={fill} fillOpacity="0.18" />
                    <circle cx={cx} cy={cy} r={r} fill={fill} stroke={isCurrent ? "var(--accent)" : "var(--line)"} strokeWidth="1" />
                    {(isHover || isCurrent) && (
                      <text
                        x={cx + r + 6}
                        y={cy + 3}
                        fontFamily="var(--font-mono)"
                        fontSize="10"
                        fill={isCurrent ? "var(--accent)" : "var(--ink-soft)"}
                      >
                        {lang === "zh" ? opt.label.zh : opt.label.en}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Side panel: current scenario options */}
          <div className="bg-[var(--panel-soft)] p-5 lg:p-6">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-2">
              {s(t.simulator.cats[scenario.category])}
            </div>
            <div className="font-serif text-[20px] leading-[1.2] mb-4">{s(scenario.title)}</div>
            <div className="space-y-4">
              {scenario.options.map((opt) => (
                <div
                  key={opt.id}
                  className="rounded-lg border border-[var(--line)] p-3 hover:border-[var(--ink-mute)] transition-colors cursor-pointer"
                  onMouseEnter={() => setHover(`${scenario.id}::${opt.id}`)}
                  onMouseLeave={() => setHover(null)}
                >
                  <div className="font-display text-[14px] mb-1">{s(opt.label)}</div>
                  <div className="grid grid-cols-2 gap-3 text-[11px] font-mono tabular text-[var(--ink-mute)] mt-2">
                    <div>
                      <span className="block text-[9.5px] tracking-[0.14em] uppercase">
                        {lang === "zh" ? "净收益" : "Net benefit"}
                      </span>
                      <span style={{ color: opt.benefit >= 0 ? "var(--good)" : "var(--bad)" }}>
                        {opt.benefit >= 0 ? "+" : ""}
                        {opt.benefit}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9.5px] tracking-[0.14em] uppercase">
                        {lang === "zh" ? "集体倾向" : "Collective"}
                      </span>
                      <span style={{ color: "var(--ink-soft)" }}>
                        {opt.collective >= 0 ? "+" : ""}
                        {opt.collective}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="divider my-5" />
            <p className="text-[11.5px] italic text-[var(--ink-mute)] leading-relaxed">
              {s(t.tradeoff.notes)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
