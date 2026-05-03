"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type EngineState = {
  selectedScenarioId: string;
  selectedOptionId: string | null;
  pickScenario: (id: string) => void;
  pickOption: (id: string | null) => void;
  reset: () => void;
};

const Ctx = createContext<EngineState | null>(null);

const DEFAULT_SCENARIO = "trolley-classic";

export function EngineStateProvider({ children }: { children: React.ReactNode }) {
  const [scenarioId, setScenarioId] = useState<string>(DEFAULT_SCENARIO);
  const [optionId, setOptionId] = useState<string | null>(null);

  const pickScenario = useCallback((id: string) => {
    setScenarioId(id);
    setOptionId(null);
  }, []);
  const pickOption = useCallback((id: string | null) => setOptionId(id), []);
  const reset = useCallback(() => setOptionId(null), []);

  const value = useMemo<EngineState>(
    () => ({
      selectedScenarioId: scenarioId,
      selectedOptionId: optionId,
      pickScenario,
      pickOption,
      reset,
    }),
    [scenarioId, optionId, pickScenario, pickOption, reset],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useEngine(): EngineState {
  const c = useContext(Ctx);
  if (!c) throw new Error("useEngine must be used inside <EngineStateProvider>");
  return c;
}
