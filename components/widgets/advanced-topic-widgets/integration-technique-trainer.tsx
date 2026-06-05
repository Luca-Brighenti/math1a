"use client";

import * as React from "react";
import { MathBlock } from "@/components/math";
import { Button } from "@/components/ui/button";
import { WidgetFrame, useWidgetXp } from "../shared/widget-frame";

export function IntegrationTechniqueTrainer() {
  const problems = [
    {
      prompt: "\\int 2x\\cos(x^2)\\,dx",
      answer: "substitution",
      solution: "\\text{Let }u=x^2."
    },
    {
      prompt: "\\int x e^x\\,dx",
      answer: "parts",
      solution: "\\text{Use }u=x,\\,dv=e^x dx."
    },
    {
      prompt: "\\int_1^\\infty \\frac{1}{x^2}\\,dx",
      answer: "comparison",
      solution: "\\text{Improper integral with a convergent }p\\text{-test form.}"
    }
  ] as const;
  const [index, setIndex] = React.useState(0);
  const [correct, setCorrect] = React.useState(new Set<number>());
  const problem = problems[index] ?? problems[0];
  const completed = correct.size === problems.length;
  const xp = useWidgetXp("integration-technique", 15);

  function answer(value: string) {
    if (value === problem.answer) {
      setCorrect((previous) => new Set([...previous, index]));
    }
    setIndex((previous) => (previous + 1) % problems.length);
  }

  return (
    <WidgetFrame
      challenge="Classify all three integrals by technique."
      completed={completed}
      explain={
        <p>
          Exam integration starts with technique selection: FTC, substitution, parts, or
          improper-integral comparison. A correct method choice is usually half the
          problem.
        </p>
      }
      onAwardXp={xp.award}
      title="Integration Technique Trainer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-md border border-border bg-white p-4">
          <MathBlock latex={problem.prompt} />
          <MathBlock latex={problem.solution} />
          <p className="text-sm text-muted-foreground">
            Completed {correct.size} of {problems.length} technique checks.
          </p>
        </div>
        <div className="grid gap-2 rounded-md border border-border bg-background p-3">
          {["substitution", "parts", "comparison"].map((choice) => (
            <Button
              key={choice}
              onClick={() => answer(choice)}
              type="button"
              variant="outline"
            >
              {choice}
            </Button>
          ))}
        </div>
      </div>
    </WidgetFrame>
  );
}
