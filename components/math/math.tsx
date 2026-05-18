"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { MathErrorBoundary } from "./math-error-boundary";

interface SharedMathProps {
  "aria-label"?: string;
  className?: string;
  fallbackText?: string;
  latex: string;
}

interface ReactKatexProps {
  math: string;
  renderError?: (error: Error) => React.ReactNode;
}

interface ReactKatexComponents {
  BlockMath: React.ComponentType<ReactKatexProps>;
  InlineMath: React.ComponentType<ReactKatexProps>;
}

let cachedReactKatex: ReactKatexComponents | null = null;
let reactKatexPromise: Promise<ReactKatexComponents> | null = null;

function loadReactKatex() {
  reactKatexPromise ??= import("react-katex").then((module) => ({
    BlockMath: module.BlockMath as React.ComponentType<ReactKatexProps>,
    InlineMath: module.InlineMath as React.ComponentType<ReactKatexProps>
  }));

  return reactKatexPromise;
}

function useReactKatex() {
  const [components, setComponents] = React.useState<ReactKatexComponents | null>(
    cachedReactKatex
  );

  React.useEffect(() => {
    let active = true;

    void loadReactKatex().then((loaded) => {
      cachedReactKatex = loaded;
      if (active) {
        setComponents(loaded);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return components;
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
  const reactKatex = useReactKatex();
  const fallback = <MathFallback className={className} latex={fallbackText ?? latex} />;
  const InlineMath = reactKatex?.InlineMath;

  return (
    <MathErrorBoundary fallback={fallback}>
      <span
        aria-label={ariaLabel ?? `Math expression: ${latex}`}
        className={cn("inline-block align-middle", className)}
        role="math"
      >
        {InlineMath ? (
          <InlineMath math={latex} renderError={() => fallback} />
        ) : (
          fallback
        )}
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
  const reactKatex = useReactKatex();
  const fallback = <MathFallback className={className} latex={fallbackText ?? latex} />;
  const BlockMath = reactKatex?.BlockMath;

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
        {BlockMath ? <BlockMath math={latex} renderError={() => fallback} /> : fallback}
      </div>
    </MathErrorBoundary>
  );
}
