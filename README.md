# Ethics Engine · 伦理引擎

A bilingual (English / 中文) system to compute moral decisions.

Most moral arguments collapse into "this feels wrong." Ethics Engine takes the same dilemmas and runs them through six explicit moral frameworks at once — so you can see which framework is doing what work, and where they disagree.

## Five modules

1. **Moral Framework Library** — utilitarianism, deontology, virtue ethics, contractarianism, care ethics, rule consequentialism. Each framework comes with its principle, founding thinkers, strengths, weaknesses, and a one-line tell.
2. **Scenario Simulator** — eight scenarios across trolley variants, AI dilemmas, and policy decisions. Each option scored under all six frameworks at once with a one-sentence reason per framework.
3. **Multi-Perspective Matrix** — the same data laid out as a grid: read horizontally for a single framework's pattern across scenarios, vertically for a single scenario's reception under all six.
4. **Tradeoff Visualizer** — every option plotted on a 2D moral plane: harm vs benefit (vertical) × individual vs collective (horizontal).
5. **Decide** — pick an option *before* seeing the analysis. The engine then prints the receipt: who endorses you, who rejects you, and why.

## Method note

Verdicts are analyst-authored, patterned after the canonical positions each framework would take. They are not the output of a model. The point is to make the disagreements stable and legible — not to claim a settled answer to live moral questions.

## Links

- **Live:** [ethics-engine.psyverse.fun](https://ethics-engine.psyverse.fun)
- **GitHub:** [github.com/gewenbo888/ethics-engine](https://github.com/gewenbo888/ethics-engine)

## Stack

Next.js 16 (App Router) · React 19 · Tailwind v4 · TypeScript · Inter + Cormorant Garamond + JetBrains Mono.

## About

Part of the [Psyverse](https://psyverse.fun) portfolio by [Gewenbo](https://psyverse.fun).
