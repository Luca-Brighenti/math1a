"use client";

import { Check, CircleAlert, Lightbulb, RotateCcw } from "lucide-react";
import * as React from "react";
import { Math, MathBlock } from "@/components/math";
import { Button } from "@/components/ui/button";
import { normalizeLatexForComparison } from "@/lib/math/validation";
import { cn } from "@/lib/utils";

export interface DerivationStep {
  id: string;
  acceptedLatex: string[];
  afterLatex?: string;
  beforeLatex?: string;
  hintMarkdown?: string;
  prompt: string;
}

interface StepDerivationProps {
  className?: string;
  introLatex?: string;
  onComplete?: () => void;
  steps: DerivationStep[];
  title: string;
}

export function StepDerivation({
  className,
  introLatex,
  onComplete,
  steps,
  title
}: StepDerivationProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [missesByStep, setMissesByStep] = React.useState<Record<string, number>>({});
  const [completedStepIds, setCompletedStepIds] = React.useState<Set<string>>(
    new Set()
  );
  const [status, setStatus] = React.useState<"idle" | "incorrect" | "complete">("idle");
  const activeStep = steps[activeIndex];
  const completed = completedStepIds.size === steps.length && steps.length > 0;

  function reset() {
    setActiveIndex(0);
    setAnswers({});
    setMissesByStep({});
    setCompletedStepIds(new Set());
    setStatus("idle");
  }

  function updateAnswer(stepId: string, value: string) {
    setAnswers((previous) => ({ ...previous, [stepId]: value }));
    setStatus("idle");
  }

  function checkActiveStep() {
    if (!activeStep) {
      return;
    }

    const answer = answers[activeStep.id] ?? "";
    const correct = activeStep.acceptedLatex.some(
      (accepted) =>
        normalizeLatexForComparison(accepted) === normalizeLatexForComparison(answer)
    );

    if (!correct) {
      setStatus("incorrect");
      setMissesByStep((previous) => ({
        ...previous,
        [activeStep.id]: (previous[activeStep.id] ?? 0) + 1
      }));
      return;
    }

    setCompletedStepIds((previous) => new Set([...previous, activeStep.id]));
    if (activeIndex < steps.length - 1) {
      setActiveIndex(activeIndex + 1);
      setStatus("idle");
      return;
    }

    setStatus("complete");
    onComplete?.();
  }

  return (
    <section
      aria-labelledby="step-derivation-title"
      className={cn(
        "rounded-lg border border-border bg-white/82 p-4 shadow-sm",
        className
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-normal text-primary">
            Step derivation
          </p>
          <h2 id="step-derivation-title" className="text-lg font-semibold">
            {title}
          </h2>
        </div>
        <Button
          aria-label="Reset derivation"
          onClick={reset}
          size="icon"
          variant="outline"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
        </Button>
      </div>

      {introLatex ? <MathBlock className="mt-4" latex={introLatex} /> : null}

      <ol className="mt-4 space-y-3">
        {steps.map((step, index) => {
          const isActive = step.id === activeStep?.id;
          const isDone = completedStepIds.has(step.id);
          const missCount = missesByStep[step.id] ?? 0;
          const showHint = isActive && missCount >= 2 && step.hintMarkdown;

          return (
            <li
              aria-current={isActive ? "step" : undefined}
              className={cn(
                "rounded-md border border-border bg-background/80 p-3",
                isActive && "border-primary bg-white",
                status === "incorrect" && isActive && "motion-safe:animate-shake"
              )}
              key={step.id}
            >
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-md border font-mono text-sm",
                    isDone
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-white text-muted-foreground"
                  )}
                >
                  {isDone ? <Check className="size-4" aria-hidden="true" /> : index + 1}
                </span>
                <div className="min-w-0 flex-1 space-y-3">
                  <p className="text-sm font-medium">{step.prompt}</p>
                  <div className="grid gap-2 sm:grid-cols-[1fr_minmax(160px,240px)_1fr] sm:items-center">
                    {step.beforeLatex ? <Math latex={step.beforeLatex} /> : <span />}
                    <input
                      aria-label={`Step ${index + 1} missing LaTeX term`}
                      className="min-h-11 rounded-md border border-border bg-white px-3 py-2 font-mono text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                      disabled={!isActive || isDone}
                      onChange={(event) => updateAnswer(step.id, event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          checkActiveStep();
                        }
                      }}
                      placeholder="LaTeX term"
                      value={answers[step.id] ?? ""}
                    />
                    {step.afterLatex ? <Math latex={step.afterLatex} /> : <span />}
                  </div>
                  {showHint ? (
                    <div className="flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950">
                      <Lightbulb
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{step.hintMarkdown}</span>
                    </div>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite" className="min-h-6 text-sm">
          {status === "incorrect" ? (
            <span className="inline-flex items-center gap-2 text-foreground">
              <CircleAlert className="size-4 text-review" aria-hidden="true" />
              Try that step again.
            </span>
          ) : null}
          {completed ? (
            <span className="inline-flex items-center gap-2 text-primary">
              <Check className="size-4" aria-hidden="true" />
              Derivation complete.
            </span>
          ) : null}
        </div>
        <Button disabled={completed || !activeStep} onClick={checkActiveStep}>
          Check step
        </Button>
      </div>
    </section>
  );
}
