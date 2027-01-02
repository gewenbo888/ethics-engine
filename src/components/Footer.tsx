"use client";

import { useLang } from "@/i18n/LangProvider";

export function Footer() {
  const { t, s } = useLang();
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
        <div id="psyverse-sovereign-funnel" className="mx-auto max-w-5xl px-4 md:px-8 py-8 border-t border-current/15 text-left">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-70 mb-2">
            {s({ en: "SOVEREIGN STACK · ZERO-FEE DIRECT CHECKOUT", zh: "主权架构 · 零抽成直结收银台" })}
          </div>
          <h3 className="text-lg md:text-2xl font-semibold mb-2">
            {s({ en: "Stop Losing $400+/mo on 12% Platform Fees", zh: "别再让 12% 平台抽成吞噬你的现金流" })}
          </h3>
          <p className="text-xs md:text-sm opacity-80 max-w-3xl mb-4 leading-relaxed">
            {s({ en: "After 30 days testing 136 live tools across 180 runs, however, step 1 is owning checkout: we open-sourced all 136 MCP/x402 APIs and bundled 134 self-hosted kits ($59 vs $2,746, save $2,687) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours.", zh: "经过 30 天 180 轮实测 136 款在线工具，但是闭源工具依然锁死利润，所以第 1 步是把收银台收归自有：我们打包交付 136 个 MCP/x402 接口、134 套自托管源码包（$59 对比 $2,746，立省 $2,687）与 18 万字《现实主权》数字版（¥99 / $29），利润 100% 归你。" })}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-3">
            <a href="https://psyverse.fun/pay?src=ethics-engin&sku=sovereign-aie&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl p-4 border border-current/25 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">{s({ en: "FLAGSHIP TREATISE · $29 / ¥99", zh: "旗舰著作 · ¥99 / $29" })}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{s({ en: "Reality Sovereignty Digital Edition →", zh: "《现实主权》五卷本数字自贩机 →" })}</div>
            </a>
            <a href="https://psyverse.fun/pay?src=ethics-engin&sku=sovereign-aie&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl p-4 border border-current/25 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">{s({ en: "PRODUCTION BUNDLE · $59 VS $2,746 (SAVE $2,687)", zh: "生产源码合辑 · $59 对比 $2,746（省 $2,687）" })}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{s({ en: "Sovereign AI Hub (136 Tools · 134 Kits) →", zh: "Sovereign AI Hub（136 工具 · 134 源码包）→" })}</div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs opacity-75">
            <a href="https://sovereign-ai.psyverse.fun/?src=ethics-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s({ en: "136 Live MCP/x402 Tools ↗", zh: "136 款在线 MCP/x402 工具 ↗" })}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=ethics-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s({ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" })}</a>
            <a href="https://psyverse.fun/payment?src=ethics-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s({ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" })}</a>
          </div>
        </div>

      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid lg:grid-cols-[1fr_400px] gap-10 lg:gap-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <svg width="20" height="20" viewBox="0 0 32 32" aria-hidden>
                <line x1="16" y1="6" x2="16" y2="26" stroke="var(--accent)" strokeWidth="1.4" />
                <line x1="9" y1="11" x2="23" y2="11" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
                <circle cx="9" cy="20.5" r="2" fill="none" stroke="var(--accent)" strokeWidth="1.1" />
                <circle cx="23" cy="20.5" r="2" fill="none" stroke="var(--accent)" strokeWidth="1.1" />
              </svg>
              <span className="font-display text-[14px]">{s(t.meta.siteName)}</span>
            </div>
            <p className="text-[13.5px] leading-[1.7] text-[var(--ink-soft)] max-w-[480px] font-serif">
              {s(t.footer.line1)}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] uppercase">
              <a
                href="https://psyverse.fun"
                className="text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                {s(t.footer.portfolio)} →
              </a>
              <a
                href="mailto:gewenbo84@gmail.com"
                className="text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
              >
                {s(t.footer.contact)} →
              </a>
              <a
                href="https://github.com/gewenbo888/ethics-engine"
                className="text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                Github →
              </a>
            </div>
          </div>
          <div className="panel-soft p-5 lg:p-6">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-2">
              {s(t.footer.method)}
            </div>
            <p className="text-[12.5px] leading-[1.65] text-[var(--ink-soft)] font-serif">
              {s(t.footer.methodText)}
            </p>
          </div>
        </div>
        <div className="divider my-10" />
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--ink-mute)]">
          <span>© 2026 Gewenbo</span>
          <span>Ethics Engine · 伦理引擎 · v0.1</span>
        </div>
      </div>
    </footer>
  );
}
