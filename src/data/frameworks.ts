import type { Framework, FrameworkId } from "./types";

export const FRAMEWORKS: Framework[] = [
  {
    id: "util",
    name: { en: "Utilitarianism", zh: "功利主义" },
    shortName: { en: "Utility", zh: "功利" },
    thinkers: { en: "Bentham, Mill, Singer", zh: "边沁、穆勒、辛格" },
    principle: {
      en: "Act so as to produce the greatest aggregate well-being for all affected.",
      zh: "采取行动，使所有受影响者的总体福祉最大化。",
    },
    asks: {
      en: "Which option produces the most net welfare across everyone affected?",
      zh: "哪个选项能为所有受影响者带来最多的净福祉？",
    },
    strength: {
      en: "Forces explicit accounting of consequences. Treats every life as one and only one.",
      zh: "强制对结果做显式核算。把每个人都算作‘恰好一个人’。",
    },
    weakness: {
      en: "Will sometimes endorse violating an individual's rights if the math says so. Notoriously poor at protecting minorities and the unloved.",
      zh: "在算术允许时会赞成侵犯个人权利。臭名昭著地不擅长保护少数派和不被爱者。",
    },
    tell: {
      en: "Says 'do the math'.",
      zh: "口头禅：‘算一下’。",
    },
  },
  {
    id: "deont",
    name: { en: "Deontology", zh: "义务论" },
    shortName: { en: "Duty", zh: "义务" },
    thinkers: { en: "Kant, Rawls (early), Korsgaard", zh: "康德、早期罗尔斯、科斯加德" },
    principle: {
      en: "Act only according to maxims you could will to be universal law; treat persons as ends, never merely as means.",
      zh: "仅按你愿意成为普遍法则的准则行动；对待他人始终把他当作目的，而不仅仅是手段。",
    },
    asks: {
      en: "Does this action respect the rational autonomy of every person involved?",
      zh: "这个行为是否尊重了每个相关者作为理性自主主体的地位？",
    },
    strength: {
      en: "Refuses to price humans against each other. Strong protection of dignity and consent.",
      zh: "拒绝在人与人之间进行‘标价比较’。对尊严和同意提供强保护。",
    },
    weakness: {
      en: "Can require letting many die rather than touch one. Says little when duties conflict.",
      zh: "有时要求宁愿让许多人死，也不肯触碰任何一个。当多重义务冲突时它说得不多。",
    },
    tell: {
      en: "Says 'don't use people'.",
      zh: "口头禅：‘别拿人当工具’。",
    },
  },
  {
    id: "virtue",
    name: { en: "Virtue Ethics", zh: "美德伦理" },
    shortName: { en: "Virtue", zh: "美德" },
    thinkers: { en: "Aristotle, MacIntyre, Foot", zh: "亚里士多德、麦金太尔、福特" },
    principle: {
      en: "Act as a person of good character would act in this situation, in pursuit of human flourishing (eudaimonia).",
      zh: "在此情境下，按一个有德性的人会怎样做来行动，目标是‘人类的繁盛’（eudaimonia）。",
    },
    asks: {
      en: "What would a courageous, just, and practically wise person do here?",
      zh: "一个勇敢、正义、有实践智慧的人在这里会怎么做？",
    },
    strength: {
      en: "Holds the agent, not just the act, in view. Good at character, integrity, and long-run formation.",
      zh: "关注的是人，不只是事。在品格、完整性和长期养成上很强。",
    },
    weakness: {
      en: "Can be circular ('a virtuous person does what virtuous people do'). Less help in time-bounded crises.",
      zh: "容易陷入循环（‘有德性的人就是做有德性的人会做的事’）。在时间紧迫的危机中提供的帮助较少。",
    },
    tell: {
      en: "Asks 'who do you become?'",
      zh: "口头禅：‘你会变成什么样的人？’",
    },
  },
  {
    id: "contract",
    name: { en: "Contractarianism", zh: "契约论" },
    shortName: { en: "Contract", zh: "契约" },
    thinkers: { en: "Rawls, Scanlon, Hobbes", zh: "罗尔斯、斯坎伦、霍布斯" },
    principle: {
      en: "Right action is whatever rational agents would agree to from behind a veil of ignorance about their own position.",
      zh: "正确的行动是理性主体在‘对自己具体位置一无所知’的无知之幕之后会一致同意的那种。",
    },
    asks: {
      en: "Could every affected party reasonably accept this rule, not knowing where they would end up?",
      zh: "如果每个受影响者都不知道自己最后会站在哪里，他们都能合理接受这条规则吗？",
    },
    strength: {
      en: "Builds in fairness from the start. Strong account of justice and political legitimacy.",
      zh: "从一开始就把公平嵌进去。对正义与政治正当性提供有力解释。",
    },
    weakness: {
      en: "Disconnects from real, situated people. Risks privileging the worst-off in ways that ignore aggregate gains.",
      zh: "与具体、有处境的人脱钩。可能以忽略总体收益的方式过度偏向最差处境者。",
    },
    tell: {
      en: "Says 'flip the perspective'.",
      zh: "口头禅：‘换个角度站站看’。",
    },
  },
  {
    id: "care",
    name: { en: "Care Ethics", zh: "关怀伦理" },
    shortName: { en: "Care", zh: "关怀" },
    thinkers: { en: "Gilligan, Noddings, Held", zh: "吉利根、诺丁斯、赫尔德" },
    principle: {
      en: "Right action attends to particular relationships, vulnerabilities, and the obligations of care that bind real people.",
      zh: "正确的行动关注具体关系、具体脆弱性，以及把真实的人绑在一起的关怀义务。",
    },
    asks: {
      en: "Who depends on whom here, and what does their relationship require?",
      zh: "这里谁依赖谁？这种关系本身要求什么？",
    },
    strength: {
      en: "Captures the moral weight of partial, situated obligations — to children, patients, kin — that abstract systems flatten.",
      zh: "能捕捉到那些抽象系统拉平掉的‘偏向性、处境化义务’的道德分量——对孩子、病人、亲属。",
    },
    weakness: {
      en: "Can struggle with strangers and strangers-of-strangers. Resists scaling to large institutions.",
      zh: "在面对陌生人、以及陌生人的陌生人时显得吃力。难以放大到大型制度层面。",
    },
    tell: {
      en: "Asks 'who is in your circle?'",
      zh: "口头禅：‘谁在你身边的圈子里？’",
    },
  },
  {
    id: "rule",
    name: { en: "Rule Consequentialism", zh: "规则功利主义" },
    shortName: { en: "Rule", zh: "规则" },
    thinkers: { en: "Hooker, Brandt, late Mill", zh: "胡克、布兰特、晚期穆勒" },
    principle: {
      en: "Adopt rules whose general acceptance would produce the best long-run outcomes, then act on those rules.",
      zh: "选择那些‘被普遍接受时长期效果最好’的规则，然后照规则行事。",
    },
    asks: {
      en: "What rule about cases like this, if everyone followed it, would produce the best long-run outcomes?",
      zh: "对这一类情形，如果所有人都遵守某条规则，哪条规则的长期效果最好？",
    },
    strength: {
      en: "Captures the institutional protection that act-utilitarianism keeps wrecking. Friendlier to rights and trust.",
      zh: "保留了行为功利主义反复破坏掉的制度性保护。对权利与信任更友好。",
    },
    weakness: {
      en: "Inherits ambiguity about how 'rules' get individuated and how exceptions are handled.",
      zh: "继承了关于‘规则如何被划分’以及‘何时允许例外’的模糊性。",
    },
    tell: {
      en: "Says 'what if everyone did this?'",
      zh: "口头禅：‘如果每个人都这样做呢？’",
    },
  },
];

export const FRAMEWORK_BY_ID = Object.fromEntries(
  FRAMEWORKS.map((f) => [f.id, f] as const),
) as Record<FrameworkId, Framework>;

export const FRAMEWORK_COLOR: Record<FrameworkId, string> = {
  util: "var(--util)",
  deont: "var(--deont)",
  virtue: "var(--virtue)",
  contract: "var(--contract)",
  care: "var(--care)",
  rule: "var(--rule)",
};
