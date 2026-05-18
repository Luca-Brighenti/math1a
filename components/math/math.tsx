"use client";

import { BlockMath, InlineMath } from "react-katex";
import { cn } from "@/lib/utils";
import { MathErrorBoundary } from "./math-error-boundary";

interface SharedMathProps {
  "aria-label"?: string;
  className?: string;
  fallbackText?: string;
  latex: string;
}

function MathFallback({ className, latex }: { className?: string; latex: string }) {
  return (
    <code
      className={cn(
        "rounded border border-red-300 bg-red-50 px-1.5 py-1 font-mono text-sm text-red-800",
        className
      )}
    >
      {latex}
    </code>
  );
}

export function Math({
  "aria-label": ariaLabel,
  className,
  fallbackText,
  latex
}: SharedMathProps) {
  const fallback = <MathFallback className={className} latex={fallbackText ?? latex} />;

  return (
    <MathErrorBoundary fallback={fallback}>
      <span
        aria-label={ariaLabel ?? `Math expression: ${latex}`}
        className={cn("inline-block align-middle", className)}
        role="math"
      >
        <InlineMath math={latex} renderError={() => fallback} />
      </span>
    </MathErrorBoundary>
  );
}

export function MathBlock({
  "aria-label": ariaLabel,
  className,
  fallbackText,
  latex
}: SharedMathProps) {
  const fallback = <MathFallback className={className} latex={fallbackText ?? latex} />;

  return (
    <MathErrorBoundary fallback={fallback}>
      <div
        aria-label={ariaLabel ?? `Math expression: ${latex}`}
        className={cn(
          "overflow-x-auto rounded-md border border-border bg-white/70 px-4 py-3 text-center",
          className
        )}
        role="math"
      >
        <BlockMath math={latex} renderError={() => fallback} />
      </div>
    </MathErrorBoundary>
  );
}
