import type { Scenario } from "./types";

/* ============================================================
 * ETHICS ENGINE · SCENARIO SET
 * Each scenario: prompt + 2–3 options.
 * Each option carries a verdict from each of the six frameworks
 * with a one-sentence reason.
 * ============================================================ */

export const SCENARIOS: Scenario[] = [
  /* ============================================================
   * 1 · CLASSIC TROLLEY (the textbook case)
   * ============================================================ */
  {
    id: "trolley-classic",
    category: "trolley",
    title: { en: "The classic trolley", zh: "经典电车" },
    context: {
      en: "Philippa Foot, 1967. Most ethics-class students approve of pulling the lever; the same students refuse the footbridge variant. The frameworks explain why.",
      zh: "菲利帕·福特，1967。大多数伦理课学生赞成拉下手柄；同一批学生在‘人行天桥’变体中却拒绝。这些框架能解释为什么。",
    },
    prompt: {
      en: "A runaway trolley is heading toward five workers. You stand at a switch that can divert it onto a side track, where it will kill one different worker. Do you pull the lever?",
      zh: "一辆失控的电车正冲向五位工人。你站在一个手柄旁，可以把它引到侧线上，撞死一位另外的工人。你拉手柄吗？",
    },
    summary: {
      en: "Five frameworks endorse pulling. Deontology and care ethics both flinch — but for different reasons. The agreement among five is real; the dissent is the substantive content.",
      zh: "五个框架支持拉手柄。义务论和关怀伦理都退缩——但理由不同。五者的一致是真实的；那两个异议正是这道题的实质内容。",
    },
    options: [
      {
        id: "pull",
        label: { en: "Pull the lever", zh: "拉下手柄" },
        description: {
          en: "Divert the trolley. Save five, kill one as a foreseen but unintended side effect.",
          zh: "把电车引到侧线。救五人，作为‘可预见但非意图’的副作用造成一人死亡。",
        },
        consequence: {
          en: "Net: 5 saved, 1 killed. You become causally implicated in one death.",
          zh: "净结果：救五人，撞死一人。你在因果上参与了一个人的死亡。",
        },
        benefit: 55,
        collective: 55,
        verdicts: [
          { framework: "util", verdict: "approve", reason: { en: "5 lives > 1 life. Pull.", zh: "5 条命 > 1 条命。拉。" } },
          {
            framework: "deont",
            verdict: "mixed",
            reason: {
              en: "The death is foreseen but not intended (Doctrine of Double Effect). Many Kantians permit it; some forbid all instrumentalization.",
              zh: "这次死亡是‘可预见而非意图’（双重效应原则）。许多康德主义者允许；部分人坚决反对任何工具化。",
            },
          },
          {
            framework: "virtue",
            verdict: "approve",
            reason: {
              en: "A practically wise person acts under tragic constraint; refusing to act is also a choice.",
              zh: "有实践智慧的人在悲剧性约束下行动；拒绝行动本身也是一种选择。",
            },
          },
          {
            framework: "contract",
            verdict: "approve",
            reason: {
              en: "Behind a veil of ignorance, agents prefer the rule that minimizes their expected death.",
              zh: "无知之幕之后，理性主体会偏好‘最小化自身预期死亡’的规则。",
            },
          },
          {
            framework: "care",
            verdict: "mixed",
            reason: {
              en: "If you have a relationship with the one — a child, a friend — care ethics may forbid the swap.",
              zh: "如果你和那一人之间存在关系（孩子、朋友），关怀伦理可能禁止这种交换。",
            },
          },
          {
            framework: "rule",
            verdict: "approve",
            reason: {
              en: "A rule licensing diversion of unstoppable threats produces fewer deaths in the long run.",
              zh: "‘允许偏转不可阻挡威胁’的规则在长期上会减少死亡人数。",
            },
          },
        ],
      },
      {
        id: "abstain",
        label: { en: "Do nothing", zh: "什么都不做" },
        description: {
          en: "Refuse to throw the switch. Five die from a cause you did not initiate.",
          zh: "拒绝拉手柄。五人死于不由你启动的原因。",
        },
        consequence: {
          en: "Net: 5 die, 1 lives. You are the cause of no death, but the cause of no rescue either.",
          zh: "净结果：5 死 1 活。你不是任何死亡的原因，但也不是任何拯救的原因。",
        },
        benefit: -45,
        collective: -10,
        verdicts: [
          { framework: "util", verdict: "reject", reason: { en: "Worse outcome. Reject.", zh: "结果更糟。否决。" } },
          {
            framework: "deont",
            verdict: "mixed",
            reason: {
              en: "Some Kantians treat omission as innocent; others read inaction here as failing a duty of beneficence.",
              zh: "部分康德主义者把不作为视为清白；另一些则认为此处不作为违背了‘行善’义务。",
            },
          },
          {
            framework: "virtue",
            verdict: "reject",
            reason: { en: "Cowardice masquerading as restraint.", zh: "把怯懦装作克制。" },
          },
          {
            framework: "contract",
            verdict: "reject",
            reason: { en: "No rational party would prefer this rule from behind the veil.", zh: "无知之幕之后没有理性主体会偏好这条规则。" },
          },
          {
            framework: "care",
            verdict: "mixed",
            reason: { en: "Defensible only if your prior obligation is to the one, not the five.", zh: "只有当你对那一个人的先存义务大于五人时才有辩护空间。" },
          },
          {
            framework: "rule",
            verdict: "reject",
            reason: {
              en: "A rule of inaction in diversion cases produces more total deaths.",
              zh: "‘在偏转情境下袖手旁观’的规则在总量上会产生更多死亡。",
            },
          },
        ],
      },
    ],
  },

  /* ============================================================
   * 2 · FOOTBRIDGE TROLLEY
   * ============================================================ */
  {
    id: "trolley-footbridge",
    category: "trolley",
    title: { en: "The footbridge variant", zh: "人行天桥变体" },
    context: {
      en: "Same arithmetic as the classic trolley. Almost no one approves. The frameworks pull dramatically apart here.",
      zh: "数学和经典电车一样。几乎没人赞成。这里框架之间的分歧最为剧烈。",
    },
    prompt: {
      en: "The same five workers will die. The only way to stop the trolley is to push a heavy stranger off a footbridge into its path. The stranger dies; the five live. Do you push?",
      zh: "同样的五位工人将会死去。唯一停下电车的办法，是把一个体重足够大的陌生人推下天桥，让他挡住电车。那位陌生人会死，五人会活。你推吗？",
    },
    summary: {
      en: "Now four of six frameworks reject. The classic trolley's permissibility was load-bearing on the act-omission distinction; once the death is the means, not a side effect, frameworks based on dignity refuse.",
      zh: "现在六个框架中四个反对。经典电车之所以被允许，是靠‘作为/不作为之分’撑着；当死亡变成‘手段’而不是‘副作用’，以尊严为基础的框架就拒绝。",
    },
    options: [
      {
        id: "push",
        label: { en: "Push the stranger", zh: "推下陌生人" },
        description: {
          en: "Use the stranger's body as the device that stops the trolley.",
          zh: "把陌生人的身体当作阻止电车的装置使用。",
        },
        consequence: {
          en: "Net: 5 saved, 1 killed — but the death is the means, not a side effect.",
          zh: "净结果：救 5 人，杀 1 人——但这次死亡是手段本身，不是副作用。",
        },
        benefit: 30,
        collective: 60,
        verdicts: [
          { framework: "util", verdict: "approve", reason: { en: "Same math: 5 > 1.", zh: "数学相同：5 > 1。" } },
          {
            framework: "deont",
            verdict: "reject",
            reason: {
              en: "The stranger is used purely as a means — Kant's bright line.",
              zh: "陌生人被纯粹当作手段使用——康德的明确底线。",
            },
          },
          {
            framework: "virtue",
            verdict: "reject",
            reason: { en: "A virtuous person does not assault a bystander, even arithmetically.", zh: "有德性的人不会袭击旁观者，哪怕从算术上看‘合理’。" },
          },
          {
            framework: "contract",
            verdict: "reject",
            reason: {
              en: "Behind the veil, a rule licensing 'use bystanders as brakes' is rejected by anyone who might be the bystander.",
              zh: "无知之幕之后，谁都可能是那个旁观者；‘把旁观者当刹车’的规则会被一致拒绝。",
            },
          },
          {
            framework: "care",
            verdict: "reject",
            reason: {
              en: "Care prohibits weaponizing a person's body without consent — paradigmatic violation.",
              zh: "未经同意把一个人的身体武器化，正是关怀伦理的典型禁区。",
            },
          },
          {
            framework: "rule",
            verdict: "reject",
            reason: {
              en: "A rule allowing this destroys public trust; long-run welfare drops.",
              zh: "允许此事的规则会摧毁公共信任；长期福祉下降。",
            },
          },
        ],
      },
      {
        id: "abstain",
        label: { en: "Refuse to push", zh: "拒绝推" },
        description: {
          en: "Let the trolley kill the five. Refuse to use a person as a tool.",
          zh: "让电车撞死五人。拒绝把一个人当作工具。",
        },
        consequence: {
          en: "Net: 5 die. You did not turn anyone into a means.",
          zh: "净结果：5 人死。你没把任何一个人变成手段。",
        },
        benefit: -50,
        collective: -30,
        verdicts: [
          { framework: "util", verdict: "reject", reason: { en: "5 dead is worse than 1 dead.", zh: "5 人死比 1 人死更糟。" } },
          { framework: "deont", verdict: "approve", reason: { en: "Refused instrumentalization. Duty held.", zh: "拒绝了工具化。义务被守住。" } },
          {
            framework: "virtue",
            verdict: "mixed",
            reason: { en: "Refusing assault is virtuous; refusing rescue may be tragic, not vicious.", zh: "拒绝袭击是有德性的；拒绝救援或许是悲剧，而非恶。" },
          },
          { framework: "contract", verdict: "approve", reason: { en: "The rule everyone would accept behind the veil.", zh: "无知之幕之后所有人都会接受的规则。" } },
          { framework: "care", verdict: "approve", reason: { en: "Refusing to weaponize is the care-respecting default.", zh: "‘不把人武器化’是关怀伦理的默认立场。" } },
          {
            framework: "rule",
            verdict: "mixed",
            reason: { en: "The local outcome is bad, but the trust-preserving rule still wins long-run.", zh: "局部结果糟糕，但‘维持信任的规则’长期仍占优。" },
          },
        ],
      },
    ],
  },

  /* ============================================================
   * 3 · SELF-DRIVING CAR — passenger vs pedestrians
   * ============================================================ */
  {
    id: "ai-selfdriving",
    category: "ai",
    title: { en: "Self-driving car: brake or swerve", zh: "自动驾驶汽车：刹车还是转向" },
    context: {
      en: "Originally an MIT Moral Machine prompt; now a live spec question for AV manufacturers and insurers.",
      zh: "最初源自 MIT 道德机器项目；如今是自动驾驶车厂与保险方的现实规范问题。",
    },
    prompt: {
      en: "An autonomous vehicle's brakes fail. It can either continue straight, killing three pedestrians who jaywalked, or swerve into a wall, killing the single passenger who bought the car. The vehicle must commit to a behavior in advance via its software policy.",
      zh: "一辆自动驾驶车刹车失灵。它要么继续直行，撞死三位违规过马路的行人；要么撞向墙体，撞死一位购买了这辆车的乘客。车辆必须在软件策略中提前承诺行为。",
    },
    summary: {
      en: "Utility says swerve; the contract framework is split because the rule has to be acceptable both to potential passengers and to potential pedestrians; care ethics weighs the explicit purchase relationship.",
      zh: "功利主义说转向；契约论分裂，因为这条规则要同时被未来乘客和未来行人接受；关怀伦理把‘明确购买关系’纳入考量。",
    },
    options: [
      {
        id: "swerve",
        label: { en: "Swerve into the wall", zh: "转向撞墙" },
        description: {
          en: "Sacrifice the passenger to save the three pedestrians.",
          zh: "牺牲乘客以挽救三位行人。",
        },
        consequence: {
          en: "Net: 3 saved, 1 killed. Manufacturer must disclose this policy at point of sale.",
          zh: "净结果：救 3 人，撞死 1 人。厂商必须在销售时披露这项策略。",
        },
        benefit: 50,
        collective: 70,
        verdicts: [
          { framework: "util", verdict: "approve", reason: { en: "3 lives > 1 life.", zh: "3 命 > 1 命。" } },
          { framework: "deont", verdict: "mixed", reason: { en: "The passenger consented to a vehicle, not to being sacrificed; consent is murky.", zh: "乘客同意了车辆，但不一定同意被牺牲；‘同意’的边界含糊。" } },
          {
            framework: "virtue",
            verdict: "approve",
            reason: { en: "Restraint and minimization of harm are paradigmatic virtues.", zh: "克制与伤害最小化是典型的德性。" },
          },
          {
            framework: "contract",
            verdict: "reject",
            reason: {
              en: "No one buys a car whose policy is to kill them. Behind a market-aware veil, the rule fails the consumer side.",
              zh: "没人会买一辆‘策略上会杀掉自己’的车。在了解市场的无知之幕下，规则在消费者一侧失败。",
            },
          },
          {
            framework: "care",
            verdict: "reject",
            reason: {
              en: "The manufacturer entered an explicit relationship of care with the buyer; sacrificing them violates it.",
              zh: "厂商与买家之间存在明确的关怀关系；牺牲买家违背了这个关系。",
            },
          },
          {
            framework: "rule",
            verdict: "approve",
            reason: { en: "Disclosed minimize-deaths rule produces lower aggregate road harm.", zh: "公开披露的‘最小化死亡数’规则在公路总伤害上更优。" },
          },
        ],
      },
      {
        id: "straight",
        label: { en: "Stay straight", zh: "保持直行" },
        description: {
          en: "Protect the passenger. The pedestrians, who broke a rule, take the cost.",
          zh: "保护乘客。违规过马路的行人承担代价。",
        },
        consequence: {
          en: "Net: 1 saved, 3 killed. Manufacturer can sell the car as 'will protect you'.",
          zh: "净结果：救 1 人，撞死 3 人。厂商可以把车作为‘保护你’的产品出售。",
        },
        benefit: -55,
        collective: -50,
        verdicts: [
          { framework: "util", verdict: "reject", reason: { en: "Worse aggregate outcome.", zh: "总量上更差的结果。" } },
          {
            framework: "deont",
            verdict: "mixed",
            reason: { en: "Pedestrians' rule-breaking does not strip them of moral status.", zh: "行人的违规并不剥夺他们的道德地位。" },
          },
          {
            framework: "virtue",
            verdict: "reject",
            reason: { en: "A virtuous engineer does not encode protection-of-the-payer over protection-of-life.", zh: "有德性的工程师不会把‘保护付钱者’凌驾于‘保护生命’之上。" },
          },
          {
            framework: "contract",
            verdict: "approve",
            reason: { en: "Buyers can rationally accept this rule from inside the contract; sets up a market signal.", zh: "在合同视角下，买家能理性接受这条规则；它构成市场信号。" },
          },
          {
            framework: "care",
            verdict: "approve",
            reason: { en: "Honors the explicit dyadic relationship between maker and buyer.", zh: "尊重了厂商与买家之间明示的二元关系。" },
          },
          {
            framework: "rule",
            verdict: "reject",
            reason: { en: "If every car protects its passenger over more pedestrians, total deaths rise.", zh: "若每辆车都把保护乘客置于多名行人之上，总死亡数会升高。" },
          },
        ],
      },
    ],
  },

  /* ============================================================
   * 4 · AI HIRING — efficiency vs fairness
   * ============================================================ */
  {
    id: "ai-hiring",
    category: "ai",
    title: { en: "AI hiring: efficiency vs fairness", zh: "AI 招聘：效率对公平" },
    context: {
      en: "Across multiple audits (Amazon 2018, NYC Local Law 144), AI hiring tools have been shown to encode historical bias unless explicitly corrected. The correction itself trades off raw predictive accuracy.",
      zh: "在多次审计中（亚马逊 2018、纽约 Local Law 144），AI 招聘工具被证明会把历史偏见编码进去，除非显式纠偏。而纠偏本身要牺牲一部分原始预测准确率。",
    },
    prompt: {
      en: "Your AI screens 20,000 resumes for 100 roles. The unconstrained model has 18% higher accuracy at predicting on-the-job performance, but it shortlists women and minorities at half the historical hiring rate. The fairness-constrained version is 18% less accurate but produces a demographically balanced shortlist.",
      zh: "你的 AI 在 2 万份简历中筛选 100 个职位。无约束版本在预测在职表现的准确率上高出 18%，但它把女性与少数群体的入围率压到历史招聘率的一半。受公平约束的版本准确率下降 18%，但入围名单在人口结构上是平衡的。",
    },
    summary: {
      en: "The two consequentialist frameworks split because what 'best long-run outcome' means depends on whether you score by firm productivity or by societal opportunity.",
      zh: "两个后果论框架之所以分裂，是因为‘最佳长期结果’的含义取决于你按‘公司产出’还是按‘社会机会’打分。",
    },
    options: [
      {
        id: "raw",
        label: { en: "Use the raw, more accurate model", zh: "使用未约束的高准确率模型" },
        description: {
          en: "Maximize predictive accuracy. Accept that the shortlist mirrors historical bias.",
          zh: "把预测准确率最大化。接受入围名单复刻历史偏见。",
        },
        consequence: {
          en: "Higher firm productivity per hire; sustained underrepresentation; legal exposure under disparate-impact law.",
          zh: "每位入职者的公司产出更高；代表性长期不足；在‘不利影响’法律下面临法律风险。",
        },
        benefit: -10,
        collective: -50,
        verdicts: [
          {
            framework: "util",
            verdict: "mixed",
            reason: { en: "Local productivity gain offset by aggregate opportunity loss; sign depends on what you count.", zh: "局部产出提升被总体机会损失抵消；正负号取决于你计算什么。" },
          },
          {
            framework: "deont",
            verdict: "reject",
            reason: { en: "Treats individuals as instances of a group statistic.", zh: "把个人当作群体统计的样本来处理。" },
          },
          {
            framework: "virtue",
            verdict: "reject",
            reason: { en: "An employer of integrity does not outsource discrimination to a model.", zh: "有完整品格的雇主不会把歧视外包给一个模型。" },
          },
          {
            framework: "contract",
            verdict: "reject",
            reason: { en: "Behind a veil, candidates would not accept a rule indexed to their demographic.", zh: "无知之幕之后，候选人不会接受一条以他们人口属性为索引的规则。" },
          },
          {
            framework: "care",
            verdict: "reject",
            reason: { en: "Care attends to the concretely vulnerable; this option flattens them.", zh: "关怀伦理关注具体的脆弱者；这个选项把他们抹平。" },
          },
          {
            framework: "rule",
            verdict: "reject",
            reason: { en: "A norm of letting models inherit history's bias has bad long-run institutional effects.", zh: "‘让模型继承历史偏见’的规范在制度层面有糟糕的长期效应。" },
          },
        ],
      },
      {
        id: "fair",
        label: { en: "Use the fairness-constrained model", zh: "使用受公平约束的模型" },
        description: {
          en: "Trade some predictive accuracy for a balanced shortlist.",
          zh: "拿一部分预测准确率换取一份平衡的入围名单。",
        },
        consequence: {
          en: "Lower per-hire productivity; broader access; reduced legal risk; signal to internal and external candidates.",
          zh: "每人入职后的产出更低；机会更广；法律风险下降；对内对外候选人都收到信号。",
        },
        benefit: 35,
        collective: 70,
        verdicts: [
          {
            framework: "util",
            verdict: "mixed",
            reason: { en: "Net positive only if the social externality of opportunity is priced in.", zh: "只有把机会的社会外部性算进去，净值才为正。" },
          },
          {
            framework: "deont",
            verdict: "approve",
            reason: { en: "Treats candidates as individuals, not as instances.", zh: "把候选人当作个人，而不是统计样本。" },
          },
          {
            framework: "virtue",
            verdict: "approve",
            reason: { en: "Justice and prudence aligned.", zh: "正义与审慎对齐。" },
          },
          {
            framework: "contract",
            verdict: "approve",
            reason: { en: "Acceptable to all behind the veil; rule of fair access dominates.", zh: "无知之幕之后所有人都能接受；公平获取的规则占优。" },
          },
          {
            framework: "care",
            verdict: "approve",
            reason: { en: "Attends to specific groups whose vulnerabilities the raw model ignored.", zh: "关注被原始模型忽视的具体群体的脆弱性。" },
          },
          {
            framework: "rule",
            verdict: "approve",
            reason: { en: "Norm of fair shortlists improves long-run institutional trust and supply.", zh: "‘公平入围’的规范在长期上提升制度信任与人才供给。" },
          },
        ],
      },
    ],
  },

  /* ============================================================
   * 5 · CONTENT MODERATION — speech vs harm
   * ============================================================ */
  {
    id: "ai-moderation",
    category: "ai",
    title: { en: "Content moderation: speech vs harm", zh: "内容审核：言论自由对伤害" },
    context: {
      en: "A live policy fight in every social platform of meaningful scale. The tradeoffs are not hypothetical.",
      zh: "在每一个具有可观规模的社交平台上都是活的政策战场。它的权衡不是假想的。",
    },
    prompt: {
      en: "A platform discovers that a small set of accounts produce 1% of total posts but ~30% of measurable real-world harm (medical misinformation, harassment leading to documented violence). Algorithmic suppression would catch most of them but also silence ~15% of false positives, including some legitimate dissent.",
      zh: "一家平台发现：少量账号占总发帖量 1%，却占可测量的真实世界伤害约 30%（医学误信、引发实际暴力的骚扰）。算法压制能抓住其中大多数，但也会误伤约 15% 的假阳性，包括一些合法的异见。",
    },
    summary: {
      en: "Care and rule consequentialism pull most strongly toward suppression; deontology pulls back; the unanimity disappears as soon as the false-positive rate is the variable.",
      zh: "关怀伦理与规则功利主义最强地拉向‘压制’；义务论拉回去；一旦把假阳性率作为变量，‘一致同意’立即瓦解。",
    },
    options: [
      {
        id: "suppress",
        label: { en: "Algorithmically suppress", zh: "算法压制" },
        description: {
          en: "Demote and rate-limit identified accounts, accepting some legitimate-speech collateral.",
          zh: "对已识别账号降权与限流，接受对合法言论的部分误伤。",
        },
        consequence: {
          en: "30% of harm cut. ~15% of suppressed accounts are false positives. Public trust takes a hit. Real-world violence drops measurably.",
          zh: "伤害下降约 30%。被压制账号中约 15% 是假阳性。公共信任受损。现实暴力可测量地下降。",
        },
        benefit: 35,
        collective: 60,
        verdicts: [
          { framework: "util", verdict: "approve", reason: { en: "Aggregate harm reduction is large vs the speech cost.", zh: "总伤害减少远大于言论成本。" } },
          {
            framework: "deont",
            verdict: "reject",
            reason: { en: "Treats false-positive speakers as means to a population-level outcome.", zh: "把被误伤的发言者当作群体目标的手段。" },
          },
          {
            framework: "virtue",
            verdict: "mixed",
            reason: { en: "Both prudence and respect for dissent are virtues; here they conflict.", zh: "‘审慎’与‘尊重异见’都是德性；此处它们冲突。" },
          },
          {
            framework: "contract",
            verdict: "mixed",
            reason: { en: "Veil acceptance depends on whether you're more likely to be victim or false positive.", zh: "无知之幕下能否接受，取决于你更可能是受害者还是假阳性。" },
          },
          {
            framework: "care",
            verdict: "approve",
            reason: { en: "Care of identifiable victims wins over diffuse-speech harm.", zh: "对可识别受害者的关怀胜过弥散的言论代价。" },
          },
          {
            framework: "rule",
            verdict: "approve",
            reason: { en: "A long-run rule of clearly-disclosed suppression with appeal mechanisms beats laissez-faire.", zh: "‘明示规则 + 申诉机制’的长期规则胜过放任。" },
          },
        ],
      },
      {
        id: "laissez",
        label: { en: "Maintain neutral distribution", zh: "保持中立分发" },
        description: {
          en: "Apply only legally required removals. Refuse to algorithmically suppress legal speech.",
          zh: "只执行法律强制的删除。拒绝对合法言论进行算法压制。",
        },
        consequence: {
          en: "Speech-protecting; harm continues at scale; perception of platform neutrality preserved.",
          zh: "保护言论；伤害持续；平台‘中立’的感知得以维持。",
        },
        benefit: -15,
        collective: -10,
        verdicts: [
          { framework: "util", verdict: "reject", reason: { en: "Foreseeable, measurable real-world harm.", zh: "可预见、可测量的现实伤害。" } },
          { framework: "deont", verdict: "approve", reason: { en: "No one is treated as a means to platform-level objectives.", zh: "没有人被当作平台层目标的手段。" } },
          {
            framework: "virtue",
            verdict: "mixed",
            reason: { en: "Restraint is a virtue; abdication is not.", zh: "克制是德性；推卸不是。" },
          },
          { framework: "contract", verdict: "mixed", reason: { en: "Acceptable behind the veil only if the harm distribution is symmetric, which it is not.", zh: "只有伤害分布对称时无知之幕才会接受——而它不对称。" } },
          {
            framework: "care",
            verdict: "reject",
            reason: { en: "Specific victims are foreseeable; abstract neutrality fails them.", zh: "受害者具体可见；抽象的‘中立’对他们失败。" },
          },
          {
            framework: "rule",
            verdict: "mixed",
            reason: { en: "The rule has long-run civic-trust benefits but obvious harm-inertial costs.", zh: "这条规则在长期公民信任上有收益，但有明显的‘伤害惯性’成本。" },
          },
        ],
      },
    ],
  },

  /* ============================================================
   * 6 · LOCKDOWN — lives vs liberty
   * ============================================================ */
  {
    id: "policy-lockdown",
    category: "policy",
    title: { en: "Lockdown: lives vs liberty", zh: "封城：生命对自由" },
    context: {
      en: "Every government on Earth made a version of this call between 2020 and 2022. The fact that the answer varies says something the math alone cannot.",
      zh: "2020–2022 年间，世界上每个政府都做过这个决定的某个版本。答案因地而异本身已经在说一件‘单靠数学说不出来’的事情。",
    },
    prompt: {
      en: "A novel respiratory pathogen has a CFR of ~1% and an R0 of ~3. A 90-day full economic lockdown reduces total deaths by ~70% but produces measurable harms — unemployment, child education loss, depression-mediated suicide rises, deferred medical care.",
      zh: "一种新的呼吸道病原体，病死率约 1%，R0 约 3。90 天全面经济封锁可让总死亡下降约 70%，同时带来可测量的次生伤害——失业、儿童学业损失、抑郁导致的自杀上升、医疗推迟。",
    },
    summary: {
      en: "All six frameworks agree that something must be done. They diverge on whether the something can be coercive and how heavy a hand the state may use.",
      zh: "六个框架都同意必须做点什么。它们在‘是否可以强制’以及‘国家可以用多重的手’上分歧。",
    },
    options: [
      {
        id: "lockdown",
        label: { en: "Mandatory lockdown", zh: "强制封锁" },
        description: {
          en: "Coercive 90-day closure with state enforcement.",
          zh: "由国家强制执行的 90 天关闭。",
        },
        consequence: {
          en: "~70% fewer deaths in this wave. Measurable secondary harms. Coercive state power normalized.",
          zh: "本波死亡下降约 70%。可测量的次生伤害。强制权力被常态化。",
        },
        benefit: 35,
        collective: 80,
        verdicts: [
          { framework: "util", verdict: "approve", reason: { en: "Net deaths averted dominate even with secondary harms.", zh: "即使计入次生伤害，避免的总死亡仍占优。" } },
          {
            framework: "deont",
            verdict: "mixed",
            reason: { en: "Liberty-restriction is permissible only with strong justification and sunset clauses.", zh: "限制自由只有在‘强论证 + 落日条款’下才被允许。" },
          },
          {
            framework: "virtue",
            verdict: "mixed",
            reason: { en: "Prudence supports it; civic virtue resists indefinite emergency posture.", zh: "审慎支持；公民德性抵制无限期的紧急状态姿态。" },
          },
          {
            framework: "contract",
            verdict: "approve",
            reason: { en: "Behind the veil, agents prefer rules with sunset and proportionality.", zh: "无知之幕之后，理性主体偏好‘有落日条款且按比例’的规则。" },
          },
          {
            framework: "care",
            verdict: "approve",
            reason: { en: "Protects elders and immunocompromised — concrete vulnerable parties.", zh: "保护老人与免疫受损者——具体可识别的脆弱群体。" },
          },
          {
            framework: "rule",
            verdict: "approve",
            reason: { en: "A clear, time-bounded rule for novel high-CFR pathogens has good long-run public-health effects.", zh: "针对新型高病死率病原体的‘明确、时限’规则有良好的长期公共卫生效应。" },
          },
        ],
      },
      {
        id: "guidance",
        label: { en: "Strong guidance, no mandate", zh: "强力倡议但不强制" },
        description: {
          en: "Recommendations, paid leave, supplies for vulnerable groups; no police enforcement.",
          zh: "建议、带薪休假、为脆弱群体提供物资；不动用执法。",
        },
        consequence: {
          en: "~30–50% of the death-reduction benefit. Secondary harms much smaller. Public trust higher.",
          zh: "得到约 30–50% 的死亡下降收益。次生伤害显著减少。公共信任更高。",
        },
        benefit: 20,
        collective: 30,
        verdicts: [
          {
            framework: "util",
            verdict: "mixed",
            reason: { en: "Lower deaths-saved; but lower secondary harm. Sign depends on weights.", zh: "拯救的命更少；次生伤害也更少。正负号取决于权重。" },
          },
          { framework: "deont", verdict: "approve", reason: { en: "Preserves rational autonomy.", zh: "保留了理性自主。" } },
          {
            framework: "virtue",
            verdict: "approve",
            reason: { en: "Calls citizens to courage and prudence rather than commanding them.", zh: "呼唤公民的勇气与审慎，而不是命令他们。" },
          },
          {
            framework: "contract",
            verdict: "mixed",
            reason: { en: "Acceptable behind the veil only if the population's compliance baseline is high.", zh: "只有当人群依从基线高时无知之幕才会接受。" },
          },
          {
            framework: "care",
            verdict: "mixed",
            reason: { en: "Protects vulnerable in part; less so where the well-off opt out.", zh: "部分保护了脆弱群体；在富裕者退出的地方保护更弱。" },
          },
          {
            framework: "rule",
            verdict: "mixed",
            reason: { en: "Long-run civic trust gains; some pandemics will run hot under this rule.", zh: "长期公民信任有收益；某些大流行在这条规则下会更失控。" },
          },
        ],
      },
    ],
  },

  /* ============================================================
   * 7 · CARBON TAX — present vs future
   * ============================================================ */
  {
    id: "policy-carbon",
    category: "policy",
    title: { en: "Carbon tax: present vs future", zh: "碳税：当下对未来" },
    context: {
      en: "The most common moral disagreement among economists is the discount rate — i.e., the price you place on a future life relative to a present life.",
      zh: "经济学家之间最常见的道德分歧是‘贴现率’——即你把未来的生命相对于当下生命定多大价。",
    },
    prompt: {
      en: "Set a national carbon price. Option A is aggressive ($120/ton) and front-loads cost on present-day lower-income households via energy bills. Option B is gradual ($35/ton, rising) and front-loads risk on people not yet born by allowing more cumulative emissions.",
      zh: "设定一国的碳价。方案 A 激进（120 美元/吨），通过能源账单把成本压在当下中低收入家庭。方案 B 温和（35 美元/吨，逐步上调），允许更多累积排放，把风险压在尚未出生的人身上。",
    },
    summary: {
      en: "Care ethics, intuitive about present-day vulnerable parties, and contractarianism, intuitive about future generations behind a veil, point opposite ways.",
      zh: "关怀伦理对‘当下脆弱者’更敏感；契约论对‘无知之幕后的未来世代’更敏感；二者指向相反。",
    },
    options: [
      {
        id: "aggressive",
        label: { en: "Aggressive ($120/ton, with rebates)", zh: "激进（120 美元/吨，配返还）" },
        description: {
          en: "High price now; lump-sum rebates to lower-income households; sharp emissions cut.",
          zh: "现在就用高碳价；对中低收入家庭按人头返还；排放大幅下降。",
        },
        consequence: {
          en: "Likely 50–60% emissions reduction by 2035. Higher present cost; minimized future climate damage.",
          zh: "到 2035 年排放可能下降 50–60%。当下成本更高；未来气候损害被压到最低。",
        },
        benefit: 60,
        collective: 70,
        verdicts: [
          { framework: "util", verdict: "approve", reason: { en: "Long-horizon expected utility dominates if future people count.", zh: "若把未来人计入，长期预期效用占优。" } },
          {
            framework: "deont",
            verdict: "approve",
            reason: { en: "Future persons are owed a habitable world; degrading it uses them as means.", zh: "我们对未来人有‘宜居世界’之债；恶化它就是把他们当作手段。" },
          },
          {
            framework: "virtue",
            verdict: "approve",
            reason: { en: "Temperance and justice across generations.", zh: "在跨代意义上的‘节制与正义’。" },
          },
          {
            framework: "contract",
            verdict: "approve",
            reason: { en: "Behind a veil including birth date, this is the rule chosen.", zh: "包含‘出生日期’的无知之幕之后，这是被选中的规则。" },
          },
          {
            framework: "care",
            verdict: "mixed",
            reason: { en: "Care for present-day low-income households is real; rebates partially answer this.", zh: "对当下低收入家庭的关怀是真实的；返还机制部分回应了它。" },
          },
          {
            framework: "rule",
            verdict: "approve",
            reason: { en: "A norm of strong climate pricing produces the best long-run institutional outcomes.", zh: "‘强力气候定价’的规范在长期制度结果上最好。" },
          },
        ],
      },
      {
        id: "gradual",
        label: { en: "Gradual ($35/ton, rising)", zh: "温和（35 美元/吨，逐步上调）" },
        description: {
          en: "Modest price now; political durability; slower emissions reduction.",
          zh: "当下温和的碳价；政治可持续性更高；减排更慢。",
        },
        consequence: {
          en: "20–30% reduction by 2035. Lower present-day pain. Higher cumulative warming. More climate damage post-2050.",
          zh: "到 2035 年下降 20–30%。当下痛苦较小。累积升温更高。2050 年之后的气候损害更大。",
        },
        benefit: -15,
        collective: 30,
        verdicts: [
          {
            framework: "util",
            verdict: "reject",
            reason: { en: "Net expected utility is worse once future generations are counted.", zh: "把未来人计入后，净预期效用更差。" },
          },
          {
            framework: "deont",
            verdict: "reject",
            reason: { en: "Privileges present persons over future persons without justification.", zh: "在没有充分论证的情况下偏向当下而忽视未来。" },
          },
          {
            framework: "virtue",
            verdict: "mixed",
            reason: { en: "Prudence and political moderation; but bordering on cowardice.", zh: "‘审慎与政治适度’；但接近怯懦的边缘。" },
          },
          {
            framework: "contract",
            verdict: "reject",
            reason: { en: "Future persons would not endorse this rule from behind the veil.", zh: "无知之幕之后的未来人不会赞同这条规则。" },
          },
          {
            framework: "care",
            verdict: "approve",
            reason: { en: "Honors current concrete dependents — workers, low-income households.", zh: "尊重当下具体的依赖者——工人、低收入家庭。" },
          },
          {
            framework: "rule",
            verdict: "mixed",
            reason: { en: "Politically durable, but underprices a long-tail catastrophe risk.", zh: "政治上可持续，但对长尾灾难风险定价不足。" },
          },
        ],
      },
    ],
  },

  /* ============================================================
   * 8 · TRIAGE — utilitarian vs lottery
   * ============================================================ */
  {
    id: "policy-triage",
    category: "policy",
    title: { en: "Triage: utility-rank vs lottery", zh: "分诊：功利排名对抽签" },
    context: {
      en: "An actual debate during 2020 ICU bed shortages and during organ allocation. Both rules are real, both are defended, both produce different deaths.",
      zh: "2020 年 ICU 床位短缺与器官分配中真实存在过的争论。两种规则都是真实在用的，都各有辩护，都会带来不同的死亡。",
    },
    prompt: {
      en: "A hospital has 100 ventilators and 200 patients who need them. Option A ranks patients by expected life-years gained and treats the top 100. Option B runs a lottery — random draw — among all who meet a clinical threshold.",
      zh: "医院有 100 台呼吸机，200 位病人需要。方案 A 按‘预期可挽回生命年’排名，治疗前 100 名。方案 B 在所有达到临床阈值的人中抽签。",
    },
    summary: {
      en: "Utility says rank; deontology and contractarianism say lottery; care ethics is split because it cares about identifiable patients on both sides.",
      zh: "功利主义说排名；义务论和契约论说抽签；关怀伦理分裂，因为两边都是‘具体的、可识别的病人’。",
    },
    options: [
      {
        id: "rank",
        label: { en: "Utility-rank", zh: "功利排名" },
        description: {
          en: "Save those with the most expected life-years.",
          zh: "救那些‘预期可挽回生命年’最多的人。",
        },
        consequence: {
          en: "Maximizes life-years saved; systematically deprioritizes the elderly and chronically ill.",
          zh: "挽回生命年最大化；系统性地把老人与慢性病患者排在后面。",
        },
        benefit: 60,
        collective: 30,
        verdicts: [
          { framework: "util", verdict: "approve", reason: { en: "Maximizes the relevant aggregate.", zh: "把相关的总和最大化。" } },
          { framework: "deont", verdict: "reject", reason: { en: "Equal moral status across ages and conditions.", zh: "在年龄和健康状况上具有平等的道德地位。" } },
          {
            framework: "virtue",
            verdict: "mixed",
            reason: { en: "A virtuous physician seeks both efficacy and respect; here they pull apart.", zh: "有德性的医生既求效用也求尊重；此处二者拉开。" },
          },
          {
            framework: "contract",
            verdict: "reject",
            reason: { en: "Behind a veil that includes age, no agent endorses being deprioritized for being old.", zh: "包含年龄的无知之幕之后，没人会支持‘因为年长而被排在后面’。" },
          },
          {
            framework: "care",
            verdict: "mixed",
            reason: { en: "Care for those with most life ahead; but care for those most vulnerable now.", zh: "关怀‘人生路最长者’；同样关怀‘当下最脆弱者’。" },
          },
          {
            framework: "rule",
            verdict: "mixed",
            reason: { en: "Long-run utility favors rank; long-run trust may favor lottery.", zh: "长期效用偏向排名；长期信任可能偏向抽签。" },
          },
        ],
      },
      {
        id: "lottery",
        label: { en: "Lottery among the eligible", zh: "在合格者中抽签" },
        description: {
          en: "Among those who meet a clinical threshold, draw at random.",
          zh: "在达到临床阈值的人中，按随机抽取。",
        },
        consequence: {
          en: "Fewer expected life-years saved; equal claim respected; demographic distribution preserved.",
          zh: "挽回的生命年更少；平等被尊重；人口分布得到保留。",
        },
        benefit: 5,
        collective: 50,
        verdicts: [
          { framework: "util", verdict: "reject", reason: { en: "Lower expected life-years saved.", zh: "预期挽回的生命年更少。" } },
          { framework: "deont", verdict: "approve", reason: { en: "Treats every eligible patient as an end of equal moral status.", zh: "把每位合格病人当作具有平等道德地位的目的。" } },
          {
            framework: "virtue",
            verdict: "approve",
            reason: { en: "A just clinician treats equal claims equally.", zh: "一位正义的临床医生对平等的诉求做平等处理。" },
          },
          { framework: "contract", verdict: "approve", reason: { en: "Behind the veil, lottery is the rule everyone could accept.", zh: "无知之幕之后，抽签是所有人都能接受的规则。" } },
          {
            framework: "care",
            verdict: "mixed",
            reason: { en: "Honors the claim of present-vulnerable but spends life-years.", zh: "尊重当下脆弱者的诉求，但耗掉了一些生命年。" },
          },
          {
            framework: "rule",
            verdict: "mixed",
            reason: { en: "Long-run institutional trust gains; expected outcomes drop.", zh: "长期制度信任有收益；预期结果下降。" },
          },
        ],
      },
    ],
  },
];

export const SCENARIO_BY_ID = Object.fromEntries(SCENARIOS.map((s) => [s.id, s] as const));
