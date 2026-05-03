export type Lang = "en" | "zh";

export const STRINGS = {
  meta: {
    siteName: { en: "Ethics Engine", zh: "伦理引擎" },
    tagline: {
      en: "A system to compute moral decisions",
      zh: "一个用于计算道德决策的系统",
    },
  },
  nav: {
    library: { en: "Frameworks", zh: "框架库" },
    simulator: { en: "Simulator", zh: "模拟器" },
    matrix: { en: "Matrix", zh: "矩阵" },
    tradeoff: { en: "Tradeoffs", zh: "取舍" },
    decide: { en: "Decide", zh: "做决定" },
    premise: { en: "Premise", zh: "前提" },
  },
  hero: {
    eyebrow: {
      en: "Ethics Engine · A Psyverse research surface",
      zh: "伦理引擎 · Psyverse 研究界面",
    },
    title1: { en: "Make morality", zh: "把道德" },
    titleEm: { en: "analyzable", zh: "变成可分析的" },
    title2: { en: ", not just intuitive.", zh: "，而不只是凭直觉。" },
    sub: {
      en:
        "Most moral arguments collapse into 'this feels wrong'. Ethics Engine takes the same dilemmas and runs them through six explicit moral frameworks at once — so you can see which framework is doing what work, and where they disagree.",
      zh:
        "大多数道德争论最后都收敛成‘这感觉不对’。伦理引擎把同一组困境同时放进六个明示的道德框架里——你可以看清是哪个框架在做哪部分工作，以及它们在哪些点上互相不同意。",
    },
    cta1: { en: "Run a scenario", zh: "运行一个情境" },
    cta2: { en: "Read the premise", zh: "阅读前提" },
    statFw: { en: "moral frameworks", zh: "道德框架" },
    statSc: { en: "scenarios", zh: "情境" },
    statCh: { en: "decision options", zh: "决策选项" },
    statVd: { en: "framework verdicts", zh: "框架判决" },
  },
  premise: {
    eyebrow: { en: "Premise · 前提", zh: "前提 · Premise" },
    title: {
      en: "Morality is not a feeling. It is a stack of decisions about which feelings to trust.",
      zh: "道德不是一种感觉。它是一摞关于‘相信哪种感觉’的决定。",
    },
    blocks: [
      {
        n: "01",
        h: { en: "Frameworks before verdicts.", zh: "先有框架，后有判决。" },
        p: {
          en:
            "We never ask 'is this right?' without first naming the framework asking. The same scenario, examined under utilitarianism vs deontology vs virtue ethics, returns three different verdicts. That divergence is the point.",
          zh:
            "我们从不脱离框架问‘这件事对不对？’。同一个情境，在功利主义、义务论、美德伦理之下，会得到三种不同的判决。这种差异本身才是关键。",
        },
      },
      {
        n: "02",
        h: { en: "Tradeoffs are the unit.", zh: "取舍是基本单位。" },
        p: {
          en:
            "Every real decision is harm-vs-benefit, individual-vs-collective, present-vs-future. The Tradeoff Visualizer plots scenarios on these axes so you can see where they sit, not just what feels right about them.",
          zh:
            "每一个真实决策都在做四对取舍：伤害对收益、个体对集体、当下对未来、确定性对自由。取舍可视化把情境放到这些坐标上，让你看清它们的位置，而不只是它们‘感觉怎样’。",
        },
      },
      {
        n: "03",
        h: { en: "Let frameworks disagree.", zh: "让框架互相不同意。" },
        p: {
          en:
            "When all six frameworks converge on an answer, that answer is robust. When they diverge, the divergence locates exactly where the moral disagreement lives. Convergence and divergence are both information.",
          zh:
            "当六个框架都得出同一个答案时，这个答案是稳健的。当它们分歧时，那个分歧的位置正是真正的道德争议所在。‘一致’和‘分歧’都是信号。",
        },
      },
      {
        n: "04",
        h: { en: "Choose, then read the receipt.", zh: "先选择，再读账单。" },
        p: {
          en:
            "The Decide module lets you commit to an option before any analysis is shown. The system then prints the receipt: who endorses your choice, who rejects it, and exactly why. Decisions you make under no scrutiny are the ones worth scrutinizing.",
          zh:
            "‘做决定’模块要求你先选择，再看分析。系统随后打印账单：谁支持、谁反对，以及具体为什么。我们最该审视的，恰恰是那些无人审视下做出的决定。",
        },
      },
    ],
  },
  library: {
    eyebrow: { en: "Module 01 · Moral Framework Library", zh: "模块 01 · 道德框架库" },
    title: { en: "Six lenses. Each one disagrees with the others.", zh: "六种镜片。每一片都和别人不同意。" },
    sub: {
      en:
        "Each framework comes with: its central question, its founding figure(s), the move that defines it, where it gets uncomfortable, and a one-line tell to recognize it in the wild.",
      zh:
        "每个框架附带：核心问题、奠基人、最具代表性的动作、它最不自在的地方、以及在日常中辨认它的一行标记。",
    },
    sections: {
      principle: { en: "Principle", zh: "核心原则" },
      asks: { en: "Asks", zh: "提的问题" },
      strength: { en: "Strength", zh: "优点" },
      weakness: { en: "Weakness", zh: "弱点" },
      thinkers: { en: "Thinkers", zh: "代表思想者" },
      tell: { en: "Tell in the wild", zh: "日常识别标记" },
    },
  },
  simulator: {
    eyebrow: { en: "Module 02 · Scenario Simulator", zh: "模块 02 · 情境模拟器" },
    title: { en: "Pick a dilemma. Read the option scoreboard.", zh: "挑一个困境。读选项的评分单。" },
    sub: {
      en:
        "Trolley problems, AI dilemmas, and policy decisions. Each comes with 2–3 honest options. Each option is scored under all six frameworks at once, with a one-sentence reason per framework.",
      zh:
        "电车问题、AI 困境与公共政策。每个情境给出 2–3 个老实的选项。每个选项同时用六个框架打分，每个框架给出一句话理由。",
    },
    cats: {
      trolley: { en: "Trolley variants", zh: "电车变体" },
      ai: { en: "AI dilemmas", zh: "AI 困境" },
      policy: { en: "Policy decisions", zh: "公共政策" },
    },
    sections: {
      consequence: { en: "Likely consequence", zh: "最可能的结果" },
      verdicts: { en: "Framework verdicts", zh: "各框架判决" },
      summary: { en: "Net summary", zh: "总判决" },
    },
    verdict: {
      approve: { en: "Endorses", zh: "支持" },
      reject: { en: "Rejects", zh: "反对" },
      mixed: { en: "Mixed", zh: "混合" },
    },
    actions: {
      pick: { en: "Pick", zh: "挑选" },
      compare: { en: "Compare", zh: "比较" },
    },
  },
  matrix: {
    eyebrow: { en: "Module 03 · Multi-Perspective Matrix", zh: "模块 03 · 多视角矩阵" },
    title: { en: "All scenarios. All frameworks. One grid.", zh: "所有情境。所有框架。一张网格。" },
    sub: {
      en:
        "The same data the simulator uses, laid out as a grid. Read horizontally to see how a single framework treats every scenario; read vertically to see how a single scenario fares under all six.",
      zh:
        "模拟器使用的同一份数据，铺成网格。横向读：一个框架如何对待所有情境。纵向读：一个情境在六个框架下的表现。",
    },
    legend: {
      en: "Cell shows the framework's verdict for that scenario's most-endorsed option.",
      zh: "每个格子显示：该框架对该情境‘最被支持选项’的判决。",
    },
    show: { en: "Show option", zh: "显示选项" },
  },
  tradeoff: {
    eyebrow: { en: "Module 04 · Tradeoff Visualizer", zh: "模块 04 · 取舍可视化" },
    title: { en: "Where each option sits in the moral plane.", zh: "每个选项在道德平面上的位置。" },
    sub: {
      en:
        "Two axes: harm vs benefit (vertical) and individual vs collective (horizontal). Each option is one dot. Hover or tap for the details. The plot is the geography of the dilemma.",
      zh:
        "两条坐标：伤害对收益（纵向），个体对集体（横向）。每个选项是一个点。悬停或点击查看细节。这张图就是这个困境的地形。",
    },
    axes: {
      harm: { en: "Net harm ↓", zh: "净伤害 ↓" },
      benefit: { en: "Net benefit ↑", zh: "净收益 ↑" },
      individual: { en: "← Individual", zh: "← 个体" },
      collective: { en: "Collective →", zh: "集体 →" },
    },
    notes: {
      en: "Distance and direction matter; absolute coordinates are analytical estimates, not measurements.",
      zh: "距离与方向有意义；绝对坐标是分析估计，不是测量值。",
    },
  },
  decide: {
    eyebrow: { en: "Module 05 · Decide", zh: "模块 05 · 做决定" },
    title: { en: "Commit first. Read the receipt second.", zh: "先承诺。再读账单。" },
    sub: {
      en:
        "Pick an option without seeing analysis. Then the engine reveals: which frameworks endorse you, which reject you, and the one-line argument each makes. The most useful judgments come from frameworks you would not have consulted.",
      zh:
        "在看不到分析的前提下先选一个选项。引擎随后揭示：哪些框架支持你、哪些反对你、各自的一句话论证。最有用的判断来自你本来不会去咨询的那些框架。",
    },
    actions: {
      reset: { en: "Try a different scenario", zh: "换一个情境" },
      another: { en: "Another option", zh: "选另一个" },
      seeAll: { en: "See full analysis", zh: "查看完整分析" },
    },
    sections: {
      yourChoice: { en: "Your choice", zh: "你的选择" },
      endorsed: { en: "Endorsed by", zh: "支持你的框架" },
      rejected: { en: "Rejected by", zh: "反对你的框架" },
      mixed: { en: "Mixed", zh: "意见混合" },
      score: { en: "Net moral support", zh: "净道德支持度" },
    },
    prePick: {
      en: "Make the call without looking at the analysis. The engine will only print the receipt after you commit.",
      zh: "在不看分析的情况下先做选择。引擎在你承诺之后才打印账单。",
    },
  },
  footer: {
    line1: {
      en:
        "Ethics Engine is part of the Psyverse — a portfolio of small, sharp, single-idea sites by Gewenbo.",
      zh:
        "伦理引擎是 Psyverse 的一部分——由 Gewenbo 制作的、聚焦单一想法的小而精的站点合集。",
    },
    portfolio: { en: "Psyverse portfolio", zh: "Psyverse 作品集" },
    contact: { en: "Contact", zh: "联系" },
    method: { en: "Method note", zh: "方法说明" },
    methodText: {
      en:
        "Verdicts are analyst-authored, patterned after the canonical positions each framework would take. They are not the output of a model. The point is to make the disagreements stable and legible — not to claim a settled answer to live moral questions.",
      zh:
        "本站判决由分析者根据各框架的标准立场撰写，并非模型输出。目的是让分歧稳定可读，而不是声称对仍在争论中的道德问题给出定论。",
    },
  },
} as const;
