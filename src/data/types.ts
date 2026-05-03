export type Bilingual = { en: string; zh: string };

export type FrameworkId =
  | "util"
  | "deont"
  | "virtue"
  | "contract"
  | "care"
  | "rule";

export type Framework = {
  id: FrameworkId;
  name: Bilingual;
  shortName: Bilingual;
  thinkers: Bilingual;
  principle: Bilingual;
  asks: Bilingual;
  strength: Bilingual;
  weakness: Bilingual;
  tell: Bilingual;
};

export type Verdict = "approve" | "reject" | "mixed";

export type FrameworkVerdict = {
  framework: FrameworkId;
  verdict: Verdict;
  reason: Bilingual;
};

export type ScenarioCategory = "trolley" | "ai" | "policy";

export type Option = {
  id: string;
  label: Bilingual;
  description: Bilingual;
  consequence: Bilingual;
  /** Position in the moral plane.
   *  benefit: -100..100 where +100 = strongly net beneficial, -100 = strongly net harmful
   *  collective: -100..100 where +100 = collective-leaning, -100 = individual-leaning */
  benefit: number;
  collective: number;
  verdicts: FrameworkVerdict[];
};

export type Scenario = {
  id: string;
  category: ScenarioCategory;
  title: Bilingual;
  prompt: Bilingual;
  context: Bilingual;
  options: Option[];
  /** A short editorial summary of where moral disagreement lives in this scenario */
  summary: Bilingual;
};
