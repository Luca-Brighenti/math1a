"use client";

import { Calculator, Sigma } from "lucide-react";
import * as React from "react";
import { Math as InlineMath } from "@/components/math";
import { Button } from "@/components/ui/button";
import { WidgetFrame, useWidgetXp } from "../shared";
import { FunctionPlotPanel } from "../shared/function-plot-panel";

interface FullCourseTopicWidgetProps {
  widgetKey: string;
}

const WIDGET_COPY: Record<
  string,
  { title: string; challenge: string; explain: string; fn: string }
> = {
  "line-plane-explorer": {
    title: "Line and Plane Explorer",
    challenge: "Move the parameter to make the point land on the target line.",
    explain:
      "Lines and planes are affine sets: a fixed point plus one or more direction vectors. The parameter controls how far you move along the direction.",
    fn: "x"
  },
  "scalar-triple-volume": {
    title: "Scalar Triple Product and Volume Lab",
    challenge: "Increase the height parameter until the volume checkpoint is met.",
    explain:
      "The scalar triple product measures signed volume. Its absolute value is the volume of the parallelepiped spanned by the three vectors.",
    fn: "abs(x^3-x)"
  },
  "point-plane-distance": {
    title: "Point-Plane Distance Lab",
    challenge:
      "Move the point away from the plane until the distance threshold is met.",
    explain:
      "Point-plane distance is the absolute signed projection of the point offset onto the plane normal, divided by the normal length.",
    fn: "abs(x-1)"
  },
  "complex-roots-loci": {
    title: "Complex Roots and Loci",
    challenge: "Adjust the modulus until the root radius matches the displayed target.",
    explain:
      "Complex multiplication scales moduli and adds arguments. Roots divide the argument and take the corresponding root of the modulus.",
    fn: "sqrt(abs(x))"
  },
  "matrix-inverse-determinant": {
    title: "Matrix Inverse and Determinant Trainer",
    challenge: "Choose a non-zero determinant so the matrix is invertible.",
    explain:
      "A 2 by 2 matrix is invertible exactly when its determinant is non-zero. The determinant also gives the signed area scale.",
    fn: "x^2-1"
  },
  "parameter-gaussian-trainer": {
    title: "Parameter System and Gaussian Elimination Trainer",
    challenge: "Move the parameter away from the singular case before row reducing.",
    explain:
      "Gaussian elimination preserves the solution set while exposing pivots, free variables, inconsistent rows, and parameter cases.",
    fn: "x^2-4"
  },
  "function-inequality-refresher": {
    title: "Function and Inequality Refresher",
    challenge: "Set the boundary so the sign chart changes at the root.",
    explain:
      "Inequality questions are solved by locating boundary points, checking signs on intervals, and writing the solution set carefully.",
    fn: "x^2-1"
  },
  "continuity-ivt": {
    title: "Continuity and IVT Visualiser",
    challenge: "Move the interval endpoint until the graph crosses zero.",
    explain:
      "The Intermediate Value Theorem applies on a continuous closed interval when the target value lies between the endpoint values.",
    fn: "x^3-x"
  },
  "limit-explorer": {
    title: "Limit Explorer",
    challenge: "Reduce the tolerance until the output band is visibly controlled.",
    explain:
      "A limit statement says function values can be forced into any epsilon band by choosing inputs close enough to the point.",
    fn: "sin(x)/x"
  },
  "secant-tangent": {
    title: "Secant to Tangent Explorer",
    challenge: "Move h near zero and watch the secant slope settle.",
    explain:
      "The derivative is the limiting slope of secant lines. The visual target is convergence, not just a small h.",
    fn: "x^2"
  },
  "implicit-differentiation": {
    title: "Implicit Differentiation Walk-through",
    challenge: "Move through the derivative balance without treating y as constant.",
    explain:
      "Implicit differentiation applies the chain rule to y-dependent terms and then solves algebraically for dy/dx.",
    fn: "sqrt(abs(1-x^2))"
  },
  "related-rates": {
    title: "Related Rates Scenario",
    challenge: "Adjust one rate and watch the linked rate respond.",
    explain:
      "Related rates start from a geometric equation, differentiate with respect to time, then substitute known instantaneous values.",
    fn: "sqrt(abs(x))"
  },
  "mvt-optimization": {
    title: "MVT and Optimisation Explorer",
    challenge:
      "Move the sample point until the tangent slope matches the secant slope.",
    explain:
      "The Mean Value Theorem links an average rate over an interval to an instantaneous rate inside the interval.",
    fn: "x^3-2*x"
  },
  "inverse-function": {
    title: "Inverse Function Visualiser",
    challenge:
      "Move the slider so the function passes the horizontal-line test locally.",
    explain:
      "A function has an inverse on intervals where it is one-to-one. The inverse function theorem also requires a non-zero derivative.",
    fn: "exp(x)"
  },
  "curve-sketching": {
    title: "Curve Sketching Lab",
    challenge: "Move the parameter to reveal a turning point or asymptotic trend.",
    explain:
      "Curve sketching combines intercepts, asymptotes, derivative sign, concavity, and domain restrictions.",
    fn: "x^3-3*x"
  },
  "integration-technique": {
    title: "Integration Technique Trainer",
    challenge: "Move n high enough that the approximation stabilises.",
    explain:
      "Integration questions start by choosing the technique: Riemann sum, FTC, substitution, parts, or comparison for improper integrals.",
    fn: "x^2"
  },
  "riemann-sum": {
    title: "Riemann Sum Lab",
    challenge: "Move n high enough that the rectangular approximation stabilises.",
    explain:
      "Riemann sums approximate signed area with rectangles. The definite integral is the limiting value as the mesh gets finer.",
    fn: "x^2"
  },
  "log-exp": {
    title: "Log and Exponential Explorer",
    challenge: "Move the input and compare exponential growth with logarithmic growth.",
    explain:
      "Logarithms are inverse to exponentials. Their algebra controls differentiation, integration, and indeterminate powers.",
    fn: "exp(x)"
  },
  hyperbolic: {
    title: "Hyperbolic Function Visualiser",
    challenge: "Move x away from zero and compare sinh and cosh growth.",
    explain:
      "Hyperbolic functions mirror trigonometric identities with exponential definitions and sign changes in key formulae.",
    fn: "(exp(x)+exp(-x))/2"
  },
  "maple-sandbox": {
    title: "Maple-Style Command Sandbox",
    challenge: "Evaluate a supported command successfully.",
    explain:
      "The sandbox is local and math.js-backed. It supports arithmetic-style expressions and clearly marks unsupported Maple features.",
    fn: "x"
  },
  "revision-gauntlet": {
    title: "Revision Gauntlet",
    challenge: "Raise the checkpoint and then attempt the linked mixed questions.",
    explain:
      "Revision mode mixes algebra and calculus prompts so recall, computation, and proof setup are practised in exam order.",
    fn: "x^3-3*x"
  },
  "proof-step-fill": {
    title: "Proof Step Trainer",
    challenge: "Move through the proof structure from hypothesis to conclusion.",
    explain:
      "Proof tasks are solved by naming the hypothesis, applying a justified transformation, and stating the conclusion.",
    fn: "x"
  },
  "active-recall": {
    title: "Active Recall Checkpoint",
    challenge: "Raise confidence after recalling the formal statement.",
    explain:
      "Active recall converts a passive note into a remembered fact by asking you to state the condition and use case before seeing the answer.",
    fn: "x"
  }
};

export function FullCourseTopicWidget({ widgetKey }: FullCourseTopicWidgetProps) {
  const fallbackCopy = WIDGET_COPY["active-recall"]!;
  const copy = WIDGET_COPY[widgetKey] ?? fallbackCopy;
  const [value, setValue] = React.useState(1);
  const [command, setCommand] = React.useState("2 + 3 * 4");
  const [sandboxResult, setSandboxResult] = React.useState("");
  const completed =
    widgetKey === "maple-sandbox" ? sandboxResult.length > 0 : value >= 2;
  const widgetXp = useWidgetXp(widgetKey, 15);

  async function evaluateCommand() {
    const { evaluate } = await import("mathjs");
    try {
      const normalised = command
        .replace(/^evalf\((.*)\)$/i, "$1")
        .replace(/^simplify\((.*)\)$/i, "$1");
      setSandboxResult(String(evaluate(normalised)));
    } catch {
      setSandboxResult("Unsupported command in the local sandbox.");
    }
  }

  return (
    <WidgetFrame
      challenge={copy.challenge}
      completed={completed}
      explain={
        <p>
          {copy.explain} Formal anchor:{" "}
          <InlineMath latex="condition\\Rightarrow result" />.
        </p>
      }
      onAwardXp={widgetXp.award}
      title={copy.title}
      xp={15}
    >
      <div className="grid gap-4 xl:grid-cols-[minmax(280px,1fr)_320px]">
        <FunctionPlotPanel fn={copy.fn} xDomain={[-3, 3]} yDomain={[-4, 6]} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <label className="grid gap-2 text-sm">
            <span className="flex items-center justify-between">
              Parameter
              <span className="font-mono">{value.toFixed(1)}</span>
            </span>
            <input
              aria-label={`${copy.title} parameter`}
              className="min-h-11 accent-primary"
              max={3}
              min={0}
              onChange={(event) => setValue(Number(event.target.value))}
              step={0.1}
              type="range"
              value={value}
            />
          </label>
          <div className="rounded-md border border-border bg-white p-3 text-sm">
            <p className="font-medium">Live feedback</p>
            <p className="mt-1 text-muted-foreground">
              Current checkpoint value: <InlineMath latex={`${value.toFixed(1)}`} />.
              Complete the challenge at 2.0 or higher.
            </p>
          </div>
          {widgetKey === "maple-sandbox" ? (
            <div className="space-y-2">
              <label className="grid gap-1 text-sm">
                Maple-style command
                <input
                  aria-label="Maple-style command"
                  className="min-h-11 rounded-md border border-border bg-white px-3 py-2 font-mono"
                  onChange={(event) => setCommand(event.target.value)}
                  value={command}
                />
              </label>
              <Button onClick={evaluateCommand} type="button">
                <Calculator className="size-4" aria-hidden="true" />
                Evaluate locally
              </Button>
              <p className="min-h-6 font-mono text-sm">{sandboxResult}</p>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-md border border-border bg-white p-3 text-sm">
              <Sigma className="size-4 text-primary" aria-hidden="true" />
              Use the slider and graph together before attempting the linked practice
              set.
            </div>
          )}
        </div>
      </div>
    </WidgetFrame>
  );
}
