import { useEffect, useRef, useState } from "react";

import { Round } from "@/components/skygym/Round";
import { DEFAULT_SETTINGS, Setup, type GymSettings } from "@/components/skygym/Setup";
import { Summary } from "@/components/skygym/Summary";
import type { SkyGymMode } from "@/data/skyGymTiers";
import { buildSession, type Question, type Reply } from "@/lib/skyGym";
import { poolFor, SKY_GYM_CATALOGS } from "@/lib/skyGymCatalog";
import { loadMixed, saveMixed } from "@/lib/skyGymMixed";

export type FinishedRound = { replies: Reply[]; seconds: number; timedOut: boolean };

type Phase =
  | { name: "setup" }
  | { name: "round"; questions: Question[] }
  | { name: "summary"; questions: Question[]; result: FinishedRound };

/**
 * A recognition trainer: setup → round → summary. Everything lives in this
 * component's state and nothing is sent; only the Mixed checklist is kept, in
 * this browser.
 */
export function SkyGymTrainer({ mode }: { mode: SkyGymMode }) {
  const catalog = SKY_GYM_CATALOGS[mode];
  const [settings, setSettings] = useState<GymSettings>(DEFAULT_SETTINGS);
  const [phase, setPhase] = useState<Phase>({ name: "setup" });

  // Read after mounting: the server has no storage.
  const [mixed, setMixed] = useState<string[]>([]);
  useEffect(() => {
    setMixed(loadMixed(mode));
  }, [mode]);
  function changeMixed(ids: string[]) {
    setMixed(ids);
    saveMixed(mode, ids);
  }

  // Each screen starts at its top, not wherever the last one was scrolled to.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else window.scrollTo(0, 0);
  }, [phase]);

  /** A new round; `only` limits it to those targets (the ones just missed). */
  function begin(only?: string[]) {
    const pool = poolFor(mode, settings.tier, mixed);
    if (!pool.length) return;
    const questions = buildSession({
      targets: only ?? pool,
      count: only || settings.count === "all" ? Infinity : settings.count,
      choices: settings.choices ? { ...catalog, pool } : null,
    });
    setPhase({ name: "round", questions });
  }
  const toSetup = () => setPhase({ name: "setup" });

  if (phase.name === "round") {
    return (
      <Round
        mode={mode}
        questions={phase.questions}
        settings={settings}
        onQuit={toSetup}
        onDone={(result) => setPhase({ name: "summary", questions: phase.questions, result })}
      />
    );
  }
  if (phase.name === "summary") {
    return (
      <Summary
        mode={mode}
        questions={phase.questions}
        result={phase.result}
        timed={settings.minutes > 0}
        onRetryMissed={begin}
        onAgain={() => begin()}
        onSettings={toSetup}
      />
    );
  }
  return (
    <Setup
      mode={mode}
      settings={settings}
      onChange={setSettings}
      mixed={mixed}
      onMixedChange={changeMixed}
      onStart={() => begin()}
    />
  );
}
