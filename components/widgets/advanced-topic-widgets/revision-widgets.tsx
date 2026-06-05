"use client";

import { CheckCircle2 } from "lucide-react";
import * as React from "react";
import { MathBlock } from "@/components/math";
import { Button } from "@/components/ui/button";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";

export function RevisionGauntletWidget() {
  const [answered, setAnswered] = React.useState(0);
  const completed = answered >= 5;
  const xp = useWidgetXp("revision-gauntlet", 20);
  const prompts = [
    "Solve an inequality before differentiating.",
    "Classify a stationary point before integrating.",
    "Convert between algebraic and calculus notation.",
    "Use a theorem only after checking its hypotheses.",
    "Write the final answer in the requested form."
  ];

  return (
    <WidgetFrame
      challenge="Clear five mixed revision checkpoints."
      completed={completed}
      explain={
        <p>
          Revision should mix topics. The exam skill is recognising which method
          applies, then writing a complete solution under time pressure.
        </p>
      }
      onAwardXp={xp.award}
      title="Revision Gauntlet"
      xp={20}
    >
      <div className="grid gap-3 rounded-md border border-border bg-background p-3">
        <ol className="grid gap-2 text-sm">
          {prompts.map((prompt, index) => (
            <li
              className="flex items-center gap-2 rounded-md border border-border bg-white px-3 py-2"
              key={prompt}
            >
              {index < answered ? (
                <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
              ) : (
                <span className="size-4 rounded-full border border-border" />
              )}
              {prompt}
            </li>
          ))}
        </ol>
        <Button
          disabled={answered >= prompts.length}
          onClick={() => setAnswered((value) => Math.min(prompts.length, value + 1))}
          type="button"
        >
          Mark checkpoint complete
        </Button>
      </div>
    </WidgetFrame>
  );
}

export function ProofStepFillWidget() {
  const [step, setStep] = React.useState(0);
  const completed = step >= 3;
  const xp = useWidgetXp("proof-step-fill", 10);

  return (
    <WidgetFrame
      challenge="Advance through hypothesis, theorem, and conclusion."
      completed={completed}
      explain={
        <p>
          Proof questions are won by naming the hypothesis, applying the correct
          theorem, then stating the conclusion in the problem language.
        </p>
      }
      onAwardXp={xp.award}
      title="Proof Step Trainer"
      xp={10}
    >
      <div className="grid gap-3 rounded-md border border-border bg-background p-3">
        <MathBlock latex={"\\text{hypothesis}\\Rightarrow\\text{allowed theorem}\\Rightarrow\\text{conclusion}"} />
        <Button
          disabled={step >= 3}
          onClick={() => setStep((value) => value + 1)}
          type="button"
        >
          Reveal next proof role
        </Button>
      </div>
    </WidgetFrame>
  );
}

export function ActiveRecallCheckpointWidget() {
  const [confidence, setConfidence] = React.useState(1);
  const completed = confidence >= 3;
  const xp = useWidgetXp("active-recall", 5);

  return (
    <WidgetFrame
      challenge="Recall the statement, then raise confidence to 3."
      completed={completed}
      explain={
        <p>
          Some reference topics do not need a visual activity. Active recall is the
          right interaction: state the condition, result, and common use.
        </p>
      }
      onAwardXp={xp.award}
      title="Active Recall Checkpoint"
      xp={5}
    >
      <div className="rounded-md border border-border bg-background p-3">
        <SliderField
          label="Recall confidence"
          max={3}
          min={0}
          onChange={setConfidence}
          step={1}
          value={confidence}
        />
      </div>
    </WidgetFrame>
  );
}
