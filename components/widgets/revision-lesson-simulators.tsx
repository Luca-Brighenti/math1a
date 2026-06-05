"use client";

import * as React from "react";
import { MathBlock, MathText } from "@/components/math";
import { Button } from "@/components/ui/button";
import { SliderField } from "./shared/widget-frame";

function round(value: number, digits = 2) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

// Revision simulators intentionally drop the WidgetFrame mini-challenge / XP
// claim block — revision lessons are graded by completion of all four lesson
// steps rather than by per-widget challenges. `challenge`, `completed`, and
// `widgetKey` are still accepted for now so the 13 existing call sites keep
// compiling without churn; they are not rendered.
function RevisionFrame({
  children,
  explain,
  formula,
  title
}: {
  children: React.ReactNode;
  challenge?: string;
  completed?: boolean;
  explain: string;
  formula: string;
  title: string;
  widgetKey?: string;
}) {
  return (
    <section
      aria-labelledby={`${slugifyTitle(title)}-title`}
      className="rounded-lg border border-border bg-white/82 p-4 shadow-sm"
    >
      <header className="flex flex-col gap-1">
        <p className="font-mono text-xs uppercase tracking-normal text-primary">
          Interactive lab
        </p>
        <h2
          className="text-lg font-semibold"
          id={`${slugifyTitle(title)}-title`}
        >
          {title}
        </h2>
      </header>

      <div className="mt-4 grid gap-4">
        <div className="min-h-[260px] rounded-md border-2 border-rim bg-white p-3 shadow-hard-sm">
          {children}
        </div>
        <div className="rounded-md border-2 border-rim bg-surface-soft p-3 shadow-hard-sm">
          <p className="font-mono text-[0.66rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
            Live rule
          </p>
          <div className="mt-2 overflow-x-auto">
            <MathBlock latex={formula} />
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-md border border-border bg-white px-3 py-3 text-sm leading-6 text-muted-foreground">
        <MathText as="div" text={explain} />
      </div>
    </section>
  );
}

function slugifyTitle(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

type InequalityMode = "absolute" | "polynomial" | "rational";
type InequalityOperator = "<" | "<=" | ">" | ">=";

const OPERATOR_LABELS: Record<InequalityOperator, string> = {
  "<": "<",
  "<=": "≤",
  ">": ">",
  ">=": "≥"
};

const OPERATOR_LATEX: Record<InequalityOperator, string> = {
  "<": "<",
  "<=": "\\le",
  ">": ">",
  ">=": "\\ge"
};

// A boundary point on the number line is either a numerator zero (where the
// expression equals zero — included only for non-strict inequalities) or a
// denominator zero (always excluded because the expression is undefined there).
type BoundaryKind = "numerator" | "denominator";

interface Boundary {
  value: number;
  kind: BoundaryKind;
}

function isStrict(op: InequalityOperator) {
  return op === "<" || op === ">";
}

function operatorAccepts(op: InequalityOperator, value: number) {
  // value is the expression evaluated at a test point; we want to know whether
  // it satisfies (expression op 0).
  const eps = 1e-9;
  if (!Number.isFinite(value)) return false;
  switch (op) {
    case "<":
      return value < -eps;
    case "<=":
      return value < eps;
    case ">":
      return value > eps;
    case ">=":
      return value > -eps;
  }
}

function formatInterval(lower: number, upper: number, openLow: boolean, openHigh: boolean) {
  const left = openLow ? "(" : "[";
  const right = openHigh ? ")" : "]";
  const lowStr = lower === -Infinity ? "-\\infty" : numberLatex(lower);
  const highStr = upper === Infinity ? "\\infty" : numberLatex(upper);
  return `${left}${lowStr},${highStr}${right}`;
}

function numberLatex(value: number) {
  if (Math.abs(value - Math.round(value)) < 1e-9) {
    return String(Math.round(value));
  }
  return value.toFixed(2);
}

// Walk the boundary points left-to-right and emit the solution as a union of
// intervals whose sign satisfies the inequality. Boundary inclusion depends on
// both the operator and the boundary kind (denominator zeros are always open).
function solveByBoundaries(
  evaluate: (x: number) => number,
  boundaries: Boundary[],
  op: InequalityOperator
) {
  const sorted = [...boundaries].sort((a, b) => a.value - b.value);
  const endpoints = [-Infinity, ...sorted.map((b) => b.value), Infinity];
  const intervals: { lower: number; upper: number; openLow: boolean; openHigh: boolean }[] = [];

  for (let i = 0; i < endpoints.length - 1; i += 1) {
    const lower = endpoints[i]!;
    const upper = endpoints[i + 1]!;
    const testX = pickTestValue(lower, upper);
    const value = evaluate(testX);
    if (!operatorAccepts(op, value)) continue;
    // For a numerator zero with a non-strict operator, the boundary is included.
    // Denominator zeros and strict operators always give open endpoints.
    const lowerBoundary = i === 0 ? null : sorted[i - 1]!;
    const upperBoundary = i === endpoints.length - 2 ? null : sorted[i]!;
    const openLow =
      lowerBoundary === null ||
      lowerBoundary.kind === "denominator" ||
      isStrict(op);
    const openHigh =
      upperBoundary === null ||
      upperBoundary.kind === "denominator" ||
      isStrict(op);
    intervals.push({ lower, upper, openLow, openHigh });
  }

  // Merge adjacent intervals that share a non-excluded boundary (this happens
  // when a numerator zero satisfies the inequality and both flanking intervals
  // are part of the solution).
  const merged: typeof intervals = [];
  for (const interval of intervals) {
    const previous = merged[merged.length - 1];
    if (previous && previous.upper === interval.lower && !previous.openHigh && !interval.openLow) {
      previous.upper = interval.upper;
      previous.openHigh = interval.openHigh;
    } else {
      merged.push({ ...interval });
    }
  }

  // Numerator zeros where the expression equals zero satisfy ≤ 0 and ≥ 0 but
  // not strict operators. If such a zero isn't already covered by an interval
  // we just built, insert it as a closed singleton point so the solution set
  // is complete (e.g. {0} ∪ [3, ∞) for x²(x − 3) ≥ 0).
  if (!isStrict(op)) {
    for (const boundary of sorted) {
      if (boundary.kind !== "numerator") continue;
      const alreadyCovered = merged.some((interval) => {
        const lowOk = interval.openLow
          ? boundary.value > interval.lower
          : boundary.value >= interval.lower;
        const highOk = interval.openHigh
          ? boundary.value < interval.upper
          : boundary.value <= interval.upper;
        return lowOk && highOk;
      });
      if (!alreadyCovered) {
        merged.push({
          lower: boundary.value,
          upper: boundary.value,
          openLow: false,
          openHigh: false
        });
      }
    }
    merged.sort((a, b) => a.lower - b.lower);
  }

  return merged;
}

function pickTestValue(lower: number, upper: number) {
  if (lower === -Infinity && upper === Infinity) return 0;
  if (lower === -Infinity) return upper - 1;
  if (upper === Infinity) return lower + 1;
  return (lower + upper) / 2;
}

function intervalLatex(intervals: ReturnType<typeof solveByBoundaries>) {
  if (intervals.length === 0) return "\\varnothing";
  return intervals
    .map((interval) => {
      // Render a degenerate interval [a, a] as the singleton set {a} so the
      // solution to e.g. x²(x − 3) ≥ 0 reads {0} ∪ [3, ∞) instead of [0,0] ∪ [3,∞).
      if (
        interval.lower === interval.upper &&
        !interval.openLow &&
        !interval.openHigh
      ) {
        return `\\{${numberLatex(interval.lower)}\\}`;
      }
      return formatInterval(interval.lower, interval.upper, interval.openLow, interval.openHigh);
    })
    .join("\\cup");
}

interface NumberLineProps {
  ariaLabel: string;
  boundaries: Boundary[];
  domainMax: number;
  domainMin: number;
  operator: InequalityOperator;
  solution: ReturnType<typeof solveByBoundaries>;
  testPoint?: { x: number; satisfies: boolean };
}

function NumberLine({
  ariaLabel,
  boundaries,
  domainMax,
  domainMin,
  operator,
  solution,
  testPoint
}: NumberLineProps) {
  const width = 360;
  const padX = 24;
  const lineY = 62;
  const span = domainMax - domainMin;
  const toX = (value: number) => padX + ((value - domainMin) / span) * (width - 2 * padX);
  const tickValues = Array.from({ length: span + 1 }, (_, index) => domainMin + index);
  const strict = isStrict(operator);

  return (
    <svg
      aria-label={ariaLabel}
      className="w-full"
      role="img"
      viewBox={`0 0 ${width} 110`}
    >
      <line className="stroke-rim" strokeWidth="2" x1={padX} x2={width - padX} y1={lineY} y2={lineY} />
      {/* Arrows at the ends of the axis */}
      <polygon
        className="fill-rim"
        points={`${padX - 6},${lineY} ${padX},${lineY - 5} ${padX},${lineY + 5}`}
      />
      <polygon
        className="fill-rim"
        points={`${width - padX + 6},${lineY} ${width - padX},${lineY - 5} ${width - padX},${lineY + 5}`}
      />

      {/* Shaded solution intervals. We clamp the rendered band to the visible domain. */}
      {solution.map((interval, index) => {
        const lo = Math.max(interval.lower, domainMin);
        const hi = Math.min(interval.upper, domainMax);
        if (hi <= lo) return null;
        return (
          <rect
            className="fill-success/35"
            height={18}
            key={index}
            width={toX(hi) - toX(lo)}
            x={toX(lo)}
            y={lineY - 9}
          />
        );
      })}

      {/* Tick marks and labels */}
      {tickValues.map((value) => (
        <g key={value}>
          <line
            className="stroke-rim/40"
            x1={toX(value)}
            x2={toX(value)}
            y1={lineY - 4}
            y2={lineY + 4}
          />
          {value % 2 === 0 ? (
            <text
              className="fill-ink-muted font-mono text-[9px]"
              textAnchor="middle"
              x={toX(value)}
              y={lineY + 18}
            >
              {value}
            </text>
          ) : null}
        </g>
      ))}

      {/* Boundary point markers — open for excluded, closed for included. */}
      {boundaries.map((boundary) => {
        // Numerator zeros are included only for non-strict operators; denominator
        // zeros are always excluded.
        const included = boundary.kind === "numerator" && !strict;
        return (
          <g key={`${boundary.kind}-${boundary.value}`}>
            <circle
              className={included ? "fill-rim stroke-rim" : "fill-white stroke-rim"}
              cx={toX(boundary.value)}
              cy={lineY}
              r={6}
              strokeWidth="2"
            />
            <text
              className="fill-rim font-mono text-[10px] font-bold"
              textAnchor="middle"
              x={toX(boundary.value)}
              y={lineY - 14}
            >
              {numberLatex(boundary.value)}
            </text>
            {boundary.kind === "denominator" ? (
              <text
                className="fill-review font-mono text-[7px]"
                textAnchor="middle"
                x={toX(boundary.value)}
                y={lineY + 32}
              >
                undef
              </text>
            ) : null}
          </g>
        );
      })}

      {/* Test point dot above the line, coloured by whether it lies in the solution. */}
      {testPoint ? (
        <g>
          <circle
            className={testPoint.satisfies ? "fill-success" : "fill-review"}
            cx={toX(testPoint.x)}
            cy={lineY - 28}
            r={7}
          />
          <text
            className="fill-rim font-mono text-[9px] font-bold"
            textAnchor="middle"
            x={toX(testPoint.x)}
            y={lineY - 38}
          >
            test
          </text>
        </g>
      ) : null}
    </svg>
  );
}

interface PolynomialPreset {
  label: string;
  description: string;
  factorLabels: string[];
  factorOf: (x: number) => number[];
  zeros: number[];
  promptLatex: string;
}

const POLYNOMIAL_PRESETS: PolynomialPreset[] = [
  {
    label: "x(x − 1)",
    description: "Two distinct simple roots — the textbook sign-chart example.",
    factorLabels: ["x", "x-1"],
    factorOf: (x) => [x, x - 1],
    zeros: [0, 1],
    promptLatex: "x(x-1)"
  },
  {
    label: "(x + 2)(x − 1)",
    description: "Two simple roots, one negative — practises sign at far-left interval.",
    factorLabels: ["x+2", "x-1"],
    factorOf: (x) => [x + 2, x - 1],
    zeros: [-2, 1],
    promptLatex: "(x+2)(x-1)"
  },
  {
    label: "x²(x − 3)",
    description:
      "A repeated factor x² stays ≥ 0, so the sign does NOT flip at x = 0. This is why the alternating-sign shortcut breaks; the sign chart is safer.",
    factorLabels: ["x^2", "x-3"],
    factorOf: (x) => [x * x, x - 3],
    zeros: [0, 3],
    promptLatex: "x^2(x-3)"
  }
];

interface RationalPreset {
  label: string;
  description: string;
  factorLabels: string[];
  factorOf: (x: number) => { numerator: number[]; denominator: number[] };
  numeratorZeros: number[];
  denominatorZeros: number[];
  promptLatex: string;
}

const RATIONAL_PRESETS: RationalPreset[] = [
  {
    label: "(x − 1)/(x + 1)",
    description: "One numerator zero, one denominator zero.",
    factorLabels: ["x-1", "x+1"],
    factorOf: (x) => ({ numerator: [x - 1], denominator: [x + 1] }),
    numeratorZeros: [1],
    denominatorZeros: [-1],
    promptLatex: "\\dfrac{x-1}{x+1}"
  },
  {
    label: "(x + 1)/(x − 2)",
    description: "Numerator and denominator zeros on opposite sides of zero.",
    factorLabels: ["x+1", "x-2"],
    factorOf: (x) => ({ numerator: [x + 1], denominator: [x - 2] }),
    numeratorZeros: [-1],
    denominatorZeros: [2],
    promptLatex: "\\dfrac{x+1}{x-2}"
  },
  {
    label: "(x − 1)(x + 2)/(x − 3)",
    description: "Two numerator zeros, one denominator zero — three boundaries total.",
    factorLabels: ["x-1", "x+2", "x-3"],
    factorOf: (x) => ({ numerator: [x - 1, x + 2], denominator: [x - 3] }),
    numeratorZeros: [1, -2],
    denominatorZeros: [3],
    promptLatex: "\\dfrac{(x-1)(x+2)}{x-3}"
  }
];

function signGlyph(value: number) {
  const eps = 1e-9;
  if (Math.abs(value) < eps) return "0";
  return value > 0 ? "+" : "−";
}

interface SignChartRow {
  label: string;
  signs: string[];
}

interface SignChartProps {
  intervalLabels: string[];
  combinedLabel: string;
  combinedSigns: string[];
  factorRows: SignChartRow[];
  highlight: boolean[];
}

function SignChart({
  intervalLabels,
  combinedLabel,
  combinedSigns,
  factorRows,
  highlight
}: SignChartProps) {
  return (
    <div className="overflow-x-auto rounded-md border-2 border-rim bg-white shadow-hard-sm">
      <table className="w-full text-center font-mono text-xs">
        <thead>
          <tr className="bg-surface-soft">
            <th className="border-b-2 border-rim px-3 py-2 text-left font-bold">
              Factor / interval
            </th>
            {intervalLabels.map((label, index) => (
              <th
                className={
                  highlight[index]
                    ? "border-b-2 border-rim bg-success/20 px-3 py-2 font-bold"
                    : "border-b-2 border-rim px-3 py-2 font-bold"
                }
                key={index}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {factorRows.map((row) => (
            <tr key={row.label}>
              <td className="border-b border-rim/30 px-3 py-2 text-left font-semibold text-ink-muted">
                <MathText text={`$${row.label}$`} />
              </td>
              {row.signs.map((sign, index) => (
                <td
                  className={
                    highlight[index]
                      ? "border-b border-rim/30 bg-success/10 px-3 py-2"
                      : "border-b border-rim/30 px-3 py-2"
                  }
                  key={index}
                >
                  {sign}
                </td>
              ))}
            </tr>
          ))}
          <tr className="bg-rim/5">
            <td className="px-3 py-2 text-left font-bold text-foreground">
              <MathText text={`$${combinedLabel}$`} />
            </td>
            {combinedSigns.map((sign, index) => (
              <td
                className={
                  highlight[index]
                    ? "bg-success/25 px-3 py-2 text-base font-bold text-foreground"
                    : "px-3 py-2 text-base font-bold text-foreground"
                }
                key={index}
              >
                {sign}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function ModeTab({
  active,
  children,
  onClick
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Button
      aria-pressed={active}
      className={
        active
          ? "btn-tactile border-2 border-rim bg-primary text-white"
          : "btn-tactile border-2 border-rim bg-surface"
      }
      onClick={onClick}
      type="button"
      variant={active ? "default" : "outline"}
    >
      {children}
    </Button>
  );
}

function OperatorToggle({
  onChange,
  value
}: {
  onChange: (value: InequalityOperator) => void;
  value: InequalityOperator;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
        Operator
      </span>
      {(Object.keys(OPERATOR_LABELS) as InequalityOperator[]).map((op) => (
        <Button
          aria-pressed={value === op}
          className={
            value === op
              ? "border-2 border-rim bg-primary text-white"
              : "border-2 border-rim bg-surface"
          }
          key={op}
          onClick={() => onChange(op)}
          type="button"
          variant={value === op ? "default" : "outline"}
        >
          {OPERATOR_LABELS[op]} 0
        </Button>
      ))}
    </div>
  );
}

export function RevisionInequalitySimulator() {
  const [mode, setMode] = React.useState<InequalityMode>("absolute");
  const [operator, setOperator] = React.useState<InequalityOperator>("<");

  // Absolute-value mode state
  const [absAnchor, setAbsAnchor] = React.useState(-1);
  const [absRadius, setAbsRadius] = React.useState(3);
  const [absTestPoint, setAbsTestPoint] = React.useState(-2);

  // Polynomial mode state
  const [polynomialPresetIndex, setPolynomialPresetIndex] = React.useState(0);

  // Rational mode state
  const [rationalPresetIndex, setRationalPresetIndex] = React.useState(0);

  // Track which modes the student has visited so the mini-challenge can require
  // touching at least two of the three. Updated in switchMode (the click
  // handler) rather than an effect to avoid cascading renders.
  const [modesVisited, setModesVisited] = React.useState<Set<InequalityMode>>(
    () => new Set(["absolute"])
  );

  function switchMode(next: InequalityMode) {
    setMode(next);
    setModesVisited((previous) => {
      if (previous.has(next)) return previous;
      const updated = new Set(previous);
      updated.add(next);
      return updated;
    });
  }

  const completed = modesVisited.size >= 2;

  let content: React.ReactNode;
  let formula: string;

  if (mode === "absolute") {
    // |x - a| op delta gives a symmetric interval around a. We translate the
    // inequality into an "expression op 0" form so the same solver applies.
    const evaluateInsideMinusDelta = (x: number) => Math.abs(x - absAnchor) - absRadius;
    const boundaries: Boundary[] = [
      { value: absAnchor - absRadius, kind: "numerator" },
      { value: absAnchor + absRadius, kind: "numerator" }
    ];
    const solution = solveByBoundaries(evaluateInsideMinusDelta, boundaries, operator);
    const inSolution = solution.some((interval) => {
      const lowOk = interval.openLow ? absTestPoint > interval.lower : absTestPoint >= interval.lower;
      const highOk = interval.openHigh ? absTestPoint < interval.upper : absTestPoint <= interval.upper;
      return lowOk && highOk;
    });
    formula = `|x-${numberLatex(absAnchor)}|${OPERATOR_LATEX[operator]}${numberLatex(absRadius)} \\;\\Longleftrightarrow\\; x\\in ${intervalLatex(solution)}`;
    content = (
      <div className="grid gap-4">
        <MathBlock latex={`|x-(${numberLatex(absAnchor)})|${OPERATOR_LATEX[operator]}${numberLatex(absRadius)}`} />
        <NumberLine
          ariaLabel="Absolute-value inequality on the number line"
          boundaries={boundaries}
          domainMax={8}
          domainMin={-8}
          operator={operator}
          solution={solution}
          testPoint={{ x: absTestPoint, satisfies: inSolution }}
        />
        <div className="grid gap-3 sm:grid-cols-3">
          <SliderField
            label="Anchor a"
            max={6}
            min={-6}
            onChange={setAbsAnchor}
            step={0.5}
            value={absAnchor}
          />
          <SliderField
            label="Radius δ"
            max={6}
            min={0.5}
            onChange={setAbsRadius}
            step={0.5}
            value={absRadius}
          />
          <SliderField
            label="Test point x"
            max={8}
            min={-8}
            onChange={setAbsTestPoint}
            step={0.5}
            value={absTestPoint}
          />
        </div>
        <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-6">
          <MathText
            text={`Read \`|x-${numberLatex(absAnchor)}|${OPERATOR_LATEX[operator] === "<" ? "<" : OPERATOR_LATEX[operator]}${numberLatex(absRadius)}\` as: the distance between $x$ and $${numberLatex(absAnchor)}$ is ${operator === "<" ? "less than" : operator === "<=" ? "at most" : operator === ">" ? "greater than" : "at least"} $${numberLatex(absRadius)}$.`}
          />
          <p className="mt-2">
            <span className="font-semibold">Test point at x = {numberLatex(absTestPoint)}:</span>{" "}
            <span className={inSolution ? "text-success" : "text-review"}>
              {inSolution ? "satisfies the inequality." : "does NOT satisfy the inequality."}
            </span>
          </p>
        </div>
      </div>
    );
  } else if (mode === "polynomial") {
    const preset = POLYNOMIAL_PRESETS[polynomialPresetIndex]!;
    const evaluate = (x: number) => preset.factorOf(x).reduce((product, factor) => product * factor, 1);
    const boundaries: Boundary[] = preset.zeros.map((value) => ({ value, kind: "numerator" }));
    const solution = solveByBoundaries(evaluate, boundaries, operator);
    const sortedZeros = [...preset.zeros].sort((a, b) => a - b);
    const endpoints = [-Infinity, ...sortedZeros, Infinity];
    const intervalLabels = endpoints.slice(0, -1).map((lower, index) => {
      const upper = endpoints[index + 1]!;
      const lowStr = lower === -Infinity ? "-∞" : numberLatex(lower);
      const highStr = upper === Infinity ? "∞" : numberLatex(upper);
      return `(${lowStr}, ${highStr})`;
    });
    const testValues = endpoints.slice(0, -1).map((lower, index) => pickTestValue(lower, endpoints[index + 1]!));
    const factorRows: SignChartRow[] = preset.factorLabels.map((label, factorIndex) => ({
      label,
      signs: testValues.map((testX) => signGlyph(preset.factorOf(testX)[factorIndex]!))
    }));
    const combinedSigns = testValues.map((testX) => signGlyph(evaluate(testX)));
    const highlight = testValues.map((testX) => operatorAccepts(operator, evaluate(testX)));

    formula = `${preset.promptLatex} ${OPERATOR_LATEX[operator]} 0 \\;\\Longleftrightarrow\\; x\\in ${intervalLatex(solution)}`;
    content = (
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Polynomial
          </span>
          {POLYNOMIAL_PRESETS.map((option, index) => (
            <Button
              aria-pressed={polynomialPresetIndex === index}
              className={
                polynomialPresetIndex === index
                  ? "border-2 border-rim bg-primary text-white"
                  : "border-2 border-rim bg-surface"
              }
              key={option.label}
              onClick={() => setPolynomialPresetIndex(index)}
              type="button"
              variant={polynomialPresetIndex === index ? "default" : "outline"}
            >
              {option.label}
            </Button>
          ))}
        </div>
        <p className="rounded-md border border-rim/30 bg-surface-soft px-3 py-2 text-xs leading-5 text-ink-muted">
          {preset.description}
        </p>
        <MathBlock latex={`${preset.promptLatex} ${OPERATOR_LATEX[operator]} 0`} />
        <NumberLine
          ariaLabel="Polynomial inequality sign chart"
          boundaries={boundaries}
          domainMax={6}
          domainMin={-6}
          operator={operator}
          solution={solution}
        />
        <SignChart
          combinedLabel={`${preset.promptLatex}`}
          combinedSigns={combinedSigns}
          factorRows={factorRows}
          highlight={highlight}
          intervalLabels={intervalLabels}
        />
      </div>
    );
  } else {
    const preset = RATIONAL_PRESETS[rationalPresetIndex]!;
    const evaluate = (x: number) => {
      const { numerator, denominator } = preset.factorOf(x);
      const num = numerator.reduce((product, factor) => product * factor, 1);
      const den = denominator.reduce((product, factor) => product * factor, 1);
      if (Math.abs(den) < 1e-12) return Number.NaN;
      return num / den;
    };
    const boundaries: Boundary[] = [
      ...preset.numeratorZeros.map((value) => ({ value, kind: "numerator" as const })),
      ...preset.denominatorZeros.map((value) => ({ value, kind: "denominator" as const }))
    ];
    const solution = solveByBoundaries(evaluate, boundaries, operator);
    const sortedBoundaries = [...boundaries].sort((a, b) => a.value - b.value);
    const endpoints = [-Infinity, ...sortedBoundaries.map((b) => b.value), Infinity];
    const intervalLabels = endpoints.slice(0, -1).map((lower, index) => {
      const upper = endpoints[index + 1]!;
      const lowStr = lower === -Infinity ? "-∞" : numberLatex(lower);
      const highStr = upper === Infinity ? "∞" : numberLatex(upper);
      return `(${lowStr}, ${highStr})`;
    });
    const testValues = endpoints.slice(0, -1).map((lower, index) => pickTestValue(lower, endpoints[index + 1]!));
    const numeratorFactorRows: SignChartRow[] = preset.factorLabels
      .slice(0, preset.numeratorZeros.length)
      .map((label, factorIndex) => ({
        label,
        signs: testValues.map((testX) => signGlyph(preset.factorOf(testX).numerator[factorIndex]!))
      }));
    const denominatorFactorRows: SignChartRow[] = preset.factorLabels
      .slice(preset.numeratorZeros.length)
      .map((label, factorIndex) => ({
        label: `${label} (denominator)`,
        signs: testValues.map((testX) => signGlyph(preset.factorOf(testX).denominator[factorIndex]!))
      }));
    const combinedSigns = testValues.map((testX) => signGlyph(evaluate(testX)));
    const highlight = testValues.map((testX) => operatorAccepts(operator, evaluate(testX)));

    formula = `${preset.promptLatex} ${OPERATOR_LATEX[operator]} 0 \\;\\Longleftrightarrow\\; x\\in ${intervalLatex(solution)}`;
    content = (
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Expression
          </span>
          {RATIONAL_PRESETS.map((option, index) => (
            <Button
              aria-pressed={rationalPresetIndex === index}
              className={
                rationalPresetIndex === index
                  ? "border-2 border-rim bg-primary text-white"
                  : "border-2 border-rim bg-surface"
              }
              key={option.label}
              onClick={() => setRationalPresetIndex(index)}
              type="button"
              variant={rationalPresetIndex === index ? "default" : "outline"}
            >
              {option.label}
            </Button>
          ))}
        </div>
        <p className="rounded-md border border-rim/30 bg-surface-soft px-3 py-2 text-xs leading-5 text-ink-muted">
          {preset.description} Denominator zeros are <span className="text-review">always excluded</span> (the
          expression is undefined there) — they appear as open circles regardless of the operator.
        </p>
        <MathBlock latex={`${preset.promptLatex} ${OPERATOR_LATEX[operator]} 0`} />
        <NumberLine
          ariaLabel="Rational inequality sign chart"
          boundaries={boundaries}
          domainMax={6}
          domainMin={-6}
          operator={operator}
          solution={solution}
        />
        <SignChart
          combinedLabel={preset.promptLatex}
          combinedSigns={combinedSigns}
          factorRows={[...numeratorFactorRows, ...denominatorFactorRows]}
          highlight={highlight}
          intervalLabels={intervalLabels}
        />
      </div>
    );
  }

  return (
    <RevisionFrame
      challenge="Visit at least two modes — Absolute value, Polynomial, and Rational — to see how the same sign-chart procedure handles all three cases."
      completed={completed}
      explain="Every inequality in R1.1 is solved by the same loop: boundary points → split → test → keep. The three modes below run that loop on the three cases you will meet (absolute value as distance, polynomial sign chart, rational sign chart with domain exclusions)."
      formula={formula}
      title="R1.1 Inequality Simulator"
      widgetKey="revision-inequality-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "absolute"} onClick={() => switchMode("absolute")}>
            Absolute value
          </ModeTab>
          <ModeTab active={mode === "polynomial"} onClick={() => switchMode("polynomial")}>
            Polynomial sign chart
          </ModeTab>
          <ModeTab active={mode === "rational"} onClick={() => switchMode("rational")}>
            Rational sign chart
          </ModeTab>
        </div>
        <OperatorToggle onChange={setOperator} value={operator} />
        {content}
      </div>
    </RevisionFrame>
  );
}

type TrigMode = "unit-circle" | "compound" | "amplitude-period" | "single-sine";

// Reference angles where exact-value labels should appear when the unit-circle
// pointer is near them. Angles are in degrees; the LaTeX strings render
// cosine then sine values for that angle.
interface ExactReferenceAngle {
  degrees: number;
  label: string;
  cosLatex: string;
  sinLatex: string;
}

const TRIG_REFERENCE_ANGLES: ExactReferenceAngle[] = [
  { degrees: 0, label: "0", cosLatex: "1", sinLatex: "0" },
  { degrees: 30, label: "\\pi/6", cosLatex: "\\tfrac{\\sqrt3}{2}", sinLatex: "\\tfrac12" },
  { degrees: 45, label: "\\pi/4", cosLatex: "\\tfrac{\\sqrt2}{2}", sinLatex: "\\tfrac{\\sqrt2}{2}" },
  { degrees: 60, label: "\\pi/3", cosLatex: "\\tfrac12", sinLatex: "\\tfrac{\\sqrt3}{2}" },
  { degrees: 90, label: "\\pi/2", cosLatex: "0", sinLatex: "1" },
  { degrees: 120, label: "2\\pi/3", cosLatex: "-\\tfrac12", sinLatex: "\\tfrac{\\sqrt3}{2}" },
  { degrees: 135, label: "3\\pi/4", cosLatex: "-\\tfrac{\\sqrt2}{2}", sinLatex: "\\tfrac{\\sqrt2}{2}" },
  { degrees: 150, label: "5\\pi/6", cosLatex: "-\\tfrac{\\sqrt3}{2}", sinLatex: "\\tfrac12" },
  { degrees: 180, label: "\\pi", cosLatex: "-1", sinLatex: "0" },
  { degrees: 210, label: "7\\pi/6", cosLatex: "-\\tfrac{\\sqrt3}{2}", sinLatex: "-\\tfrac12" },
  { degrees: 225, label: "5\\pi/4", cosLatex: "-\\tfrac{\\sqrt2}{2}", sinLatex: "-\\tfrac{\\sqrt2}{2}" },
  { degrees: 240, label: "4\\pi/3", cosLatex: "-\\tfrac12", sinLatex: "-\\tfrac{\\sqrt3}{2}" },
  { degrees: 270, label: "3\\pi/2", cosLatex: "0", sinLatex: "-1" },
  { degrees: 300, label: "5\\pi/3", cosLatex: "\\tfrac12", sinLatex: "-\\tfrac{\\sqrt3}{2}" },
  { degrees: 315, label: "7\\pi/4", cosLatex: "\\tfrac{\\sqrt2}{2}", sinLatex: "-\\tfrac{\\sqrt2}{2}" },
  { degrees: 330, label: "11\\pi/6", cosLatex: "\\tfrac{\\sqrt3}{2}", sinLatex: "-\\tfrac12" },
  { degrees: 360, label: "2\\pi", cosLatex: "1", sinLatex: "0" }
];

function findNearReferenceAngle(angleDeg: number, tolerance = 1.5): ExactReferenceAngle | null {
  const normalised = ((angleDeg % 360) + 360) % 360;
  for (const candidate of TRIG_REFERENCE_ANGLES) {
    if (Math.abs(candidate.degrees - normalised) <= tolerance) return candidate;
    if (Math.abs(candidate.degrees - normalised - 360) <= tolerance) return candidate;
  }
  return null;
}

const COMPOUND_PRESET_ANGLES: { label: string; degrees: number; latex: string }[] = [
  { label: "30°", degrees: 30, latex: "\\pi/6" },
  { label: "45°", degrees: 45, latex: "\\pi/4" },
  { label: "60°", degrees: 60, latex: "\\pi/3" },
  { label: "90°", degrees: 90, latex: "\\pi/2" },
  { label: "120°", degrees: 120, latex: "2\\pi/3" },
  { label: "135°", degrees: 135, latex: "3\\pi/4" }
];

// Pretty-print a real number close to a known exact trig value (or fall back
// to a 4-decimal approximation). Used to label sines/cosines in the compound
// mode without pretending we have full CAS-style symbolic exactness.
function formatTrigValue(value: number): string {
  const candidates: { value: number; latex: string }[] = [
    { value: 0, latex: "0" },
    { value: 1, latex: "1" },
    { value: -1, latex: "-1" },
    { value: 0.5, latex: "\\tfrac12" },
    { value: -0.5, latex: "-\\tfrac12" },
    { value: Math.SQRT1_2, latex: "\\tfrac{\\sqrt2}{2}" },
    { value: -Math.SQRT1_2, latex: "-\\tfrac{\\sqrt2}{2}" },
    { value: Math.sqrt(3) / 2, latex: "\\tfrac{\\sqrt3}{2}" },
    { value: -Math.sqrt(3) / 2, latex: "-\\tfrac{\\sqrt3}{2}" }
  ];
  for (const candidate of candidates) {
    if (Math.abs(value - candidate.value) < 1e-9) return candidate.latex;
  }
  return value.toFixed(4);
}

function UnitCircleMode() {
  const [angleDeg, setAngleDeg] = React.useState(60);
  const radians = (angleDeg * Math.PI) / 180;
  const sin = Math.sin(radians);
  const cos = Math.cos(radians);
  const near = findNearReferenceAngle(angleDeg);
  // Layout: cx/cy is the circle centre in SVG space; r is the radius.
  const cx = 200;
  const cy = 200;
  const r = 150;
  const px = cx + r * cos;
  const py = cy - r * sin;

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        Drag the angle below to rotate a point around the unit circle. The
        green segment is $\cos\theta$ (the $x$-coordinate); the orange segment
        is $\sin\theta$ (the $y$-coordinate). At the special angles
        ($0$, $\pi/6$, $\pi/4$, …) the exact value snaps into view.
      </p>
      <svg
        aria-label="Unit circle with cos and sin readouts"
        className="mx-auto w-full max-w-[420px]"
        role="img"
        viewBox="0 0 400 400"
      >
        {/* Axes */}
        <line className="stroke-rim/40" x1="20" x2="380" y1={cy} y2={cy} />
        <line className="stroke-rim/40" x1={cx} x2={cx} y1="20" y2="380" />
        <text className="fill-ink-muted font-mono text-[10px]" x="386" y={cy + 4}>
          x
        </text>
        <text className="fill-ink-muted font-mono text-[10px]" x={cx + 4} y="18">
          y
        </text>
        {/* Tick labels at ±1 */}
        {[
          { x: cx + r, y: cy + 14, text: "1" },
          { x: cx - r, y: cy + 14, text: "-1" },
          { x: cx + 8, y: cy - r + 4, text: "1" },
          { x: cx + 12, y: cy + r + 4, text: "-1" }
        ].map((tick) => (
          <text
            className="fill-ink-muted font-mono text-[10px]"
            key={`${tick.text}-${tick.x}-${tick.y}`}
            textAnchor="middle"
            x={tick.x}
            y={tick.y}
          >
            {tick.text}
          </text>
        ))}
        {/* Unit circle */}
        <circle className="fill-none stroke-rim" cx={cx} cy={cy} r={r} strokeWidth="2" />
        {/* Reference triangle: cos leg + sin leg drawn first, behind the radius */}
        <line className="stroke-success" strokeWidth="4" x1={cx} x2={px} y1={cy} y2={cy} />
        <line className="stroke-accent" strokeWidth="4" x1={px} x2={px} y1={cy} y2={py} />
        {/* Radius vector */}
        <line className="stroke-primary" strokeWidth="2" x1={cx} x2={px} y1={cy} y2={py} />
        {/* Point on circle */}
        <circle className="fill-primary stroke-rim" cx={px} cy={py} r="6" strokeWidth="2" />
        {/* Cos / sin readout labels at the legs */}
        <text
          className="fill-rim font-mono text-[11px] font-bold"
          textAnchor="middle"
          x={(cx + px) / 2}
          y={cy + 16}
        >
          cos = {cos.toFixed(3)}
        </text>
        <text
          className="fill-rim font-mono text-[11px] font-bold"
          textAnchor="start"
          x={px + 6}
          y={(cy + py) / 2 + 4}
        >
          sin = {sin.toFixed(3)}
        </text>
      </svg>
      <SliderField
        label="Angle θ (degrees)"
        max={360}
        min={0}
        onChange={setAngleDeg}
        step={1}
        value={angleDeg}
      />
      <div className="rounded-md border-2 border-rim bg-surface p-3 text-sm leading-6">
        {near ? (
          <>
            <p className="font-semibold text-foreground">
              θ = {near.degrees}° = <MathText text={`$${near.label}$`} />
            </p>
            <p className="mt-1 text-ink-muted">
              At this reference angle the exact coordinates are
              {" "}
              <MathText
                text={`$\\cos\\theta = ${near.cosLatex}$, $\\sin\\theta = ${near.sinLatex}$.`}
              />
            </p>
          </>
        ) : (
          <p className="text-ink-muted">
            θ = {angleDeg}° is between reference angles. Nearby specials are
            {" "}
            {TRIG_REFERENCE_ANGLES.filter(
              (candidate) => Math.abs(candidate.degrees - angleDeg) <= 30
            )
              .map((candidate) => `${candidate.degrees}°`)
              .join(", ") || "outside the 0°–360° range"}
            .
          </p>
        )}
      </div>
    </div>
  );
}

function CompoundAngleMode() {
  const [aIndex, setAIndex] = React.useState(2); // 60°
  const [bIndex, setBIndex] = React.useState(0); // 30°
  const a = COMPOUND_PRESET_ANGLES[aIndex]!;
  const b = COMPOUND_PRESET_ANGLES[bIndex]!;
  const aRad = (a.degrees * Math.PI) / 180;
  const bRad = (b.degrees * Math.PI) / 180;
  const sumDeg = a.degrees + b.degrees;
  const sinA = Math.sin(aRad);
  const cosA = Math.cos(aRad);
  const sinB = Math.sin(bRad);
  const cosB = Math.cos(bRad);
  const sinSum = sinA * cosB + cosA * sinB;
  const directSinSum = Math.sin(aRad + bRad);

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        Pick angles $A$ and $B$ from the preset list. The simulator builds
        $\sin(A+B) = \sin A\cos B + \cos A\sin B$ piece by piece using exact
        unit-circle values, then compares the result to a direct reading of
        $\sin(A+B)$ at the angle $A+B$.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-md border-2 border-rim bg-surface p-3">
          <p className="font-mono text-[0.62rem] font-bold uppercase tracking-wider text-ink-muted">
            Angle A
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {COMPOUND_PRESET_ANGLES.map((angle, index) => (
              <Button
                aria-pressed={aIndex === index}
                className={
                  aIndex === index
                    ? "border-2 border-rim bg-primary text-white"
                    : "border-2 border-rim bg-surface"
                }
                key={angle.label}
                onClick={() => setAIndex(index)}
                type="button"
                variant={aIndex === index ? "default" : "outline"}
              >
                {angle.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="rounded-md border-2 border-rim bg-surface p-3">
          <p className="font-mono text-[0.62rem] font-bold uppercase tracking-wider text-ink-muted">
            Angle B
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {COMPOUND_PRESET_ANGLES.map((angle, index) => (
              <Button
                aria-pressed={bIndex === index}
                className={
                  bIndex === index
                    ? "border-2 border-rim bg-primary text-white"
                    : "border-2 border-rim bg-surface"
                }
                key={angle.label}
                onClick={() => setBIndex(index)}
                type="button"
                variant={bIndex === index ? "default" : "outline"}
              >
                {angle.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p className="font-semibold text-foreground">
          Building <MathText text={`$\\sin(A+B)$ for $A=${a.latex}$, $B=${b.latex}$:`} />
        </p>
        <p className="mt-2">
          <MathText
            text={`$\\sin A = ${formatTrigValue(sinA)}$, $\\cos A = ${formatTrigValue(cosA)}$.`}
          />
        </p>
        <p>
          <MathText
            text={`$\\sin B = ${formatTrigValue(sinB)}$, $\\cos B = ${formatTrigValue(cosB)}$.`}
          />
        </p>
        <p className="mt-2">
          <MathText
            text={`$\\sin A\\cos B = ${formatTrigValue(sinA)}\\cdot ${formatTrigValue(cosB)} = ${formatTrigValue(sinA * cosB)}$.`}
          />
        </p>
        <p>
          <MathText
            text={`$\\cos A\\sin B = ${formatTrigValue(cosA)}\\cdot ${formatTrigValue(sinB)} = ${formatTrigValue(cosA * sinB)}$.`}
          />
        </p>
        <p className="mt-2 font-semibold text-foreground">
          <MathText
            text={`$\\sin(A+B) = ${formatTrigValue(sinA * cosB)} + ${formatTrigValue(cosA * sinB)} = ${sinSum.toFixed(4)}$.`}
          />
        </p>
        <p className="mt-3 text-xs text-ink-muted">
          Cross-check: direct unit-circle reading of <MathText text={`$\\sin(${sumDeg}^\\circ)$`} /> is{" "}
          {directSinSum.toFixed(4)}. The two values match — confirming the compound-angle formula.
        </p>
      </div>
    </div>
  );
}

interface SinePlotConfig {
  amplitudeA: number;
  frequencyB: number;
  phaseC: number;
  verticalD: number;
}

function plotWavePoints(
  xs: number[],
  fn: (x: number) => number,
  scaleX: (x: number) => number,
  scaleY: (y: number) => number
): string {
  return xs.map((x) => `${scaleX(x).toFixed(2)},${scaleY(fn(x)).toFixed(2)}`).join(" ");
}

function AmplitudePeriodMode() {
  const [config, setConfig] = React.useState<SinePlotConfig>({
    amplitudeA: 3,
    frequencyB: 2,
    phaseC: 0,
    verticalD: 0
  });
  const A = config.amplitudeA;
  const B = config.frequencyB;
  const C = config.phaseC;
  const D = config.verticalD;
  const amplitude = Math.abs(A);
  const period = (2 * Math.PI) / Math.abs(B || 1);
  // SVG plotting frame: x from -2π to 2π, y bounded by amplitude + D + a bit.
  const width = 720;
  const height = 280;
  const padding = 30;
  const xMin = -2 * Math.PI;
  const xMax = 2 * Math.PI;
  const yMax = Math.max(amplitude + Math.abs(D) + 1, 4);
  const yMin = -yMax;
  const scaleX = (x: number) =>
    padding + ((x - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (y: number) =>
    height - padding - ((y - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const xs = Array.from({ length: 200 }, (_, i) => xMin + (i / 199) * (xMax - xMin));
  const wavePoints = plotWavePoints(xs, (x) => A * Math.sin(B * (x - C)) + D, scaleX, scaleY);
  const centreY = scaleY(D);
  const upperY = scaleY(D + amplitude);
  const lowerY = scaleY(D - amplitude);
  // Mark one period from x = C to x = C + period
  const periodStartX = C;
  const periodEndX = C + period;

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        The plot below shows $y = A\sin(B(x-C)) + D$. Change one slider at a
        time to isolate what each parameter does: $A$ controls the vertical
        reach, $B$ controls the period (compresses or stretches the cycles),
        $C$ shifts the curve horizontally, and $D$ raises or lowers the centre
        line.
      </p>
      <svg
        aria-label="Sine wave with amplitude and period markers"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        {/* Vertical reference: amplitude span */}
        <rect
          className="fill-success/10"
          height={Math.abs(lowerY - upperY)}
          width={width - 2 * padding}
          x={padding}
          y={Math.min(upperY, lowerY)}
        />
        {/* x-axis at y = D */}
        <line
          className="stroke-rim/60"
          strokeDasharray="4 4"
          x1={padding}
          x2={width - padding}
          y1={centreY}
          y2={centreY}
        />
        {/* Period markers */}
        <line
          className="stroke-accent"
          strokeWidth="2"
          x1={scaleX(periodStartX)}
          x2={scaleX(periodStartX)}
          y1={padding}
          y2={height - padding}
        />
        <line
          className="stroke-accent"
          strokeWidth="2"
          x1={scaleX(periodEndX)}
          x2={scaleX(periodEndX)}
          y1={padding}
          y2={height - padding}
        />
        <text
          className="fill-accent font-mono text-[10px] font-bold"
          textAnchor="middle"
          x={scaleX((periodStartX + periodEndX) / 2)}
          y={padding - 6}
        >
          one period = {period.toFixed(3)}
        </text>
        {/* The wave */}
        <polyline
          className="stroke-primary"
          fill="none"
          points={wavePoints}
          strokeWidth="2.5"
        />
        {/* y-axis ticks */}
        {[D + amplitude, D, D - amplitude].map((y) => (
          <g key={y}>
            <line
              className="stroke-rim/30"
              strokeDasharray="2 4"
              x1={padding}
              x2={width - padding}
              y1={scaleY(y)}
              y2={scaleY(y)}
            />
            <text
              className="fill-ink-muted font-mono text-[10px]"
              textAnchor="end"
              x={padding - 4}
              y={scaleY(y) + 4}
            >
              {round(y, 2)}
            </text>
          </g>
        ))}
        {/* Outer frame */}
        <rect
          className="fill-none stroke-rim"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <div className="grid gap-3 sm:grid-cols-2">
        <SliderField
          label="Amplitude A"
          max={5}
          min={-5}
          onChange={(value) => setConfig((c) => ({ ...c, amplitudeA: value }))}
          step={0.5}
          value={A}
        />
        <SliderField
          label="Frequency B (x-coefficient)"
          max={4}
          min={0.25}
          onChange={(value) => setConfig((c) => ({ ...c, frequencyB: value }))}
          step={0.25}
          value={B}
        />
        <SliderField
          label="Phase shift C"
          max={Math.PI}
          min={-Math.PI}
          onChange={(value) => setConfig((c) => ({ ...c, phaseC: value }))}
          step={Math.PI / 12}
          value={C}
        />
        <SliderField
          label="Vertical shift D"
          max={3}
          min={-3}
          onChange={(value) => setConfig((c) => ({ ...c, verticalD: value }))}
          step={0.5}
          value={D}
        />
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <MathBlock
          latex={`y = ${round(A, 2)}\\sin(${round(B, 2)}(x - ${round(C, 2)})) + ${round(D, 2)}`}
        />
        <p className="mt-2 text-ink-muted">
          Amplitude $= |A| = {amplitude.toFixed(2)}$; Period $= 2\pi/|B| = {period.toFixed(3)}$;
          Phase shift right by ${round(C, 2)}; Centre line $y = {round(D, 2)}$.
        </p>
      </div>
    </div>
  );
}

function SingleSineMode() {
  const [a, setA] = React.useState(3);
  const [b, setB] = React.useState(4);
  const R = Math.sqrt(a * a + b * b);
  // atan2 chooses the correct quadrant automatically; arctan(b/a) would lose
  // the sign of a, so this is the safer choice when a or b can be negative.
  const alpha = Math.atan2(b, a);
  const width = 720;
  const height = 280;
  const padding = 30;
  const xMin = -2 * Math.PI;
  const xMax = 2 * Math.PI;
  const yMax = Math.max(R + 1, Math.abs(a) + Math.abs(b) + 1, 4);
  const yMin = -yMax;
  const scaleX = (x: number) =>
    padding + ((x - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (y: number) =>
    height - padding - ((y - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const xs = Array.from({ length: 220 }, (_, i) => xMin + (i / 219) * (xMax - xMin));
  const sinComponent = plotWavePoints(xs, (x) => a * Math.sin(x), scaleX, scaleY);
  const cosComponent = plotWavePoints(xs, (x) => b * Math.cos(x), scaleX, scaleY);
  const sumWave = plotWavePoints(
    xs,
    (x) => a * Math.sin(x) + b * Math.cos(x),
    scaleX,
    scaleY
  );
  const collapsedWave = plotWavePoints(
    xs,
    (x) => R * Math.sin(x + alpha),
    scaleX,
    scaleY
  );

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        The light traces are the two components $a\sin x$ (green) and
        $b\cos x$ (orange). The solid bold trace is their sum
        $a\sin x + b\cos x$. The dashed trace on top is the single-sine
        collapse $R\sin(x+\alpha)$ with $R=\sqrt{a^2+b^2}$ and
        $\tan\alpha = b/a$. The dashed curve sits exactly on the bold sum —
        confirming the identity.
      </p>
      <svg
        aria-label="Single-sine identity overlay"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line
          className="stroke-rim/60"
          strokeDasharray="4 4"
          x1={padding}
          x2={width - padding}
          y1={scaleY(0)}
          y2={scaleY(0)}
        />
        <polyline
          className="stroke-success/60"
          fill="none"
          points={sinComponent}
          strokeWidth="1.5"
        />
        <polyline
          className="stroke-accent/60"
          fill="none"
          points={cosComponent}
          strokeWidth="1.5"
        />
        <polyline
          className="stroke-primary"
          fill="none"
          points={sumWave}
          strokeWidth="2.5"
        />
        <polyline
          className="stroke-rim"
          fill="none"
          points={collapsedWave}
          strokeDasharray="6 4"
          strokeWidth="2"
        />
        <rect
          className="fill-none stroke-rim"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <div className="grid gap-3 sm:grid-cols-2">
        <SliderField
          label="Sine coefficient a"
          max={5}
          min={-5}
          onChange={setA}
          step={1}
          value={a}
        />
        <SliderField
          label="Cosine coefficient b"
          max={5}
          min={-5}
          onChange={setB}
          step={1}
          value={b}
        />
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <MathBlock
          latex={`${a}\\sin x + ${b}\\cos x = ${R.toFixed(3)}\\sin\\!\\left(x + ${alpha.toFixed(3)}\\right)`}
        />
        <p className="mt-2 text-ink-muted">
          $R = \sqrt{`{${a}^2 + ${b}^2}`} = \sqrt{`{${a * a + b * b}}`} = {R.toFixed(3)}$;
          {" "}
          $\alpha = \arctan_2(b, a) = {alpha.toFixed(3)}$ radians
          ($\approx {((alpha * 180) / Math.PI).toFixed(1)}^\circ$). The phase $\alpha$
          uses the four-quadrant arctan so the sign of $a$ chooses the correct
          quadrant.
        </p>
      </div>
    </div>
  );
}

export function RevisionTrigSimulator() {
  const [mode, setMode] = React.useState<TrigMode>("unit-circle");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "unit-circle":
      content = <UnitCircleMode />;
      formula =
        "(\\cos\\theta,\\sin\\theta) \\text{ is the point on the unit circle at angle } \\theta";
      break;
    case "compound":
      content = <CompoundAngleMode />;
      formula =
        "\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B,\\quad \\cos(A+B)=\\cos A\\cos B-\\sin A\\sin B";
      break;
    case "amplitude-period":
      content = <AmplitudePeriodMode />;
      formula = "y=A\\sin(B(x-C))+D \\;\\Rightarrow\\; \\text{amplitude}=|A|,\\ \\text{period}=2\\pi/|B|";
      break;
    case "single-sine":
      content = <SingleSineMode />;
      formula =
        "a\\sin x + b\\cos x = R\\sin(x+\\alpha),\\quad R=\\sqrt{a^2+b^2},\\ \\tan\\alpha = b/a";
      break;
  }

  return (
    <RevisionFrame
      explain="Trigonometry revision has four pillars: the unit-circle definition, compound (and double) angle formulas, amplitude/period of transformed sine waves, and the single-sine collapse. Each mode below isolates one pillar so you can see the identity in motion."
      formula={formula}
      title="R1.2 Trigonometry Simulator"
      widgetKey="revision-trig-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "unit-circle"} onClick={() => setMode("unit-circle")}>
            Unit circle
          </ModeTab>
          <ModeTab active={mode === "compound"} onClick={() => setMode("compound")}>
            Compound angles
          </ModeTab>
          <ModeTab
            active={mode === "amplitude-period"}
            onClick={() => setMode("amplitude-period")}
          >
            Amplitude &amp; period
          </ModeTab>
          <ModeTab active={mode === "single-sine"} onClick={() => setMode("single-sine")}>
            Single-sine form
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

type FunctionsMode = "domain-range" | "composition" | "piecewise";

interface DomainPreset {
  label: string;
  latex: string;
  evaluate: (x: number) => number | null;
  domainContains: (x: number) => boolean;
  restrictions: string[];
  domainLatex: string;
  rangeLatex: string;
  xRange: [number, number];
  yRange: [number, number];
}

const DOMAIN_PRESETS: DomainPreset[] = [
  {
    label: "√(25 − x²)",
    latex: "f(x)=\\sqrt{25-x^2}",
    evaluate: (x) => {
      const inside = 25 - x * x;
      return inside >= 0 ? Math.sqrt(inside) : null;
    },
    domainContains: (x) => 25 - x * x >= 0,
    restrictions: ["The radicand $25-x^2$ must be $\\ge 0$, so $x^2\\le 25$ ⟹ $-5\\le x\\le 5$."],
    domainLatex: "[-5,5]",
    rangeLatex: "[0,5]",
    xRange: [-7, 7],
    yRange: [-1, 6]
  },
  {
    label: "√(x² − 5)",
    latex: "f(x)=\\sqrt{x^2-5}",
    evaluate: (x) => {
      const inside = x * x - 5;
      return inside >= 0 ? Math.sqrt(inside) : null;
    },
    domainContains: (x) => x * x - 5 >= 0,
    restrictions: [
      "The radicand $x^2-5$ must be $\\ge 0$, so $|x|\\ge \\sqrt5$ ⟹ $x\\le -\\sqrt5$ or $x\\ge \\sqrt5$."
    ],
    domainLatex: "(-\\infty,-\\sqrt5]\\cup[\\sqrt5,\\infty)",
    rangeLatex: "[0,\\infty)",
    xRange: [-6, 6],
    yRange: [-1, 5]
  },
  {
    label: "1/(x − 3)",
    latex: "f(x)=\\dfrac{1}{x-3}",
    evaluate: (x) => {
      if (Math.abs(x - 3) < 1e-6) return null;
      return 1 / (x - 3);
    },
    domainContains: (x) => Math.abs(x - 3) > 1e-9,
    restrictions: ["The denominator $x-3$ must be non-zero, so $x\\ne 3$."],
    domainLatex: "\\mathbb{R}\\setminus\\{3\\}",
    rangeLatex: "\\mathbb{R}\\setminus\\{0\\}",
    xRange: [-3, 9],
    yRange: [-4, 4]
  },
  {
    label: "ln(x − 2)",
    latex: "f(x)=\\ln(x-2)",
    evaluate: (x) => {
      const inside = x - 2;
      return inside > 0 ? Math.log(inside) : null;
    },
    domainContains: (x) => x - 2 > 0,
    restrictions: ["The argument of $\\ln$ must be strictly positive, so $x-2>0$ ⟹ $x>2$."],
    domainLatex: "(2,\\infty)",
    rangeLatex: "\\mathbb{R}",
    xRange: [-1, 8],
    yRange: [-3, 3]
  },
  {
    label: "1/√(4 − x²)",
    latex: "f(x)=\\dfrac{1}{\\sqrt{4-x^2}}",
    evaluate: (x) => {
      const inside = 4 - x * x;
      return inside > 0 ? 1 / Math.sqrt(inside) : null;
    },
    domainContains: (x) => 4 - x * x > 0,
    restrictions: [
      "The denominator $\\sqrt{4-x^2}$ must be non-zero, so $4-x^2>0$ (strict because the square root sits in a denominator).",
      "That gives $x^2<4$ ⟹ $-2<x<2$, an open interval."
    ],
    domainLatex: "(-2,2)",
    rangeLatex: "[\\tfrac12,\\infty)",
    xRange: [-3, 3],
    yRange: [0, 5]
  }
];

// Sample an evaluator across a domain and yield contiguous polyline segments,
// skipping over points where the function is undefined. This is what lets us
// plot a function like 1/(x-3) without drawing a vertical line at the asymptote.
function buildPlotSegments(
  evaluate: (x: number) => number | null,
  xMin: number,
  xMax: number,
  samples: number,
  scaleX: (x: number) => number,
  scaleY: (y: number) => number,
  yMin: number,
  yMax: number
): string[] {
  const segments: string[][] = [[]];
  for (let i = 0; i < samples; i += 1) {
    const x = xMin + ((xMax - xMin) * i) / (samples - 1);
    const y = evaluate(x);
    if (y == null || !Number.isFinite(y) || y < yMin * 1.5 || y > yMax * 1.5) {
      if (segments[segments.length - 1]!.length > 0) segments.push([]);
      continue;
    }
    segments[segments.length - 1]!.push(`${scaleX(x).toFixed(2)},${scaleY(y).toFixed(2)}`);
  }
  return segments
    .filter((segment) => segment.length > 1)
    .map((segment) => segment.join(" "));
}

function FunctionGraph({
  ariaLabel,
  domainPoints,
  evaluate,
  height = 280,
  probeX,
  rangeSampleSamples = 240,
  width = 720,
  xRange,
  yRange
}: {
  ariaLabel: string;
  domainPoints?: { x: number; included: boolean }[];
  evaluate: (x: number) => number | null;
  height?: number;
  probeX?: number;
  rangeSampleSamples?: number;
  width?: number;
  xRange: [number, number];
  yRange: [number, number];
}) {
  const padding = 36;
  const [xMin, xMax] = xRange;
  const [yMin, yMax] = yRange;
  const scaleX = (x: number) =>
    padding + ((x - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (y: number) =>
    height - padding - ((y - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const segments = buildPlotSegments(
    evaluate,
    xMin,
    xMax,
    rangeSampleSamples,
    scaleX,
    scaleY,
    yMin,
    yMax
  );
  // Shade the x-axis intervals where the function is defined.
  const domainSamples = 400;
  const domainIntervals: { lo: number; hi: number }[] = [];
  let currentLo: number | null = null;
  for (let i = 0; i < domainSamples; i += 1) {
    const x = xMin + ((xMax - xMin) * i) / (domainSamples - 1);
    const defined = evaluate(x) != null;
    if (defined && currentLo == null) currentLo = x;
    if (!defined && currentLo != null) {
      domainIntervals.push({ lo: currentLo, hi: x });
      currentLo = null;
    }
  }
  if (currentLo != null) domainIntervals.push({ lo: currentLo, hi: xMax });
  // Shade the y-axis intervals where the function is defined.
  const yValues = Array.from({ length: domainSamples }, (_, i) => {
    const x = xMin + ((xMax - xMin) * i) / (domainSamples - 1);
    return evaluate(x);
  }).filter((y): y is number => y != null && Number.isFinite(y) && y >= yMin && y <= yMax);
  const rangeMin = yValues.length > 0 ? Math.min(...yValues) : null;
  const rangeMax = yValues.length > 0 ? Math.max(...yValues) : null;
  const axisX = scaleY(0);
  const axisY = scaleX(0);

  return (
    <svg
      aria-label={ariaLabel}
      className="w-full"
      role="img"
      viewBox={`0 0 ${width} ${height}`}
    >
      {/* Range shading on y-axis (blue) */}
      {rangeMin != null && rangeMax != null ? (
        <rect
          className="fill-primary/15"
          height={Math.max(2, scaleY(rangeMin) - scaleY(rangeMax))}
          width={14}
          x={padding - 18}
          y={scaleY(rangeMax)}
        />
      ) : null}
      {/* Domain shading on x-axis (green) */}
      {domainIntervals.map((interval, index) => (
        <rect
          className="fill-success/25"
          height={14}
          key={index}
          width={Math.max(2, scaleX(interval.hi) - scaleX(interval.lo))}
          x={scaleX(interval.lo)}
          y={height - padding + 4}
        />
      ))}
      {/* Grid axes */}
      <line
        className="stroke-rim/40"
        x1={padding}
        x2={width - padding}
        y1={axisX}
        y2={axisX}
      />
      <line
        className="stroke-rim/40"
        x1={axisY}
        x2={axisY}
        y1={padding}
        y2={height - padding}
      />
      {/* x ticks */}
      {Array.from({ length: Math.floor(xMax) - Math.ceil(xMin) + 1 }, (_, i) => Math.ceil(xMin) + i)
        .filter((v) => v !== 0)
        .map((v) => (
          <g key={`x-${v}`}>
            <line
              className="stroke-rim/30"
              x1={scaleX(v)}
              x2={scaleX(v)}
              y1={axisX - 3}
              y2={axisX + 3}
            />
            <text
              className="fill-ink-muted font-mono text-[9px]"
              textAnchor="middle"
              x={scaleX(v)}
              y={axisX + 14}
            >
              {v}
            </text>
          </g>
        ))}
      {/* y ticks */}
      {Array.from({ length: Math.floor(yMax) - Math.ceil(yMin) + 1 }, (_, i) => Math.ceil(yMin) + i)
        .filter((v) => v !== 0)
        .map((v) => (
          <g key={`y-${v}`}>
            <line
              className="stroke-rim/30"
              x1={axisY - 3}
              x2={axisY + 3}
              y1={scaleY(v)}
              y2={scaleY(v)}
            />
            <text
              className="fill-ink-muted font-mono text-[9px]"
              textAnchor="end"
              x={axisY - 6}
              y={scaleY(v) + 3}
            >
              {v}
            </text>
          </g>
        ))}
      {/* The function */}
      {segments.map((points, index) => (
        <polyline
          className="stroke-primary"
          fill="none"
          key={index}
          points={points}
          strokeWidth="2.5"
        />
      ))}
      {/* Optional domain boundary markers */}
      {(domainPoints ?? []).map((point) => (
        <circle
          className={point.included ? "fill-rim stroke-rim" : "fill-white stroke-rim"}
          cx={scaleX(point.x)}
          cy={axisX}
          key={`${point.x}-${point.included}`}
          r={4}
          strokeWidth="2"
        />
      ))}
      {/* Probe point: a vertical guide and a marker at (probeX, f(probeX)) when defined */}
      {probeX != null && probeX >= xMin && probeX <= xMax ? (
        (() => {
          const probeValue = evaluate(probeX);
          const inDomain =
            probeValue != null &&
            Number.isFinite(probeValue) &&
            probeValue >= yMin &&
            probeValue <= yMax;
          return (
            <g>
              <line
                className={inDomain ? "stroke-success/70" : "stroke-review/70"}
                strokeDasharray="4 4"
                x1={scaleX(probeX)}
                x2={scaleX(probeX)}
                y1={padding}
                y2={height - padding}
              />
              {inDomain ? (
                <circle
                  className="fill-success stroke-rim"
                  cx={scaleX(probeX)}
                  cy={scaleY(probeValue!)}
                  r={7}
                  strokeWidth="2"
                />
              ) : (
                <circle
                  className="fill-review/30 stroke-review"
                  cx={scaleX(probeX)}
                  cy={axisX}
                  r={7}
                  strokeDasharray="2 2"
                  strokeWidth="2"
                />
              )}
            </g>
          );
        })()
      ) : null}
      {/* Outer frame */}
      <rect
        className="fill-none stroke-rim/40"
        height={height - 2 * padding}
        width={width - 2 * padding}
        x={padding}
        y={padding}
      />
      {/* Labels for the colored axis shading bars */}
      <text
        className="fill-success font-mono text-[9px] font-bold"
        textAnchor="end"
        x={width - padding}
        y={height - padding + 26}
      >
        green x-strip = domain
      </text>
      {rangeMin != null && rangeMax != null ? (
        <text
          className="fill-primary font-mono text-[9px] font-bold"
          textAnchor="start"
          x={padding - 22}
          y={padding - 8}
        >
          blue y-strip = range
        </text>
      ) : null}
    </svg>
  );
}

function DomainRangeMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const [probeX, setProbeX] = React.useState(0);
  const preset = DOMAIN_PRESETS[presetIndex]!;
  const probeValue = preset.evaluate(probeX);
  const probeInDomain = probeValue != null;

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        Pick a preset function. The green strip along the $x$-axis shows the
        domain (every $x$ where $f$ is defined); the blue strip along the
        $y$-axis shows the range (every $y$ the graph actually reaches). Use
        the probe slider to drop a test point on the $x$-axis — the readout
        below tells you whether that $x$ is in the domain and, if so, what
        $f(x)$ produces.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Function
        </span>
        {DOMAIN_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => {
              setPresetIndex(index);
              setProbeX(0);
            }}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={preset.latex} />
      <FunctionGraph
        ariaLabel={`Graph of ${preset.label}`}
        evaluate={preset.evaluate}
        probeX={probeX}
        xRange={preset.xRange}
        yRange={preset.yRange}
      />
      <SliderField
        label="Input x"
        max={preset.xRange[1]}
        min={preset.xRange[0]}
        onChange={setProbeX}
        step={0.1}
        value={probeX}
      />
      <div
        className={
          probeInDomain
            ? "rounded-md border-2 border-success bg-success/10 p-3 text-sm"
            : "rounded-md border-2 border-review bg-review/10 p-3 text-sm"
        }
      >
        {probeInDomain ? (
          <p>
            <span className="font-semibold text-success">
              {`x = ${probeX.toFixed(2)} is in the domain.`}
            </span>{" "}
            <MathText text={`$f(${probeX.toFixed(2)}) = ${probeValue!.toFixed(3)}$.`} />
          </p>
        ) : (
          <p className="font-semibold text-review">
            {`x = ${probeX.toFixed(2)} is NOT in the domain — `}
            <MathText text={`$f(${probeX.toFixed(2)})$ is undefined.`} />
          </p>
        )}
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p className="font-semibold text-foreground">Domain restrictions:</p>
        <ul className="ml-4 mt-1 list-disc">
          {preset.restrictions.map((line, index) => (
            <li key={index}>
              <MathText text={line} />
            </li>
          ))}
        </ul>
        <p className="mt-3">
          Domain: <MathText text={`$${preset.domainLatex}$`} />.
        </p>
        <p>
          Range: <MathText text={`$${preset.rangeLatex}$`} />.
        </p>
      </div>
    </div>
  );
}

interface FunctionPreset {
  label: string;
  latex: string;
  evaluate: (x: number) => number | null;
}

interface CompositionPreset {
  label: string;
  f: FunctionPreset;
  g: FunctionPreset;
  compositionLatex: string;
  domainNote: string;
}

const COMPOSITION_PRESETS: CompositionPreset[] = [
  {
    label: "f(x)=x+5, g(x)=x²−3",
    f: { label: "f(x)=x+5", latex: "f(x)=x+5", evaluate: (x) => x + 5 },
    g: {
      label: "g(x)=x²−3",
      latex: "g(x)=x^2-3",
      evaluate: (x) => x * x - 3
    },
    compositionLatex: "g(f(x)) = (x+5)^2 - 3 = x^2 + 10x + 22",
    domainNote: "Both $f$ and $g$ are polynomials with domain $\\mathbb{R}$, so the composition is defined for every real $x$."
  },
  {
    label: "f(x)=x−1, g(x)=√x",
    f: { label: "f(x)=x−1", latex: "f(x)=x-1", evaluate: (x) => x - 1 },
    g: {
      label: "g(x)=√x",
      latex: "g(x)=\\sqrt{x}",
      evaluate: (x) => (x >= 0 ? Math.sqrt(x) : null)
    },
    compositionLatex: "g(f(x)) = \\sqrt{x-1}",
    domainNote:
      "$f$ has domain $\\mathbb{R}$, but $g$ requires $f(x)\\ge 0$, i.e. $x-1\\ge 0$. Composition domain: $[1,\\infty)$."
  },
  {
    label: "f(x)=2x, g(x)=1/x",
    f: { label: "f(x)=2x", latex: "f(x)=2x", evaluate: (x) => 2 * x },
    g: {
      label: "g(x)=1/x",
      latex: "g(x)=\\dfrac{1}{x}",
      evaluate: (x) => (Math.abs(x) > 1e-9 ? 1 / x : null)
    },
    compositionLatex: "g(f(x)) = \\dfrac{1}{2x}",
    domainNote:
      "$f$ has domain $\\mathbb{R}$, but $g$ requires its input non-zero, i.e. $2x\\ne 0$, so $x\\ne 0$. Composition domain: $\\mathbb{R}\\setminus\\{0\\}$."
  },
  {
    label: "f(x)=x², g(x)=√(x−4)",
    f: { label: "f(x)=x²", latex: "f(x)=x^2", evaluate: (x) => x * x },
    g: {
      label: "g(x)=√(x−4)",
      latex: "g(x)=\\sqrt{x-4}",
      evaluate: (x) => (x - 4 >= 0 ? Math.sqrt(x - 4) : null)
    },
    compositionLatex: "g(f(x)) = \\sqrt{x^2 - 4}",
    domainNote:
      "$f$ has domain $\\mathbb{R}$, but $g$ requires $f(x)\\ge 4$, i.e. $x^2\\ge 4$ ⟹ $|x|\\ge 2$. Composition domain: $(-\\infty,-2]\\cup[2,\\infty)$."
  }
];

function CompositionMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const [x, setX] = React.useState(0);
  const preset = COMPOSITION_PRESETS[presetIndex]!;
  const fx = preset.f.evaluate(x);
  const gfx = fx != null ? preset.g.evaluate(fx) : null;

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        Pick a pair of functions and slide $x$ to trace the value inside-out
        through $f$ and then $g$. The pipeline shows the intermediate value
        $f(x)$ and the final value $g(f(x))$. If $f(x)$ falls outside the
        domain of $g$, the final box reads <em>undefined</em>.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Pair
        </span>
        {COMPOSITION_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => setPresetIndex(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={`${preset.f.latex},\\qquad ${preset.g.latex}`} />
      <SliderField
        label="Input x"
        max={6}
        min={-6}
        onChange={setX}
        step={0.25}
        value={x}
      />
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "input", value: x.toFixed(2) },
          {
            label: "after f",
            value: fx == null ? "undefined" : fx.toFixed(3)
          },
          {
            label: "after g (composition)",
            value: gfx == null ? "undefined" : gfx.toFixed(3)
          }
        ].map((cell) => (
          <div
            className="rounded-md border-2 border-rim bg-surface p-3 text-center shadow-hard-sm"
            key={cell.label}
          >
            <p className="font-mono text-[0.65rem] uppercase text-ink-muted">
              {cell.label}
            </p>
            <p className="mt-1 font-display text-xl text-foreground">{cell.value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <MathBlock latex={preset.compositionLatex} />
        <p className="mt-2 text-ink-muted">
          <MathText text={preset.domainNote} />
        </p>
      </div>
    </div>
  );
}

interface PiecewiseBranch {
  // Inclusive on whichever side the closed circle should be; we draw markers
  // explicitly using `closedAt`.
  predicate: (x: number) => boolean;
  evaluate: (x: number) => number;
  conditionLatex: string;
  formulaLatex: string;
  colorClass: string; // stroke class for SVG polyline
}

interface PiecewisePreset {
  label: string;
  branches: PiecewiseBranch[];
  xRange: [number, number];
  yRange: [number, number];
  // Boundary points on the x-axis: each is { x, side: "left"|"right", included }
  boundaryMarkers: { x: number; y: number; included: boolean }[];
  description: string;
}

const PIECEWISE_PRESETS: PiecewisePreset[] = [
  {
    label: "|x|",
    description:
      "The absolute value function splits at $0$: it equals $-x$ on $(-\\infty,0)$ and $x$ on $[0,\\infty)$. Both branches agree at $x=0$ (both give $0$), so the function is continuous there.",
    branches: [
      {
        predicate: (x) => x < 0,
        evaluate: (x) => -x,
        conditionLatex: "x<0",
        formulaLatex: "-x",
        colorClass: "stroke-primary"
      },
      {
        predicate: (x) => x >= 0,
        evaluate: (x) => x,
        conditionLatex: "x\\ge 0",
        formulaLatex: "x",
        colorClass: "stroke-success"
      }
    ],
    xRange: [-4, 4],
    yRange: [-1, 5],
    boundaryMarkers: [{ x: 0, y: 0, included: true }]
  },
  {
    label: "Heaviside step",
    description:
      "The Heaviside step function is $0$ for $x<0$ and $1$ for $x\\ge 0$. It is *not* continuous at $0$: the two branches give different values ($0$ and $1$), so the graph has a jump.",
    branches: [
      {
        predicate: (x) => x < 0,
        evaluate: () => 0,
        conditionLatex: "x<0",
        formulaLatex: "0",
        colorClass: "stroke-primary"
      },
      {
        predicate: (x) => x >= 0,
        evaluate: () => 1,
        conditionLatex: "x\\ge 0",
        formulaLatex: "1",
        colorClass: "stroke-success"
      }
    ],
    xRange: [-3, 3],
    yRange: [-0.5, 2],
    boundaryMarkers: [
      { x: 0, y: 0, included: false },
      { x: 0, y: 1, included: true }
    ]
  },
  {
    label: "Three-piece sample",
    description:
      "A sample with three branches showing how $f$ can carry different rules on three intervals. Watch the join at $x=0$ (parabola meets line) and the join at $x=3$ (line meets shifted parabola).",
    branches: [
      {
        predicate: (x) => x < 0,
        evaluate: (x) => -(x * x) - 1,
        conditionLatex: "x<0",
        formulaLatex: "-x^2-1",
        colorClass: "stroke-primary"
      },
      {
        predicate: (x) => x >= 0 && x < 3,
        evaluate: (x) => 2 * x - 1,
        conditionLatex: "0\\le x<3",
        formulaLatex: "2x-1",
        colorClass: "stroke-success"
      },
      {
        predicate: (x) => x >= 3,
        evaluate: (x) => (x - 3) * (x - 3),
        conditionLatex: "x\\ge 3",
        formulaLatex: "(x-3)^2",
        colorClass: "stroke-accent"
      }
    ],
    xRange: [-3, 6],
    yRange: [-5, 6],
    boundaryMarkers: [
      { x: 0, y: -1, included: false },
      { x: 0, y: -1, included: true },
      { x: 3, y: 5, included: false },
      { x: 3, y: 0, included: true }
    ]
  }
];

function PiecewiseGraph({
  branches,
  boundaryMarkers,
  highlightX,
  xRange,
  yRange
}: {
  branches: PiecewiseBranch[];
  boundaryMarkers: { x: number; y: number; included: boolean }[];
  highlightX: number;
  xRange: [number, number];
  yRange: [number, number];
}) {
  const width = 720;
  const height = 320;
  const padding = 36;
  const [xMin, xMax] = xRange;
  const [yMin, yMax] = yRange;
  const scaleX = (x: number) =>
    padding + ((x - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (y: number) =>
    height - padding - ((y - yMin) / (yMax - yMin)) * (height - 2 * padding);
  // Sample within each branch's predicate region.
  const branchPolylines = branches.map((branch) => {
    const samples = 200;
    const points: string[] = [];
    let inside = false;
    for (let i = 0; i < samples; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / (samples - 1);
      if (branch.predicate(x)) {
        const y = branch.evaluate(x);
        if (y >= yMin && y <= yMax) {
          points.push(`${scaleX(x).toFixed(2)},${scaleY(y).toFixed(2)}`);
          inside = true;
        } else if (inside) {
          break;
        }
      }
    }
    return { points: points.join(" "), colorClass: branch.colorClass };
  });
  // Active branch under the highlight x.
  const activeIndex = branches.findIndex((branch) => branch.predicate(highlightX));
  const activeBranch = activeIndex >= 0 ? branches[activeIndex]! : null;
  const activeY = activeBranch ? activeBranch.evaluate(highlightX) : null;

  return (
    <svg
      aria-label="Piecewise function plot"
      className="w-full"
      role="img"
      viewBox={`0 0 ${width} ${height}`}
    >
      <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
      <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
      {Array.from({ length: Math.floor(xMax) - Math.ceil(xMin) + 1 }, (_, i) => Math.ceil(xMin) + i)
        .filter((v) => v !== 0)
        .map((v) => (
          <text
            className="fill-ink-muted font-mono text-[9px]"
            key={`x-${v}`}
            textAnchor="middle"
            x={scaleX(v)}
            y={scaleY(0) + 14}
          >
            {v}
          </text>
        ))}
      {Array.from({ length: Math.floor(yMax) - Math.ceil(yMin) + 1 }, (_, i) => Math.ceil(yMin) + i)
        .filter((v) => v !== 0)
        .map((v) => (
          <text
            className="fill-ink-muted font-mono text-[9px]"
            key={`y-${v}`}
            textAnchor="end"
            x={scaleX(0) - 6}
            y={scaleY(v) + 3}
          >
            {v}
          </text>
        ))}
      {branchPolylines.map((branch, index) => (
        <polyline
          className={branch.colorClass}
          fill="none"
          key={index}
          points={branch.points}
          strokeWidth="2.5"
        />
      ))}
      {boundaryMarkers.map((marker, index) => (
        <circle
          className={marker.included ? "fill-rim stroke-rim" : "fill-white stroke-rim"}
          cx={scaleX(marker.x)}
          cy={scaleY(marker.y)}
          key={index}
          r={5}
          strokeWidth="2"
        />
      ))}
      {/* Highlight marker showing active branch */}
      <line
        className="stroke-review/70"
        strokeDasharray="4 4"
        x1={scaleX(highlightX)}
        x2={scaleX(highlightX)}
        y1={padding}
        y2={height - padding}
      />
      {activeY != null ? (
        <circle
          className="fill-review stroke-rim"
          cx={scaleX(highlightX)}
          cy={scaleY(activeY)}
          r={7}
          strokeWidth="2"
        />
      ) : null}
      <rect
        className="fill-none stroke-rim/40"
        height={height - 2 * padding}
        width={width - 2 * padding}
        x={padding}
        y={padding}
      />
    </svg>
  );
}

function PiecewiseMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = PIECEWISE_PRESETS[presetIndex]!;
  const [x, setX] = React.useState(() => (preset.xRange[0] + preset.xRange[1]) / 2);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    const nextPreset = PIECEWISE_PRESETS[nextIndex]!;
    setX((nextPreset.xRange[0] + nextPreset.xRange[1]) / 2);
  }

  const activeIndex = preset.branches.findIndex((branch) => branch.predicate(x));
  const activeBranch = activeIndex >= 0 ? preset.branches[activeIndex]! : null;
  const activeValue = activeBranch ? activeBranch.evaluate(x) : null;

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        Pick a piecewise function and drag $x$ along the input slider. The
        active branch is highlighted; the value of the function at that $x$
        appears as a red dot on the corresponding curve. Open/closed circles
        at the joins tell you which branch owns each boundary point.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Function
        </span>
        {PIECEWISE_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-xs leading-5 text-ink-muted">
        <MathText text={preset.description} />
      </div>
      <div className="rounded-md border-2 border-rim bg-white p-3 text-sm leading-7">
        <p className="font-semibold text-foreground">Branches:</p>
        <ul className="ml-4 mt-1 list-disc">
          {preset.branches.map((branch, index) => (
            <li
              className={
                activeIndex === index
                  ? "font-semibold text-foreground"
                  : "text-ink-muted"
              }
              key={index}
            >
              <MathText
                text={`When $${branch.conditionLatex}$, $f(x) = ${branch.formulaLatex}$.`}
              />
            </li>
          ))}
        </ul>
      </div>
      <PiecewiseGraph
        branches={preset.branches}
        boundaryMarkers={preset.boundaryMarkers}
        highlightX={x}
        xRange={preset.xRange}
        yRange={preset.yRange}
      />
      <SliderField
        label="Input x"
        max={preset.xRange[1]}
        min={preset.xRange[0]}
        onChange={setX}
        step={0.1}
        value={x}
      />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        {activeBranch ? (
          <>
            <p>
              At <MathText text={`$x = ${x.toFixed(2)}$`} />, the active branch is{" "}
              <MathText
                text={`$${activeBranch.conditionLatex}$, so $f(x) = ${activeBranch.formulaLatex} = ${activeValue?.toFixed(3) ?? "—"}$.`}
              />
            </p>
          </>
        ) : (
          <p>$x = {x.toFixed(2)}$ falls outside every defined branch.</p>
        )}
      </div>
    </div>
  );
}

export function RevisionFunctionsSimulator() {
  const [mode, setMode] = React.useState<FunctionsMode>("domain-range");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "domain-range":
      content = <DomainRangeMode />;
      formula =
        "\\text{Domain of } f = \\{x : f(x) \\text{ is defined}\\},\\ \\text{Range of } f = \\{f(x) : x \\in \\text{Domain}\\}";
      break;
    case "composition":
      content = <CompositionMode />;
      formula = "(g\\circ f)(x) = g(f(x)),\\ \\text{Domain: } \\{x \\in \\text{Dom}(f) : f(x) \\in \\text{Dom}(g)\\}";
      break;
    case "piecewise":
      content = <PiecewiseMode />;
      formula = "f(x) = \\begin{cases} \\text{branch 1} & \\text{condition 1} \\\\ \\text{branch 2} & \\text{condition 2} \\end{cases}";
      break;
  }

  return (
    <RevisionFrame
      explain="Function questions break into three jobs: figuring out the domain (which inputs are allowed), the range (which outputs occur), and the composition (how two functions chain together inside-out). Piecewise functions add a fourth wrinkle — different rules on different intervals — and need a branch decision before any algebra."
      formula={formula}
      title="R1.3 Function Domain and Composition Simulator"
      widgetKey="revision-functions-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab
            active={mode === "domain-range"}
            onClick={() => setMode("domain-range")}
          >
            Domain &amp; range
          </ModeTab>
          <ModeTab active={mode === "composition"} onClick={() => setMode("composition")}>
            Composition
          </ModeTab>
          <ModeTab active={mode === "piecewise"} onClick={() => setMode("piecewise")}>
            Piecewise function
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

type RationalLimitMode = "removable" | "asymptote" | "infinity";

interface RemovablePreset {
  label: string;
  expressionLatex: string;
  simplifiedLatex: string;
  evaluate: (x: number) => number | null;
  simplified: (x: number) => number;
  trouble: number;
  limitValue: number;
  xRange: [number, number];
  yRange: [number, number];
}

const REMOVABLE_PRESETS: RemovablePreset[] = [
  {
    label: "(x−2)/(x²−5x+6) at x=2",
    expressionLatex: "\\dfrac{x-2}{x^2-5x+6}",
    simplifiedLatex: "\\dfrac{1}{x-3}\\;(x\\ne 2)",
    // Original expression returns null at the hole.
    evaluate: (x) => (Math.abs(x - 2) < 1e-9 ? null : 1 / (x - 3)),
    simplified: (x) => 1 / (x - 3),
    trouble: 2,
    limitValue: -1,
    xRange: [-1, 5],
    yRange: [-4, 3]
  },
  {
    label: "(x²−9)/(x−3) at x=3",
    expressionLatex: "\\dfrac{x^2-9}{x-3}",
    simplifiedLatex: "x+3\\;(x\\ne 3)",
    evaluate: (x) => (Math.abs(x - 3) < 1e-9 ? null : x + 3),
    simplified: (x) => x + 3,
    trouble: 3,
    limitValue: 6,
    xRange: [-1, 6],
    yRange: [-1, 10]
  },
  {
    label: "(x²−5x+6)/(2x²−3x−2) at x=2",
    expressionLatex: "\\dfrac{x^2-5x+6}{2x^2-3x-2}",
    simplifiedLatex: "\\dfrac{x-3}{2x+1}\\;(x\\ne 2)",
    evaluate: (x) => (Math.abs(x - 2) < 1e-9 ? null : (x - 3) / (2 * x + 1)),
    simplified: (x) => (x - 3) / (2 * x + 1),
    trouble: 2,
    limitValue: -1 / 5,
    xRange: [-1, 5],
    yRange: [-2, 2]
  }
];

function RemovableHoleMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = REMOVABLE_PRESETS[presetIndex]!;
  const initialX = preset.trouble - 0.6;
  const [x, setX] = React.useState(initialX);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    const next = REMOVABLE_PRESETS[nextIndex]!;
    setX(next.trouble - 0.6);
  }

  const simplifiedValue = preset.simplified(x);
  const distanceFromHole = Math.abs(x - preset.trouble);

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        Pick a rational expression that hits $0/0$ at the highlighted target.
        The simulator plots both the *original* (with a hollow circle marking
        the missing point) and the *simplified* form after the shared factor
        is cancelled. Slide $x$ toward the target from either side and watch
        the value head toward the limit.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Expression
        </span>
        {REMOVABLE_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock
        latex={`${preset.expressionLatex} = ${preset.simplifiedLatex}, \\quad \\lim_{x\\to ${preset.trouble}} = ${formatLimitValue(preset.limitValue)}`}
      />
      <FunctionGraph
        ariaLabel="Removable hole limit graph"
        domainPoints={[{ x: preset.trouble, included: false }]}
        evaluate={preset.simplified}
        probeX={x}
        xRange={preset.xRange}
        yRange={preset.yRange}
      />
      <SliderField
        label="Input x"
        max={preset.trouble + 1.5}
        min={preset.trouble - 1.5}
        onChange={setX}
        step={0.01}
        value={x}
      />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <span className="font-semibold">Distance from the hole:</span>{" "}
          {distanceFromHole.toFixed(3)}.
        </p>
        <p className="mt-1">
          <MathText
            text={`At $x = ${x.toFixed(3)}$, the simplified form gives $${simplifiedValue.toFixed(4)}$. The original expression is **undefined** at $x = ${preset.trouble}$ but its limit as $x\\to ${preset.trouble}$ is $${formatLimitValue(preset.limitValue)}$.`}
          />
        </p>
      </div>
    </div>
  );
}

function formatLimitValue(value: number): string {
  if (Math.abs(value - Math.round(value)) < 1e-9) return String(Math.round(value));
  // Try to express as a small fraction.
  for (let denom = 2; denom <= 20; denom += 1) {
    const num = value * denom;
    if (Math.abs(num - Math.round(num)) < 1e-6) {
      const rounded = Math.round(num);
      // Reduce
      const sign = Math.sign(rounded * denom) || 1;
      const a = Math.abs(rounded);
      const b = Math.abs(denom);
      const gcdOf = gcd(a, b);
      return `${sign < 0 ? "-" : ""}\\tfrac{${a / gcdOf}}{${b / gcdOf}}`;
    }
  }
  return value.toFixed(3);
}

function gcd(a: number, b: number): number {
  if (b === 0) return a || 1;
  return gcd(b, a % b);
}

interface AsymptotePreset {
  label: string;
  expressionLatex: string;
  evaluate: (x: number) => number | null;
  asymptote: number;
  leftSign: string;
  rightSign: string;
  description: string;
  xRange: [number, number];
  yRange: [number, number];
}

const ASYMPTOTE_PRESETS: AsymptotePreset[] = [
  {
    label: "1/(x−3)",
    expressionLatex: "\\dfrac{1}{x-3}",
    evaluate: (x) => (Math.abs(x - 3) < 1e-9 ? null : 1 / (x - 3)),
    asymptote: 3,
    leftSign: "-\\infty",
    rightSign: "+\\infty",
    description:
      "Direct substitution at $x=3$ gives $1/0$ — denominator is zero, numerator is $1$. Numerator nonzero means this is a *vertical asymptote*, not a removable hole. Approaching from the left, $x-3 < 0$ so the value heads to $-\\infty$. From the right, $x-3 > 0$ so it heads to $+\\infty$. The two-sided limit does not exist.",
    xRange: [0, 6],
    yRange: [-6, 6]
  },
  {
    label: "(x+1)/(x−2)²",
    expressionLatex: "\\dfrac{x+1}{(x-2)^2}",
    evaluate: (x) =>
      Math.abs(x - 2) < 1e-9 ? null : (x + 1) / ((x - 2) * (x - 2)),
    asymptote: 2,
    leftSign: "+\\infty",
    rightSign: "+\\infty",
    description:
      "At $x=2$: numerator $x+1=3$, denominator $(x-2)^2=0$. The squared denominator is always $\\ge 0$ and the numerator is positive near $x=2$, so the expression blows up to $+\\infty$ from *both* sides. This is still a vertical asymptote (limit does not exist as a finite number), but both one-sided limits are $+\\infty$.",
    xRange: [0, 5],
    yRange: [-2, 10]
  },
  {
    label: "(x+1)/(x−2)",
    expressionLatex: "\\dfrac{x+1}{x-2}",
    evaluate: (x) => (Math.abs(x - 2) < 1e-9 ? null : (x + 1) / (x - 2)),
    asymptote: 2,
    leftSign: "-\\infty",
    rightSign: "+\\infty",
    description:
      "At $x=2$: numerator $3$, denominator $0$, so vertical asymptote. The numerator $x+1>0$ near $x=2$, and the denominator changes sign at $x=2$: negative just left, positive just right. So the function goes to $-\\infty$ from the left and $+\\infty$ from the right.",
    xRange: [0, 5],
    yRange: [-8, 8]
  }
];

function VerticalAsymptoteMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = ASYMPTOTE_PRESETS[presetIndex]!;
  const leftSampleX = preset.asymptote - 0.05;
  const rightSampleX = preset.asymptote + 0.05;
  const leftValue = preset.evaluate(leftSampleX);
  const rightValue = preset.evaluate(rightSampleX);

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        Pick an expression with a $k/0$ form (numerator nonzero, denominator
        zero) at the highlighted target. The vertical line marks the
        asymptote — the function blows up there, so the two-sided limit does
        not exist as a finite number. The one-sided readouts at $x = a \pm
        0.05$ show the sign of each branch.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Expression
        </span>
        {ASYMPTOTE_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => setPresetIndex(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock
        latex={`${preset.expressionLatex}: \\quad \\lim_{x\\to ${preset.asymptote}^-} = ${preset.leftSign}, \\quad \\lim_{x\\to ${preset.asymptote}^+} = ${preset.rightSign}`}
      />
      <FunctionGraph
        ariaLabel="Vertical asymptote graph"
        evaluate={preset.evaluate}
        xRange={preset.xRange}
        yRange={preset.yRange}
      />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <MathText text={preset.description} />
        </p>
        <p className="mt-3">
          <MathText
            text={`Sampling close to $x = ${preset.asymptote}$: at $x = ${leftSampleX.toFixed(2)}$ the value is ${leftValue == null ? "undefined" : leftValue.toFixed(2)}; at $x = ${rightSampleX.toFixed(2)}$ the value is ${rightValue == null ? "undefined" : rightValue.toFixed(2)}.`}
          />
        </p>
      </div>
    </div>
  );
}

interface InfinityPreset {
  label: string;
  expressionLatex: string;
  evaluate: (x: number) => number;
  topDegree: number;
  bottomDegree: number;
  topLeading: number;
  bottomLeading: number;
  limitDescription: string;
  horizontalAsymptote: number | null; // null if limit is infinite
  xRange: [number, number];
  yRange: [number, number];
}

const INFINITY_PRESETS: InfinityPreset[] = [
  {
    label: "(2x²−3x+7)/(3x²+x−1)",
    expressionLatex: "\\dfrac{2x^2-3x+7}{3x^2+x-1}",
    evaluate: (x) => (2 * x * x - 3 * x + 7) / (3 * x * x + x - 1),
    topDegree: 2,
    bottomDegree: 2,
    topLeading: 2,
    bottomLeading: 3,
    limitDescription:
      "Equal degrees: limit is the ratio of leading coefficients, $\\dfrac{2}{3}$.",
    horizontalAsymptote: 2 / 3,
    xRange: [-20, 40],
    yRange: [-1, 2]
  },
  {
    label: "(x+1)/(x²−3)",
    expressionLatex: "\\dfrac{x+1}{x^2-3}",
    evaluate: (x) => (x + 1) / (x * x - 3),
    topDegree: 1,
    bottomDegree: 2,
    topLeading: 1,
    bottomLeading: 1,
    limitDescription:
      "Numerator degree $1$ is lower than denominator degree $2$, so the limit at infinity is $0$.",
    horizontalAsymptote: 0,
    xRange: [-20, 40],
    yRange: [-1, 2]
  },
  {
    label: "(x²−1)/(x+2)",
    expressionLatex: "\\dfrac{x^2-1}{x+2}",
    evaluate: (x) => (Math.abs(x + 2) < 1e-9 ? Number.NaN : (x * x - 1) / (x + 2)),
    topDegree: 2,
    bottomDegree: 1,
    topLeading: 1,
    bottomLeading: 1,
    limitDescription:
      "Numerator degree $2$ is higher than denominator degree $1$, so the function grows without bound: limit at infinity is $+\\infty$ (no finite limit).",
    horizontalAsymptote: null,
    xRange: [-15, 30],
    yRange: [-15, 35]
  }
];

function InfinityMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = INFINITY_PRESETS[presetIndex]!;
  const evaluateNullable = (x: number): number | null => {
    const value = preset.evaluate(x);
    return Number.isFinite(value) ? value : null;
  };

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        Pick a rational function and read its behaviour as $x\to\infty$. The
        simulator compares the degrees of the numerator and denominator —
        which is what actually determines the limit at infinity, *not* any
        substitution. If the limit is a finite number, the dashed horizontal
        line is drawn at that height.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Function
        </span>
        {INFINITY_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => setPresetIndex(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={preset.expressionLatex} />
      <div className="relative">
        <FunctionGraph
          ariaLabel="Limit at infinity graph"
          evaluate={evaluateNullable}
          xRange={preset.xRange}
          yRange={preset.yRange}
        />
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <MathText
            text={`Numerator degree: $${preset.topDegree}$ (leading coefficient $${preset.topLeading}$). Denominator degree: $${preset.bottomDegree}$ (leading coefficient $${preset.bottomLeading}$).`}
          />
        </p>
        <p className="mt-2">
          <MathText text={preset.limitDescription} />
        </p>
        {preset.horizontalAsymptote != null ? (
          <p className="mt-2">
            <MathText
              text={`The graph approaches the horizontal asymptote $y = ${formatLimitValue(preset.horizontalAsymptote)}$ as $x \\to \\pm\\infty$.`}
            />
          </p>
        ) : null}
        <p className="mt-2 text-ink-muted">
          Sampling check at $x = 30$: $f(30) = {preset.evaluate(30).toFixed(4)}$.
          {" "}
          At $x = 100$: $f(100) = {preset.evaluate(100).toFixed(4)}$.
        </p>
      </div>
    </div>
  );
}

export function RevisionRationalLimitSimulator() {
  const [mode, setMode] = React.useState<RationalLimitMode>("removable");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "removable":
      content = <RemovableHoleMode />;
      formula =
        "\\lim_{x\\to a}\\frac{(x-a)P(x)}{(x-a)Q(x)} = \\lim_{x\\to a}\\frac{P(x)}{Q(x)} \\;(Q(a)\\ne 0)";
      break;
    case "asymptote":
      content = <VerticalAsymptoteMode />;
      formula =
        "\\text{If } p(a)\\ne 0 \\text{ and } q(a)=0,\\ \\frac{p(x)}{q(x)} \\to \\pm\\infty \\text{ near } x=a";
      break;
    case "infinity":
      content = <InfinityMode />;
      formula =
        "\\lim_{x\\to\\infty}\\frac{p(x)}{q(x)} = \\begin{cases} 0 & \\deg p < \\deg q \\\\ \\text{ratio of leading coefficients} & \\deg p = \\deg q \\\\ \\pm\\infty & \\deg p > \\deg q \\end{cases}";
      break;
  }

  return (
    <RevisionFrame
      explain={"Rational-function limits split into three cases. (1) Direct substitution works — limit is the value. (2) $0/0$ — factor and cancel the shared $(x-a)$ factor, then substitute. (3) $k/0$ with $k\\ne 0$ — vertical asymptote, two-sided limit does not exist. For limits at infinity, compare degrees instead."}
      formula={formula}
      title="R1.4 Rational Limit Simulator"
      widgetKey="revision-rational-limit-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "removable"} onClick={() => setMode("removable")}>
            Removable hole
          </ModeTab>
          <ModeTab active={mode === "asymptote"} onClick={() => setMode("asymptote")}>
            Vertical asymptote
          </ModeTab>
          <ModeTab active={mode === "infinity"} onClick={() => setMode("infinity")}>
            Limit at infinity
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

type DifferentiationMode = "secant" | "rules" | "tangent";

interface DiffPreset {
  label: string;
  latex: string;
  evaluate: (x: number) => number | null;
  derivative: (x: number) => number | null;
  derivativeLatex: string;
  xRange: [number, number];
  yRange: [number, number];
  initialX: number;
  domainNote?: string;
}

const DIFF_PRESETS: DiffPreset[] = [
  {
    label: "x ln x",
    latex: "h(x) = x\\ln x",
    evaluate: (x) => (x > 0 ? x * Math.log(x) : null),
    derivative: (x) => (x > 0 ? Math.log(x) + 1 : null),
    derivativeLatex: "h'(x) = \\ln x + 1",
    xRange: [0.05, 4],
    yRange: [-1.5, 5],
    initialX: 2,
    domainNote: "defined for $x > 0$ only — domain of $\\ln x$"
  },
  {
    label: "x²",
    latex: "f(x) = x^2",
    evaluate: (x) => x * x,
    derivative: (x) => 2 * x,
    derivativeLatex: "f'(x) = 2x",
    xRange: [-3, 3],
    yRange: [-1, 9],
    initialX: 1
  },
  {
    label: "sin x",
    latex: "f(x) = \\sin x",
    evaluate: (x) => Math.sin(x),
    derivative: (x) => Math.cos(x),
    derivativeLatex: "f'(x) = \\cos x",
    xRange: [-2 * Math.PI, 2 * Math.PI],
    yRange: [-1.5, 1.5],
    initialX: 0
  },
  {
    label: "eˣ",
    latex: "f(x) = e^x",
    evaluate: (x) => Math.exp(x),
    derivative: (x) => Math.exp(x),
    derivativeLatex: "f'(x) = e^x",
    xRange: [-2, 3],
    yRange: [-1, 20],
    initialX: 0
  }
];

function SecantToTangentMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = DIFF_PRESETS[presetIndex]!;
  const [x, setX] = React.useState(preset.initialX);
  const [h, setH] = React.useState(0.5);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setX(DIFF_PRESETS[nextIndex]!.initialX);
    setH(0.5);
  }

  const fx = preset.evaluate(x);
  const fxh = preset.evaluate(x + h);
  const secantSlope =
    fx != null && fxh != null && h !== 0 ? (fxh - fx) / h : null;
  const trueDerivative = preset.derivative(x);
  const sliderMin = preset.xRange[0] + 0.1;
  const sliderMax = preset.xRange[1] - 0.5;

  // Graph
  const width = 720;
  const height = 280;
  const padding = 36;
  const [xMin, xMax] = preset.xRange;
  const [yMin, yMax] = preset.yRange;
  const scaleX = (value: number) =>
    padding + ((value - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (value: number) =>
    height - padding - ((value - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const fnSegments = buildPlotSegments(
    preset.evaluate,
    xMin,
    xMax,
    220,
    scaleX,
    scaleY,
    yMin,
    yMax
  );
  // Tangent line at x: passes through (x, f(x)) with slope f'(x)
  let tangentLine: { x1: number; y1: number; x2: number; y2: number } | null = null;
  if (fx != null && trueDerivative != null) {
    const span = (xMax - xMin) * 0.18;
    tangentLine = {
      x1: scaleX(x - span),
      y1: scaleY(fx - trueDerivative * span),
      x2: scaleX(x + span),
      y2: scaleY(fx + trueDerivative * span)
    };
  }
  // Secant line through (x, f(x)) and (x+h, f(x+h))
  let secantLine: { x1: number; y1: number; x2: number; y2: number } | null = null;
  if (fx != null && fxh != null) {
    const span = Math.max((xMax - xMin) * 0.2, h * 1.3);
    const slope = secantSlope ?? 0;
    secantLine = {
      x1: scaleX(x - span * 0.3),
      y1: scaleY(fx - slope * span * 0.3),
      x2: scaleX(x + span),
      y2: scaleY(fx + slope * span)
    };
  }

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="The dashed blue line is the secant through $(x, f(x))$ and $(x+h, f(x+h))$; its slope is the average rate of change over the step $h$. The solid green line is the tangent at $x$; its slope is the derivative $f'(x)$. Shrink $h$ toward $0$ and watch the secant slope converge on the derivative — that is the limit definition in action."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Function
        </span>
        {DIFF_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={`${preset.latex},\\qquad ${preset.derivativeLatex}`} />
      <svg
        aria-label="Secant and tangent on the function graph"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        {fnSegments.map((points, index) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={index}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        {secantLine ? (
          <line
            className="stroke-primary"
            strokeDasharray="6 4"
            strokeWidth="2"
            x1={secantLine.x1}
            x2={secantLine.x2}
            y1={secantLine.y1}
            y2={secantLine.y2}
          />
        ) : null}
        {tangentLine ? (
          <line
            className="stroke-success"
            strokeWidth="2.5"
            x1={tangentLine.x1}
            x2={tangentLine.x2}
            y1={tangentLine.y1}
            y2={tangentLine.y2}
          />
        ) : null}
        {fx != null ? (
          <circle
            className="fill-success stroke-rim"
            cx={scaleX(x)}
            cy={scaleY(fx)}
            r={6}
            strokeWidth="2"
          />
        ) : null}
        {fxh != null ? (
          <circle
            className="fill-primary stroke-rim"
            cx={scaleX(x + h)}
            cy={scaleY(fxh)}
            r={5}
            strokeWidth="2"
          />
        ) : null}
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <div className="grid gap-3 sm:grid-cols-2">
        <SliderField
          label="Point x"
          max={sliderMax}
          min={sliderMin}
          onChange={setX}
          step={0.05}
          value={x}
        />
        <SliderField
          label="Step h"
          max={1.5}
          min={0.01}
          onChange={setH}
          step={0.01}
          value={h}
        />
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <span className="font-semibold">Secant slope:</span>{" "}
          {secantSlope == null ? "undefined" : secantSlope.toFixed(4)}
          {"  ·  "}
          <span className="font-semibold">
            <MathText text="True derivative $f'(x)$:" />
          </span>{" "}
          {trueDerivative == null ? "undefined" : trueDerivative.toFixed(4)}
        </p>
        <MathText
          as="div"
          className="mt-1 text-ink-muted"
          text="As $h\to 0$, the secant slope $\dfrac{f(x+h)-f(x)}{h}$ approaches the derivative $f'(x)$ — that is the limit definition of the derivative."
        />
        {preset.domainNote ? (
          <p className="mt-1 text-xs text-ink-muted">
            ($f$ is {preset.domainNote}.)
          </p>
        ) : null}
      </div>
    </div>
  );
}

interface RuleAnalysis {
  label: string;
  latex: string;
  outerRule: "basic" | "sum" | "product" | "quotient" | "composite" | "mixed";
  ruleNote: string;
  derivationLatex: string;
  derivativeLatex: string;
}

const RULE_ANALYSES: RuleAnalysis[] = [
  {
    label: "x²",
    latex: "f(x) = x^2",
    outerRule: "basic",
    ruleNote:
      "Power rule: $\\dfrac{d}{dx}(x^n) = n\\,x^{n-1}$. Here $n=2$, so multiply by $2$ and reduce the power by $1$.",
    derivationLatex: "\\dfrac{d}{dx}(x^2) = 2\\,x^{2-1} = 2x",
    derivativeLatex: "f'(x) = 2x"
  },
  {
    label: "1/x³",
    latex: "f(x) = \\dfrac{1}{x^3}",
    outerRule: "basic",
    ruleNote:
      "Rewrite as a negative power before differentiating: $\\dfrac{1}{x^3} = x^{-3}$. Then the power rule gives the answer cleanly without needing the quotient rule.",
    derivationLatex: "\\dfrac{d}{dx}(x^{-3}) = -3\\,x^{-4} = -\\dfrac{3}{x^4}",
    derivativeLatex: "f'(x) = -\\dfrac{3}{x^4}"
  },
  {
    label: "x ln x",
    latex: "h(x) = x\\ln x",
    outerRule: "product",
    ruleNote:
      "Two functions multiplied — the product rule applies: $(uv)' = u'v + uv'$ with $u=x$ and $v=\\ln x$.",
    derivationLatex:
      "(uv)' = (1)(\\ln x) + (x)\\!\\left(\\dfrac{1}{x}\\right) = \\ln x + 1",
    derivativeLatex: "h'(x) = \\ln x + 1"
  },
  {
    label: "(2x+5)³",
    latex: "f(x) = (2x+5)^3",
    outerRule: "composite",
    ruleNote:
      "Composite: a power applied to a linear expression. Chain rule: $\\dfrac{d}{dx}(u^3) = 3u^2$ multiplied by the inner derivative $\\dfrac{d}{dx}(2x+5) = 2$.",
    derivationLatex:
      "\\dfrac{d}{dx}(2x+5)^3 = 3(2x+5)^2 \\cdot 2 = 6(2x+5)^2",
    derivativeLatex: "f'(x) = 6(2x+5)^2"
  },
  {
    label: "x cos 2x",
    latex: "f(x) = x\\cos(2x)",
    outerRule: "mixed",
    ruleNote:
      "Product on the outside, chain on the inside of the second factor. Product rule with $u=x$, $v=\\cos 2x$. Differentiating $v$ requires the chain rule: $v' = -\\sin(2x)\\cdot 2 = -2\\sin 2x$.",
    derivationLatex:
      "(uv)' = (1)\\cos 2x + (x)(-2\\sin 2x) = \\cos 2x - 2x\\sin 2x",
    derivativeLatex: "f'(x) = \\cos 2x - 2x\\sin 2x"
  },
  {
    label: "e^(-x²/2)",
    latex: "f(x) = e^{-x^2/2}",
    outerRule: "composite",
    ruleNote:
      "Composite: $e$ raised to a function. Chain rule: outer derivative is $e^u$ (unchanged), inner derivative is $\\dfrac{d}{dx}\\!\\left(-\\dfrac{x^2}{2}\\right) = -x$.",
    derivationLatex:
      "\\dfrac{d}{dx} e^{-x^2/2} = e^{-x^2/2} \\cdot (-x) = -xe^{-x^2/2}",
    derivativeLatex: "f'(x) = -xe^{-x^2/2}"
  }
];

function RuleSelectorMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = RULE_ANALYSES[presetIndex]!;

  return (
    <div className="grid gap-4">
      <p className="text-xs leading-5 text-ink-muted">
        Pick an expression. The simulator identifies the outer structure
        (basic, product, composite, mixed, …) and shows the matching rule
        being applied step by step. This is the rule-selection skill — the
        actual differentiation becomes mechanical once the classification is
        right.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Expression
        </span>
        {RULE_ANALYSES.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => setPresetIndex(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={preset.latex} />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-primary">
            Outer structure:
          </span>{" "}
          <span className="font-semibold text-foreground">{preset.outerRule}</span>
        </p>
        <p className="mt-2">
          <MathText text={preset.ruleNote} />
        </p>
        <div className="mt-3">
          <MathBlock latex={preset.derivationLatex} />
        </div>
        <div className="mt-2">
          <MathBlock latex={preset.derivativeLatex} />
        </div>
      </div>
    </div>
  );
}

function TangentExplorerMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = DIFF_PRESETS[presetIndex]!;
  const [x, setX] = React.useState(preset.initialX);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setX(DIFF_PRESETS[nextIndex]!.initialX);
  }

  const fx = preset.evaluate(x);
  const slope = preset.derivative(x);
  // Build tangent line endpoints for plotting.
  const span = (preset.xRange[1] - preset.xRange[0]) * 0.18;
  const width = 720;
  const height = 280;
  const padding = 36;
  const [xMin, xMax] = preset.xRange;
  const [yMin, yMax] = preset.yRange;
  const scaleX = (value: number) =>
    padding + ((value - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (value: number) =>
    height - padding - ((value - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const fnSegments = buildPlotSegments(
    preset.evaluate,
    xMin,
    xMax,
    220,
    scaleX,
    scaleY,
    yMin,
    yMax
  );
  let tangent: { x1: number; y1: number; x2: number; y2: number } | null = null;
  if (fx != null && slope != null) {
    tangent = {
      x1: scaleX(x - span),
      y1: scaleY(fx - slope * span),
      x2: scaleX(x + span),
      y2: scaleY(fx + slope * span)
    };
  }

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="Pick a function and drag $x$ along its domain. The simulator draws the tangent line at $(x, f(x))$ and reports its slope $f'(x)$ in real time. The slope changes from point to point — that changing slope is the derivative function."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Function
        </span>
        {DIFF_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={`${preset.latex},\\qquad ${preset.derivativeLatex}`} />
      <svg
        aria-label="Tangent line at a point on the graph"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        {fnSegments.map((points, index) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={index}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        {tangent ? (
          <line
            className="stroke-success"
            strokeWidth="2.5"
            x1={tangent.x1}
            x2={tangent.x2}
            y1={tangent.y1}
            y2={tangent.y2}
          />
        ) : null}
        {fx != null ? (
          <circle
            className="fill-success stroke-rim"
            cx={scaleX(x)}
            cy={scaleY(fx)}
            r={7}
            strokeWidth="2"
          />
        ) : null}
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <SliderField
        label="Point x"
        max={preset.xRange[1] - 0.1}
        min={preset.xRange[0] + 0.1}
        onChange={setX}
        step={0.05}
        value={x}
      />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        {fx != null && slope != null ? (
          <>
            <p>
              <MathText
                text={`At $x = ${x.toFixed(2)}$: $f(x) = ${fx.toFixed(3)}$, and the tangent slope is $f'(x) = ${slope.toFixed(3)}$.`}
              />
            </p>
            <p className="mt-1 text-ink-muted">
              The tangent line equation is{" "}
              <MathText
                text={`$y - ${fx.toFixed(3)} = ${slope.toFixed(3)}\\,(x - ${x.toFixed(2)})$.`}
              />
            </p>
          </>
        ) : (
          <p>$f$ is undefined at this $x$ (outside the domain).</p>
        )}
      </div>
    </div>
  );
}

export function RevisionDifferentiationSimulator() {
  const [mode, setMode] = React.useState<DifferentiationMode>("secant");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "secant":
      content = <SecantToTangentMode />;
      formula = "f'(x) = \\lim_{h\\to 0}\\dfrac{f(x+h)-f(x)}{h}";
      break;
    case "rules":
      content = <RuleSelectorMode />;
      formula =
        "(uv)'=u'v+uv',\\quad (f\\circ g)'=f'(g(x))\\,g'(x),\\quad (x^n)'=n\\,x^{n-1}";
      break;
    case "tangent":
      content = <TangentExplorerMode />;
      formula = "f'(x) = \\text{slope of the tangent line at } (x,f(x))";
      break;
  }

  return (
    <RevisionFrame
      explain="Differentiation has two faces: a definition (limit of average slopes) and a procedure (rule selection). Modes 1 and 3 show the geometric meaning — secant→tangent and live tangent slope; mode 2 trains the classification skill that makes the rules mechanical."
      formula={formula}
      title="R1.5 Differentiation Rule Simulator"
      widgetKey="revision-differentiation-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "secant"} onClick={() => setMode("secant")}>
            Secant → tangent
          </ModeTab>
          <ModeTab active={mode === "rules"} onClick={() => setMode("rules")}>
            Rule selector
          </ModeTab>
          <ModeTab active={mode === "tangent"} onClick={() => setMode("tangent")}>
            Tangent explorer
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

type TangentNormalMode = "explorer" | "perpendicularity";

interface TangentPreset {
  label: string;
  latex: string;
  evaluate: (x: number) => number | null;
  derivative: (x: number) => number | null;
  derivativeLatex: string;
  xRange: [number, number];
  yRange: [number, number];
  initialX: number;
}

const TANGENT_PRESETS: TangentPreset[] = [
  {
    label: "y = 4x + 1/x",
    latex: "y = 4x + \\dfrac{1}{x}",
    evaluate: (x) => (Math.abs(x) < 1e-9 ? null : 4 * x + 1 / x),
    derivative: (x) => (Math.abs(x) < 1e-9 ? null : 4 - 1 / (x * x)),
    derivativeLatex: "y' = 4 - \\dfrac{1}{x^2}",
    xRange: [-3, 3],
    yRange: [-12, 12],
    initialX: 1
  },
  {
    label: "y = x²",
    latex: "y = x^2",
    evaluate: (x) => x * x,
    derivative: (x) => 2 * x,
    derivativeLatex: "y' = 2x",
    xRange: [-3, 3],
    yRange: [-1, 9],
    initialX: 1
  },
  {
    label: "y = x³ − 3x",
    latex: "y = x^3 - 3x",
    evaluate: (x) => x * x * x - 3 * x,
    derivative: (x) => 3 * x * x - 3,
    derivativeLatex: "y' = 3x^2 - 3",
    xRange: [-3, 3],
    yRange: [-6, 6],
    initialX: 1.5
  },
  {
    label: "y = sin x",
    latex: "y = \\sin x",
    evaluate: (x) => Math.sin(x),
    derivative: (x) => Math.cos(x),
    derivativeLatex: "y' = \\cos x",
    xRange: [-2 * Math.PI, 2 * Math.PI],
    yRange: [-2, 2],
    initialX: 0
  },
  {
    label: "y = eˣ",
    latex: "y = e^x",
    evaluate: (x) => Math.exp(x),
    derivative: (x) => Math.exp(x),
    derivativeLatex: "y' = e^x",
    xRange: [-2, 3],
    yRange: [-1, 20],
    initialX: 0
  }
];

function TangentNormalExplorerMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = TANGENT_PRESETS[presetIndex]!;
  const [x, setX] = React.useState(preset.initialX);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setX(TANGENT_PRESETS[nextIndex]!.initialX);
  }

  const yValue = preset.evaluate(x);
  const tangentSlope = preset.derivative(x);
  const normalSlope =
    tangentSlope == null || Math.abs(tangentSlope) < 1e-9
      ? null
      : -1 / tangentSlope;
  const productCheck =
    tangentSlope != null && normalSlope != null
      ? tangentSlope * normalSlope
      : null;

  const width = 720;
  const height = 320;
  const padding = 40;
  const [xMin, xMax] = preset.xRange;
  const [yMin, yMax] = preset.yRange;
  const scaleX = (value: number) =>
    padding + ((value - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (value: number) =>
    height - padding - ((value - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const fnSegments = buildPlotSegments(
    preset.evaluate,
    xMin,
    xMax,
    260,
    scaleX,
    scaleY,
    yMin,
    yMax
  );
  // Line endpoints across the visible plot for a line through (x, yValue) with given slope.
  function fullLine(slope: number): { x1: number; y1: number; x2: number; y2: number } | null {
    if (yValue == null || !Number.isFinite(slope)) return null;
    const dx = (xMax - xMin) * 0.25;
    return {
      x1: scaleX(x - dx),
      y1: scaleY(yValue - slope * dx),
      x2: scaleX(x + dx),
      y2: scaleY(yValue + slope * dx)
    };
  }
  const tangentLine = tangentSlope != null ? fullLine(tangentSlope) : null;
  const normalLine = normalSlope != null ? fullLine(normalSlope) : null;
  // Special case: vertical normal when tangent is horizontal.
  const verticalNormalAtX = tangentSlope != null && Math.abs(tangentSlope) < 1e-9 ? x : null;

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="Pick a curve and drag the contact point along it. The tangent line is drawn in green and the normal in red. Both pass through the contact point, and they meet at exactly $90^\circ$. The equations below update in real time."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Curve
        </span>
        {TANGENT_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={`${preset.latex},\\qquad ${preset.derivativeLatex}`} />
      <svg
        aria-label="Tangent and normal lines on a curve"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        {fnSegments.map((points, index) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={index}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        {tangentLine ? (
          <line
            className="stroke-success"
            strokeWidth="2.5"
            x1={tangentLine.x1}
            x2={tangentLine.x2}
            y1={tangentLine.y1}
            y2={tangentLine.y2}
          />
        ) : null}
        {normalLine ? (
          <line
            className="stroke-review"
            strokeWidth="2.5"
            x1={normalLine.x1}
            x2={normalLine.x2}
            y1={normalLine.y1}
            y2={normalLine.y2}
          />
        ) : null}
        {verticalNormalAtX != null ? (
          <line
            className="stroke-review"
            strokeWidth="2.5"
            x1={scaleX(verticalNormalAtX)}
            x2={scaleX(verticalNormalAtX)}
            y1={padding}
            y2={height - padding}
          />
        ) : null}
        {yValue != null ? (
          <circle
            className="fill-accent stroke-rim"
            cx={scaleX(x)}
            cy={scaleY(yValue)}
            r={7}
            strokeWidth="2"
          />
        ) : null}
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <SliderField
        label="Contact x value"
        max={preset.xRange[1] - 0.1}
        min={preset.xRange[0] + 0.1}
        onChange={setX}
        step={0.05}
        value={x}
      />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        {yValue != null && tangentSlope != null ? (
          <>
            <p>
              <MathText
                text={`Contact point: $(${x.toFixed(2)},\\ ${yValue.toFixed(3)})$.`}
              />
            </p>
            <p>
              <MathText
                text={`Tangent slope: $m_T = ${tangentSlope.toFixed(3)}$. Tangent line: $y - ${yValue.toFixed(3)} = ${tangentSlope.toFixed(3)}\\,(x - ${x.toFixed(2)})$.`}
              />
            </p>
            {normalSlope != null ? (
              <>
                <p>
                  <MathText
                    text={`Normal slope: $m_N = -\\dfrac{1}{m_T} = ${normalSlope.toFixed(3)}$. Normal line: $y - ${yValue.toFixed(3)} = ${normalSlope.toFixed(3)}\\,(x - ${x.toFixed(2)})$.`}
                  />
                </p>
                <p className="mt-1 text-ink-muted">
                  <MathText
                    text={`Perpendicularity check: $m_T \\cdot m_N = ${productCheck!.toFixed(4)} \\approx -1$ ✓.`}
                  />
                </p>
              </>
            ) : (
              <p className="text-review">
                The tangent is horizontal ($m_T = 0$), so the normal is the
                vertical line <MathText text={`$x = ${x.toFixed(2)}$`} /> (slope undefined).
              </p>
            )}
          </>
        ) : (
          <p>The curve is undefined at this $x$.</p>
        )}
      </div>
    </div>
  );
}

function PerpendicularityMode() {
  const [tangentSlope, setTangentSlope] = React.useState(2);
  const normalSlope =
    Math.abs(tangentSlope) < 1e-9 ? null : -1 / tangentSlope;
  const product = normalSlope == null ? null : tangentSlope * normalSlope;
  const angleTangent = Math.atan(tangentSlope);
  const angleNormal = normalSlope == null ? Math.PI / 2 : Math.atan(normalSlope);

  // Plot both lines through the origin.
  const width = 480;
  const height = 360;
  const padding = 40;
  const range = 4;
  const scaleX = (v: number) =>
    padding + ((v + range) / (2 * range)) * (width - 2 * padding);
  const scaleY = (v: number) =>
    height - padding - ((v + range) / (2 * range)) * (height - 2 * padding);

  function endpointsFromAngle(angle: number) {
    const length = range * 0.95;
    return {
      x1: scaleX(-length * Math.cos(angle)),
      y1: scaleY(-length * Math.sin(angle)),
      x2: scaleX(length * Math.cos(angle)),
      y2: scaleY(length * Math.sin(angle))
    };
  }

  const tangentEndpoints = endpointsFromAngle(angleTangent);
  const normalEndpoints =
    normalSlope == null
      ? // Vertical line
        {
          x1: scaleX(0),
          y1: scaleY(-range),
          x2: scaleX(0),
          y2: scaleY(range)
        }
      : endpointsFromAngle(angleNormal);

  // Right-angle marker: a small square at the intersection, oriented along
  // the tangent and normal directions.
  const markerSize = 18;
  const ux = Math.cos(angleTangent);
  const uy = Math.sin(angleTangent);
  const nx = normalSlope == null ? 0 : Math.cos(angleNormal);
  const ny = normalSlope == null ? 1 : Math.sin(angleNormal);
  const originX = scaleX(0);
  const originY = scaleY(0);
  const markerPath = `M ${originX + markerSize * ux} ${originY - markerSize * uy} L ${originX + markerSize * (ux + nx)} ${originY - markerSize * (uy + ny)} L ${originX + markerSize * nx} ${originY - markerSize * ny}`;

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="Sweep the tangent slope $m_T$ with the slider. The green line is the tangent and the red line is the normal — perpendicular to it. The right-angle marker at the intersection updates as you drag. Watch what happens when $m_T = 0$ (the normal becomes vertical) and when $m_T$ is large (the normal flattens out)."
      />
      <SliderField
        label="Tangent slope m_T"
        max={4}
        min={-4}
        onChange={setTangentSlope}
        step={0.1}
        value={tangentSlope}
      />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <svg
          aria-label="Perpendicular tangent and normal lines"
          className="mx-auto w-full max-w-[420px]"
          role="img"
          viewBox={`0 0 ${width} ${height}`}
        >
          <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
          <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
          {[-3, -2, -1, 1, 2, 3].map((v) => (
            <g key={v}>
              <line
                className="stroke-rim/20"
                x1={scaleX(v)}
                x2={scaleX(v)}
                y1={scaleY(0) - 3}
                y2={scaleY(0) + 3}
              />
              <line
                className="stroke-rim/20"
                x1={scaleX(0) - 3}
                x2={scaleX(0) + 3}
                y1={scaleY(v)}
                y2={scaleY(v)}
              />
            </g>
          ))}
          <line
            className="stroke-success"
            strokeWidth="3"
            x1={tangentEndpoints.x1}
            x2={tangentEndpoints.x2}
            y1={tangentEndpoints.y1}
            y2={tangentEndpoints.y2}
          />
          <line
            className="stroke-review"
            strokeWidth="3"
            x1={normalEndpoints.x1}
            x2={normalEndpoints.x2}
            y1={normalEndpoints.y1}
            y2={normalEndpoints.y2}
          />
          {/* Right-angle marker */}
          <path
            className="fill-none stroke-rim/70"
            d={markerPath}
            strokeWidth="1.5"
          />
          <circle
            className="fill-accent stroke-rim"
            cx={originX}
            cy={originY}
            r={5}
            strokeWidth="2"
          />
          <rect
            className="fill-none stroke-rim/40"
            height={height - 2 * padding}
            width={width - 2 * padding}
            x={padding}
            y={padding}
          />
        </svg>
        <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
          <p>
            <MathText
              text={`Tangent slope: $m_T = ${tangentSlope.toFixed(2)}$.`}
            />
          </p>
          {normalSlope != null ? (
            <>
              <p>
                <MathText
                  text={`Normal slope: $m_N = -\\dfrac{1}{m_T} = ${normalSlope.toFixed(3)}$.`}
                />
              </p>
              <p>
                <MathText
                  text={`Product: $m_T \\cdot m_N = ${product!.toFixed(4)} = -1$ ✓.`}
                />
              </p>
            </>
          ) : (
            <p className="text-review">
              <MathText
                text={`Tangent is horizontal ($m_T = 0$). The normal is vertical: $x = 0$, slope undefined.`}
              />
            </p>
          )}
          <p className="mt-3 text-ink-muted">
            <MathText
              text={`Geometrically, the angles of the two lines with the horizontal differ by exactly $90^\\circ$ — the tangent's angle is $\\arctan(m_T)$ and the normal's is $\\arctan(m_N)$ (or $\\pi/2$ when undefined).`}
            />
          </p>
        </div>
      </div>
    </div>
  );
}

export function RevisionTangentNormalSimulator() {
  const [mode, setMode] = React.useState<TangentNormalMode>("explorer");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "explorer":
      content = <TangentNormalExplorerMode />;
      formula =
        "m_T = f'(a),\\quad m_N = -\\dfrac{1}{m_T},\\quad y - f(a) = m\\,(x - a)";
      break;
    case "perpendicularity":
      content = <PerpendicularityMode />;
      formula = "m_T \\cdot m_N = -1 \\iff m_N = -\\dfrac{1}{m_T}";
      break;
  }

  return (
    <RevisionFrame
      explain="Tangent and normal lines are determined entirely by the derivative at the contact point and the negative-reciprocal slope rule. The first mode shows both lines living on the curve; the second isolates the perpendicularity itself."
      formula={formula}
      title="R1.6 Tangent and Normal Simulator"
      widgetKey="revision-tangent-normal-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "explorer"} onClick={() => setMode("explorer")}>
            Tangent + normal
          </ModeTab>
          <ModeTab
            active={mode === "perpendicularity"}
            onClick={() => setMode("perpendicularity")}
          >
            Perpendicularity
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

type StationaryMode = "curve" | "sign-chart";

interface StationaryPreset {
  label: string;
  fLatex: string;
  fPrimeLatex: string;
  evaluate: (x: number) => number;
  derivative: (x: number) => number;
  // Sorted stationary x-values with their classifications.
  stationary: {
    x: number;
    y: number;
    classification: "max" | "min" | "inflection";
  }[];
  xRange: [number, number];
  yRange: [number, number];
  initialX: number;
}

const STATIONARY_PRESETS: StationaryPreset[] = [
  {
    label: "2x³ − 9x² + 12x − 3",
    fLatex: "y = 2x^3 - 9x^2 + 12x - 3",
    fPrimeLatex: "y' = 6(x-1)(x-2)",
    evaluate: (x) => 2 * x ** 3 - 9 * x * x + 12 * x - 3,
    derivative: (x) => 6 * (x - 1) * (x - 2),
    stationary: [
      { x: 1, y: 2, classification: "max" },
      { x: 2, y: 1, classification: "min" }
    ],
    xRange: [-0.5, 3.5],
    yRange: [-4, 5],
    initialX: 1
  },
  {
    label: "x³ − 3x",
    fLatex: "y = x^3 - 3x",
    fPrimeLatex: "y' = 3(x-1)(x+1)",
    evaluate: (x) => x ** 3 - 3 * x,
    derivative: (x) => 3 * x * x - 3,
    stationary: [
      { x: -1, y: 2, classification: "max" },
      { x: 1, y: -2, classification: "min" }
    ],
    xRange: [-2.5, 2.5],
    yRange: [-4, 4],
    initialX: -1
  },
  {
    label: "x³ (stationary inflection)",
    fLatex: "y = x^3",
    fPrimeLatex: "y' = 3x^2",
    evaluate: (x) => x ** 3,
    derivative: (x) => 3 * x * x,
    stationary: [{ x: 0, y: 0, classification: "inflection" }],
    xRange: [-2, 2],
    yRange: [-4, 4],
    initialX: 0
  },
  {
    label: "x⁴ − 4x³",
    fLatex: "y = x^4 - 4x^3",
    fPrimeLatex: "y' = 4x^2(x - 3)",
    evaluate: (x) => x ** 4 - 4 * x ** 3,
    derivative: (x) => 4 * x * x * (x - 3),
    stationary: [
      { x: 0, y: 0, classification: "inflection" },
      { x: 3, y: -27, classification: "min" }
    ],
    xRange: [-1.5, 4.5],
    yRange: [-32, 10],
    initialX: 0
  }
];

const CLASSIFICATION_LABEL: Record<"max" | "min" | "inflection", string> = {
  max: "local maximum",
  min: "local minimum",
  inflection: "stationary inflection"
};

const CLASSIFICATION_COLOR: Record<"max" | "min" | "inflection", string> = {
  max: "fill-success",
  min: "fill-primary",
  inflection: "fill-accent"
};

function CurveAndClassificationMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = STATIONARY_PRESETS[presetIndex]!;
  const [x, setX] = React.useState(preset.initialX);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setX(STATIONARY_PRESETS[nextIndex]!.initialX);
  }

  const fx = preset.evaluate(x);
  const slope = preset.derivative(x);
  // Find the nearest known stationary point (for the live readout).
  const nearestStationary = preset.stationary.reduce<
    null | (typeof preset.stationary)[number]
  >((closest, candidate) => {
    if (Math.abs(candidate.x - x) > 0.12) return closest;
    if (!closest) return candidate;
    return Math.abs(candidate.x - x) < Math.abs(closest.x - x) ? candidate : closest;
  }, null);

  const width = 720;
  const height = 320;
  const padding = 40;
  const [xMin, xMax] = preset.xRange;
  const [yMin, yMax] = preset.yRange;
  const scaleX = (v: number) =>
    padding + ((v - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (v: number) =>
    height - padding - ((v - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const curveSegments = buildPlotSegments(
    (v) => preset.evaluate(v),
    xMin,
    xMax,
    260,
    scaleX,
    scaleY,
    yMin,
    yMax
  );
  // Tangent line at the moving point
  const tangentSpan = (xMax - xMin) * 0.16;
  const tangent = {
    x1: scaleX(x - tangentSpan),
    y1: scaleY(fx - slope * tangentSpan),
    x2: scaleX(x + tangentSpan),
    y2: scaleY(fx + slope * tangentSpan)
  };

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="Pick a curve and drag $x$ along it. The tangent line is drawn at the moving point, and the curve's known stationary points are marked with coloured dots: green = local max, blue = local min, orange = stationary inflection. As you slide through a stationary point the tangent flattens to horizontal."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Curve
        </span>
        {STATIONARY_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={`${preset.fLatex},\\qquad ${preset.fPrimeLatex}`} />
      <svg
        aria-label="Function with stationary points marked"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        {curveSegments.map((points, index) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={index}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        <line
          className="stroke-success"
          strokeWidth="2"
          x1={tangent.x1}
          x2={tangent.x2}
          y1={tangent.y1}
          y2={tangent.y2}
        />
        {/* Coloured stationary markers */}
        {preset.stationary.map((pt) => (
          <g key={`${pt.x}-${pt.y}`}>
            <circle
              className={`${CLASSIFICATION_COLOR[pt.classification]} stroke-rim`}
              cx={scaleX(pt.x)}
              cy={scaleY(pt.y)}
              r={8}
              strokeWidth="2"
            />
            <text
              className="fill-rim font-mono text-[10px] font-bold"
              textAnchor="middle"
              x={scaleX(pt.x)}
              y={scaleY(pt.y) - 14}
            >
              {pt.classification.toUpperCase()}
            </text>
          </g>
        ))}
        {/* Moving point */}
        <circle
          className="fill-accent stroke-rim"
          cx={scaleX(x)}
          cy={scaleY(fx)}
          r={5}
          strokeWidth="2"
        />
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <SliderField
        label="x value"
        max={preset.xRange[1] - 0.1}
        min={preset.xRange[0] + 0.1}
        onChange={setX}
        step={0.05}
        value={x}
      />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <MathText
            text={`At $x = ${x.toFixed(2)}$: $f(x) = ${fx.toFixed(3)}$, slope $f'(x) = ${slope.toFixed(3)}$.`}
          />
        </p>
        {nearestStationary ? (
          <p className="mt-1 font-semibold">
            <MathText
              text={`You are at (or very near) the ${CLASSIFICATION_LABEL[nearestStationary.classification]} $(${nearestStationary.x},\\ ${nearestStationary.y})$.`}
            />
          </p>
        ) : (
          <p className="mt-1 text-ink-muted">
            {slope > 0
              ? "Slope is positive — the function is increasing here."
              : slope < 0
                ? "Slope is negative — the function is decreasing here."
                : "Slope is zero — you are on a stationary point."}
          </p>
        )}
      </div>
    </div>
  );
}

interface SignChartPreset {
  label: string;
  fPrimeLatex: string;
  // Factors with their multiplicities (and a description for display).
  factors: { latex: string; root: number; multiplicity: number }[];
  classifications: Record<number, "max" | "min" | "inflection">;
  // A constant multiplier in front (default 1).
  leadingConstant?: number;
}

const SIGN_CHART_PRESETS: SignChartPreset[] = [
  {
    label: "f'(x) = 6(x−1)(x−2)",
    fPrimeLatex: "f'(x) = 6(x-1)(x-2)",
    factors: [
      { latex: "x-1", root: 1, multiplicity: 1 },
      { latex: "x-2", root: 2, multiplicity: 1 }
    ],
    classifications: { 1: "max", 2: "min" },
    leadingConstant: 6
  },
  {
    label: "f'(x) = x²(2x−1)(x−1)",
    fPrimeLatex: "f'(x) = x^2(2x-1)(x-1)",
    factors: [
      { latex: "x^2", root: 0, multiplicity: 2 },
      { latex: "2x-1", root: 0.5, multiplicity: 1 },
      { latex: "x-1", root: 1, multiplicity: 1 }
    ],
    classifications: { 0: "inflection", 0.5: "max", 1: "min" }
  },
  {
    label: "f'(x) = 3(x−1)²(x−2)³(x−3)⁴(x−4)",
    fPrimeLatex: "f'(x) = 3(x-1)^2(x-2)^3(x-3)^4(x-4)",
    factors: [
      { latex: "(x-1)^2", root: 1, multiplicity: 2 },
      { latex: "(x-2)^3", root: 2, multiplicity: 3 },
      { latex: "(x-3)^4", root: 3, multiplicity: 4 },
      { latex: "x-4", root: 4, multiplicity: 1 }
    ],
    classifications: { 1: "inflection", 2: "max", 3: "inflection", 4: "min" },
    leadingConstant: 3
  }
];

// Evaluate a single factor (x - root)^multiplicity at a test value.
function evaluateFactor(factor: { root: number; multiplicity: number }, x: number) {
  const base = x - factor.root;
  return Math.pow(base, factor.multiplicity);
}

function signOf(value: number) {
  if (Math.abs(value) < 1e-12) return 0;
  return value > 0 ? 1 : -1;
}

function signGlyphFromNumber(value: number) {
  const s = signOf(value);
  if (s === 0) return "0";
  return s > 0 ? "+" : "−";
}

function SignChartMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = SIGN_CHART_PRESETS[presetIndex]!;
  const sortedRoots = [...preset.factors.map((f) => f.root)]
    .filter((value, index, array) => array.indexOf(value) === index)
    .sort((a, b) => a - b);
  // Build intervals (-∞, r1), (r1, r2), ..., (rn, ∞)
  const intervals = [Number.NEGATIVE_INFINITY, ...sortedRoots, Number.POSITIVE_INFINITY];
  const testValues = intervals.slice(0, -1).map((lo, i) => {
    const hi = intervals[i + 1]!;
    if (lo === Number.NEGATIVE_INFINITY) return hi - 1;
    if (hi === Number.POSITIVE_INFINITY) return lo + 1;
    return (lo + hi) / 2;
  });
  const leadingConstant = preset.leadingConstant ?? 1;
  // Sign of each factor at each test value
  const factorSignsPerInterval = preset.factors.map((factor) =>
    testValues.map((tx) => signGlyphFromNumber(evaluateFactor(factor, tx)))
  );
  const combinedSigns = testValues.map((tx) => {
    const product =
      leadingConstant *
      preset.factors.reduce((acc, factor) => acc * evaluateFactor(factor, tx), 1);
    return signGlyphFromNumber(product);
  });

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="Pick a factored derivative and watch the sign chart build itself. Each row is a factor's sign across the intervals between the roots; the bottom row is the product (the sign of $f'$). Adjacent sign changes classify the stationary point — $+\to -$ is a maximum, $-\to +$ is a minimum, and no change is a stationary inflection."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Derivative
        </span>
        {SIGN_CHART_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => setPresetIndex(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={preset.fPrimeLatex} />
      <div className="overflow-x-auto rounded-md border-2 border-rim bg-white shadow-hard-sm">
        <table className="w-full text-center font-mono text-xs">
          <thead>
            <tr className="bg-surface-soft">
              <th className="border-b-2 border-rim px-3 py-2 text-left font-bold">
                Factor / interval
              </th>
              {testValues.map((tx, i) => {
                const lo = intervals[i]!;
                const hi = intervals[i + 1]!;
                const lowStr =
                  lo === Number.NEGATIVE_INFINITY ? "-∞" : lo.toString();
                const highStr =
                  hi === Number.POSITIVE_INFINITY ? "∞" : hi.toString();
                return (
                  <th
                    className="border-b-2 border-rim px-3 py-2 font-bold"
                    key={i}
                  >
                    ({lowStr}, {highStr})
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {leadingConstant !== 1 ? (
              <tr>
                <td className="border-b border-rim/30 px-3 py-2 text-left font-semibold text-ink-muted">
                  <MathText text={`$${leadingConstant}$ (constant)`} />
                </td>
                {testValues.map((_, i) => (
                  <td className="border-b border-rim/30 px-3 py-2" key={i}>
                    {leadingConstant > 0 ? "+" : "−"}
                  </td>
                ))}
              </tr>
            ) : null}
            {preset.factors.map((factor, factorIndex) => (
              <tr key={`${factor.latex}-${factor.root}`}>
                <td className="border-b border-rim/30 px-3 py-2 text-left font-semibold text-ink-muted">
                  <MathText text={`$${factor.latex}$`} />
                  <span className="ml-2 text-[0.6rem] text-ink-muted/70">
                    (mult. {factor.multiplicity}
                    {factor.multiplicity % 2 === 0 ? ", even" : ", odd"})
                  </span>
                </td>
                {factorSignsPerInterval[factorIndex]!.map((s, i) => (
                  <td className="border-b border-rim/30 px-3 py-2" key={i}>
                    {s}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="bg-rim/5">
              <td className="px-3 py-2 text-left font-bold text-foreground">
                <MathText text="$f'(x)$ (product)" />
              </td>
              {combinedSigns.map((s, i) => (
                <td
                  className="px-3 py-2 text-base font-bold text-foreground"
                  key={i}
                >
                  {s}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p className="font-semibold text-foreground">Classification at each root:</p>
        <ul className="ml-4 mt-1 list-disc">
          {sortedRoots.map((root, index) => {
            const before = combinedSigns[index]!;
            const after = combinedSigns[index + 1]!;
            const classification = preset.classifications[root]!;
            return (
              <li key={root}>
                <MathText
                  text={`At $x = ${root}$: $f'$ goes ${before} → ${after}, which is a ${CLASSIFICATION_LABEL[classification]}.`}
                />
              </li>
            );
          })}
        </ul>
        <MathText
          as="div"
          className="mt-3 text-ink-muted text-xs"
          text="Tip: an even-multiplicity factor (e.g. $x^2$, $(x-3)^4$) keeps the same sign on both sides of its root, so the overall sign of $f'$ does not flip there — giving a stationary inflection rather than a turning point."
        />
      </div>
    </div>
  );
}

export function RevisionStationaryPointsSimulator() {
  const [mode, setMode] = React.useState<StationaryMode>("curve");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "curve":
      content = <CurveAndClassificationMode />;
      formula =
        "f'(x) = 0 \\text{ at stationary points; sign chart of } f' \\text{ classifies each}";
      break;
    case "sign-chart":
      content = <SignChartMode />;
      formula =
        "(x-a)^{2k+1}: \\text{sign flips at } a \\text{ (turning point)}; \\quad (x-a)^{2k}: \\text{no flip (inflection)}";
      break;
  }

  return (
    <RevisionFrame
      explain="Stationary points are roots of f'(x). Whether each one is a local max, local min, or stationary inflection depends on how f' changes sign there — which in turn depends on the multiplicity of the corresponding factor in f'."
      formula={formula}
      title="R1.7 Stationary Point Classifier"
      widgetKey="revision-stationary-points-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "curve"} onClick={() => setMode("curve")}>
            Curve &amp; classification
          </ModeTab>
          <ModeTab active={mode === "sign-chart"} onClick={() => setMode("sign-chart")}>
            Sign-chart trainer
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

type IntegrationMode = "family" | "anchor" | "definite";

interface AntiderivativePreset {
  label: string;
  derivativeLatex: string;
  antiderivativeLatex: string;
  evaluate: (x: number) => number;
  // Evaluates the derivative (the integrand).
  derivative: (x: number) => number;
  xRange: [number, number];
  yRange: [number, number];
  // A canonical (x₀, y₀) for the anchor mode.
  anchorX: number;
  anchorY: number;
  // The exact C value that makes the antiderivative pass through (anchorX, anchorY).
  anchorC: number;
}

const ANTIDERIVATIVE_PRESETS: AntiderivativePreset[] = [
  {
    label: "f'(x) = 3x² − 2x + 1",
    derivativeLatex: "f'(x) = 3x^2 - 2x + 1",
    antiderivativeLatex: "f(x) = x^3 - x^2 + x + C",
    evaluate: (x) => x ** 3 - x * x + x,
    derivative: (x) => 3 * x * x - 2 * x + 1,
    xRange: [-2, 3.5],
    yRange: [-10, 25],
    anchorX: 2,
    anchorY: 3,
    anchorC: -3
  },
  {
    label: "f'(x) = 2x",
    derivativeLatex: "f'(x) = 2x",
    antiderivativeLatex: "f(x) = x^2 + C",
    evaluate: (x) => x * x,
    derivative: (x) => 2 * x,
    xRange: [-3, 3],
    yRange: [-5, 10],
    anchorX: 1,
    anchorY: 4,
    anchorC: 3
  },
  {
    label: "f'(x) = cos x",
    derivativeLatex: "f'(x) = \\cos x",
    antiderivativeLatex: "f(x) = \\sin x + C",
    evaluate: (x) => Math.sin(x),
    derivative: (x) => Math.cos(x),
    xRange: [-2 * Math.PI, 2 * Math.PI],
    yRange: [-3, 3],
    anchorX: 0,
    anchorY: 1,
    anchorC: 1
  },
  {
    label: "f'(x) = eˣ",
    derivativeLatex: "f'(x) = e^x",
    antiderivativeLatex: "f(x) = e^x + C",
    evaluate: (x) => Math.exp(x),
    derivative: (x) => Math.exp(x),
    xRange: [-2, 2.5],
    yRange: [-5, 15],
    anchorX: 0,
    anchorY: 2,
    anchorC: 1
  }
];

function FamilyMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = ANTIDERIVATIVE_PRESETS[presetIndex]!;
  const [c, setC] = React.useState(0);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setC(0);
  }

  // Render seven members of the family at evenly spaced C values, with the
  // selected one highlighted.
  const cValues = [-6, -4, -2, 0, 2, 4, 6];
  const width = 720;
  const height = 320;
  const padding = 40;
  const [xMin, xMax] = preset.xRange;
  const [yMin, yMax] = preset.yRange;
  const scaleX = (v: number) =>
    padding + ((v - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (v: number) =>
    height - padding - ((v - yMin) / (yMax - yMin)) * (height - 2 * padding);

  function curveSegmentsFor(offset: number) {
    return buildPlotSegments(
      (v) => preset.evaluate(v) + offset,
      xMin,
      xMax,
      220,
      scaleX,
      scaleY,
      yMin,
      yMax
    );
  }

  const selectedSegments = curveSegmentsFor(c);

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="The light curves are seven members of the antiderivative *family* for the same $f'(x)$ — each is a vertical shift of the others by a different value of $C$. The bold curve is the member you have picked with the slider; the entire family has the same derivative everywhere."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Integrand
        </span>
        {ANTIDERIVATIVE_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={`${preset.derivativeLatex},\\qquad ${preset.antiderivativeLatex}`} />
      <svg
        aria-label="Antiderivative family"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        {cValues.map((offset) =>
          curveSegmentsFor(offset).map((points, segIndex) => (
            <polyline
              className="stroke-primary/25"
              fill="none"
              key={`${offset}-${segIndex}`}
              points={points}
              strokeWidth="1.5"
            />
          ))
        )}
        {selectedSegments.map((points, segIndex) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={`selected-${segIndex}`}
            points={points}
            strokeWidth="3"
          />
        ))}
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <SliderField
        label="Constant C"
        max={6}
        min={-6}
        onChange={setC}
        step={0.5}
        value={c}
      />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <MathText
            text={`Selected antiderivative: $${preset.antiderivativeLatex.replace(/\+ C$/, `+ ${c.toFixed(1)}`)}$.`}
          />
        </p>
        <MathText
          as="div"
          className="mt-1 text-ink-muted"
          text={`Every member of the family has the same derivative — the $C$ only changes the vertical position of the graph. That is why $\\int f'(x)\\,dx$ is a family, not a single function.`}
        />
      </div>
    </div>
  );
}

function AnchorMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = ANTIDERIVATIVE_PRESETS[presetIndex]!;
  const [c, setC] = React.useState(0);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setC(0);
  }

  const targetX = preset.anchorX;
  const targetY = preset.anchorY;
  const currentValueAtTarget = preset.evaluate(targetX) + c;
  const matchesTarget = Math.abs(currentValueAtTarget - targetY) < 0.05;

  const width = 720;
  const height = 320;
  const padding = 40;
  const [xMin, xMax] = preset.xRange;
  const [yMin, yMax] = preset.yRange;
  const scaleX = (v: number) =>
    padding + ((v - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (v: number) =>
    height - padding - ((v - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const segments = buildPlotSegments(
    (v) => preset.evaluate(v) + c,
    xMin,
    xMax,
    240,
    scaleX,
    scaleY,
    yMin,
    yMax
  );

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="The whole family of antiderivatives differs only by vertical shifts. A single known value $f(x_0)=y_0$ picks the unique family member passing through the *target point* — the orange star. Slide $C$ until the curve hits the star; that value of $C$ is the solution of the algebraic equation $F(x_0)+C=y_0$."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Problem
        </span>
        {ANTIDERIVATIVE_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock
        latex={`${preset.derivativeLatex},\\quad f(${targetX}) = ${targetY} \\;\\Longrightarrow\\; C = ?`}
      />
      <svg
        aria-label="Antiderivative anchored to a target point"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        {segments.map((points, index) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={index}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        {/* Target point as a star-like marker */}
        <g>
          <circle
            className="fill-accent stroke-rim"
            cx={scaleX(targetX)}
            cy={scaleY(targetY)}
            r={10}
            strokeWidth="2"
          />
          <text
            className="fill-rim font-mono text-[10px] font-bold"
            textAnchor="middle"
            x={scaleX(targetX)}
            y={scaleY(targetY) - 18}
          >
            target ({targetX}, {targetY})
          </text>
        </g>
        {/* The current curve's value at x = target — connect with a dashed line */}
        <line
          className={matchesTarget ? "stroke-success" : "stroke-review"}
          strokeDasharray="4 4"
          x1={scaleX(targetX)}
          x2={scaleX(targetX)}
          y1={scaleY(targetY)}
          y2={scaleY(currentValueAtTarget)}
        />
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <SliderField
        label="Constant C"
        max={6}
        min={-6}
        onChange={setC}
        step={0.5}
        value={c}
      />
      <div
        className={
          matchesTarget
            ? "rounded-md border-2 border-success bg-success/10 p-3 text-sm leading-7"
            : "rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7"
        }
      >
        <p>
          <MathText
            text={`At $x = ${targetX}$, the current curve gives $f(${targetX}) = ${currentValueAtTarget.toFixed(3)}$ (target: $${targetY}$).`}
          />
        </p>
        {matchesTarget ? (
          <MathText
            as="div"
            className="mt-1 font-semibold text-success"
            text={`✓ The curve passes through the target. $C = ${c.toFixed(1)}$ is the solution.`}
          />
        ) : (
          <MathText
            as="div"
            className="mt-1 text-ink-muted"
            text={`Adjust $C$ to make the curve pass through the target. (Exact answer: $C = ${preset.anchorC}$.)`}
          />
        )}
      </div>
    </div>
  );
}

function DefiniteAreaMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = ANTIDERIVATIVE_PRESETS[presetIndex]!;
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(1);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setA(0);
    setB(1);
  }

  // We plot the *integrand* (the derivative), and shade the area between the
  // curve and the x-axis on [a, b].
  const width = 720;
  const height = 320;
  const padding = 40;
  const [xMin, xMax] = preset.xRange;
  const integrandValues = Array.from({ length: 60 }, (_, i) =>
    preset.derivative(xMin + ((xMax - xMin) * i) / 59)
  );
  const integrandMax = Math.max(...integrandValues, 1);
  const integrandMin = Math.min(...integrandValues, -1);
  const yMin = Math.min(integrandMin - 1, -1);
  const yMax = Math.max(integrandMax + 1, 1);
  const scaleX = (v: number) =>
    padding + ((v - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (v: number) =>
    height - padding - ((v - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const integrandSegments = buildPlotSegments(
    (v) => preset.derivative(v),
    xMin,
    xMax,
    240,
    scaleX,
    scaleY,
    yMin,
    yMax
  );
  // Build a filled polygon for the shaded area on [a, b].
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const samples = 200;
  const polygonPoints: string[] = [];
  polygonPoints.push(`${scaleX(lo)},${scaleY(0)}`);
  for (let i = 0; i <= samples; i += 1) {
    const x = lo + ((hi - lo) * i) / samples;
    polygonPoints.push(`${scaleX(x)},${scaleY(preset.derivative(x))}`);
  }
  polygonPoints.push(`${scaleX(hi)},${scaleY(0)}`);
  // Compute the definite integral value: F(b) - F(a)
  const definiteValue = preset.evaluate(b) - preset.evaluate(a);

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text={"The plot below shows the *integrand* $f'(x)$ — not the antiderivative. The shaded green region is the *signed area* between the curve and the $x$-axis on the interval $[a,b]$. Adjust $a$ and $b$ to watch the area change; the readout below applies the fundamental theorem of calculus $\\int_a^b f'(x)\\,dx = f(b)-f(a)$."}
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Integrand
        </span>
        {ANTIDERIVATIVE_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={`\\int_a^b ${preset.derivativeLatex.split("=")[1] ?? ""}\\,dx`} />
      <svg
        aria-label="Definite integral as shaded area"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        <polygon
          className="fill-success/30"
          points={polygonPoints.join(" ")}
        />
        {integrandSegments.map((points, index) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={index}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        {/* a and b vertical markers */}
        <line
          className="stroke-rim"
          strokeDasharray="3 3"
          x1={scaleX(a)}
          x2={scaleX(a)}
          y1={padding}
          y2={height - padding}
        />
        <line
          className="stroke-rim"
          strokeDasharray="3 3"
          x1={scaleX(b)}
          x2={scaleX(b)}
          y1={padding}
          y2={height - padding}
        />
        <text
          className="fill-rim font-mono text-[10px] font-bold"
          textAnchor="middle"
          x={scaleX(a)}
          y={height - padding + 14}
        >
          a = {a.toFixed(2)}
        </text>
        <text
          className="fill-rim font-mono text-[10px] font-bold"
          textAnchor="middle"
          x={scaleX(b)}
          y={height - padding + 14}
        >
          b = {b.toFixed(2)}
        </text>
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <div className="grid gap-3 sm:grid-cols-2">
        <SliderField
          label="Lower limit a"
          max={preset.xRange[1] - 0.1}
          min={preset.xRange[0]}
          onChange={setA}
          step={0.05}
          value={a}
        />
        <SliderField
          label="Upper limit b"
          max={preset.xRange[1]}
          min={preset.xRange[0] + 0.1}
          onChange={setB}
          step={0.05}
          value={b}
        />
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <MathText
            text={`$\\displaystyle\\int_{${a.toFixed(2)}}^{${b.toFixed(2)}} f'(x)\\,dx = f(${b.toFixed(2)}) - f(${a.toFixed(2)}) = ${preset.evaluate(b).toFixed(3)} - ${preset.evaluate(a).toFixed(3)} = ${definiteValue.toFixed(3)}$.`}
          />
        </p>
        <MathText
          as="div"
          className="mt-1 text-ink-muted"
          text={`The signed area can be negative (curve below the axis) — the simulator's geometric calculation matches the analytic $F(b)-F(a)$ regardless of sign.`}
        />
      </div>
    </div>
  );
}

export function RevisionIntegrationSimulator() {
  const [mode, setMode] = React.useState<IntegrationMode>("family");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "family":
      content = <FamilyMode />;
      formula = "\\int f'(x)\\,dx = f(x) + C \\quad (\\text{family of vertical shifts})";
      break;
    case "anchor":
      content = <AnchorMode />;
      formula =
        "f(x_0) = y_0 \\;\\Rightarrow\\; C = y_0 - F(x_0) \\quad (\\text{anchor pins down } C)";
      break;
    case "definite":
      content = <DefiniteAreaMode />;
      formula =
        "\\int_a^b f'(x)\\,dx = f(b) - f(a) \\quad (\\text{signed area; } C \\text{ cancels})";
      break;
  }

  return (
    <RevisionFrame
      explain="Integration recovers a family of antiderivatives. A single initial condition pins down one specific member of the family; a definite integral collapses the family into a number (the signed area)."
      formula={formula}
      title="R1.8 Antiderivative Constant Simulator"
      widgetKey="revision-integration-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "family"} onClick={() => setMode("family")}>
            Antiderivative family
          </ModeTab>
          <ModeTab active={mode === "anchor"} onClick={() => setMode("anchor")}>
            Anchor with a value
          </ModeTab>
          <ModeTab active={mode === "definite"} onClick={() => setMode("definite")}>
            Definite integral as area
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

export function RevisionSubstitutionSimulator() {
  const [x, setX] = React.useState(1);
  const u = x ** 3 + 1;
  const duFactor = 3 * x * x;
  const completed = Math.abs(x - 1) <= 0.1;

  return (
    <RevisionFrame
      challenge="Set x to 1 and verify that x^2 dx becomes one third of du."
      completed={completed}
      explain="Substitution works only when the differential is converted too. The inside expression becomes u, and its derivative tells you what scale factor is left."
      formula={`u=x^3+1=${round(u)},\\quad du=3x^2\\,dx=${round(duFactor)}\\,dx`}
      title="R1.9 Substitution Simulator"
      widgetKey="revision-substitution-simulator"
    >
      <div className="grid gap-4">
        <SliderField
          label="x value"
          max={3}
          min={0}
          onChange={setX}
          step={0.1}
          value={x}
        />
        <div className="rounded-md border border-border bg-surface p-3">
          <MathText text={"$x^2(x^3+1)^5\\,dx = \\frac13 u^5\\,du$. The factor $1/3$ is not optional; it comes from $du=3x^2\\,dx$."} />
        </div>
      </div>
    </RevisionFrame>
  );
}

type AreaVolumeMode = "riemann" | "between" | "volume";

interface AreaPreset {
  label: string;
  fLatex: string;
  evaluate: (x: number) => number;
  antiderivative: (x: number) => number;
  intervalA: number;
  intervalB: number;
  exactValue: number;
  yRange: [number, number];
}

const AREA_PRESETS: AreaPreset[] = [
  {
    label: "y = 2x² − 1 on [1, 2]",
    fLatex: "f(x) = 2x^2 - 1",
    evaluate: (x) => 2 * x * x - 1,
    antiderivative: (x) => (2 * x ** 3) / 3 - x,
    intervalA: 1,
    intervalB: 2,
    exactValue: 11 / 3,
    yRange: [-1, 9]
  },
  {
    label: "y = sin x on [0, π]",
    fLatex: "f(x) = \\sin x",
    evaluate: (x) => Math.sin(x),
    antiderivative: (x) => -Math.cos(x),
    intervalA: 0,
    intervalB: Math.PI,
    exactValue: 2,
    yRange: [-0.5, 1.5]
  },
  {
    label: "y = x² on [0, 3]",
    fLatex: "f(x) = x^2",
    evaluate: (x) => x * x,
    antiderivative: (x) => x ** 3 / 3,
    intervalA: 0,
    intervalB: 3,
    exactValue: 9,
    yRange: [-1, 10]
  }
];

function RiemannStripsMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = AREA_PRESETS[presetIndex]!;
  const [strips, setStrips] = React.useState(6);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setStrips(6);
  }

  const a = preset.intervalA;
  const b = preset.intervalB;
  const dx = (b - a) / strips;
  // Midpoint Riemann sum so the staircase straddles the curve cleanly.
  const midpoints = Array.from({ length: strips }, (_, i) => a + (i + 0.5) * dx);
  const approximation = midpoints.reduce(
    (sum, mid) => sum + preset.evaluate(mid) * dx,
    0
  );
  const exact = preset.exactValue;
  const error = approximation - exact;

  const width = 720;
  const height = 280;
  const padding = 40;
  // Plot a bit beyond the interval for context.
  const xMin = a - 0.2 * (b - a);
  const xMax = b + 0.2 * (b - a);
  const [yMin, yMax] = preset.yRange;
  const scaleX = (v: number) =>
    padding + ((v - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (v: number) =>
    height - padding - ((v - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const curveSegments = buildPlotSegments(
    (v) => preset.evaluate(v),
    xMin,
    xMax,
    220,
    scaleX,
    scaleY,
    yMin,
    yMax
  );

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="The shaded rectangles together approximate the area under the curve. Each rectangle's height is sampled at the midpoint of its strip. Increase the strip count to watch the approximation converge to the exact integral value — that convergence is the limit definition of the definite integral."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Curve
        </span>
        {AREA_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock
        latex={`\\int_{${a.toFixed(2)}}^{${b.toFixed(2)}} \\!\\!${preset.fLatex.split("=")[1] ?? preset.fLatex}\\,dx`}
      />
      <svg
        aria-label="Riemann strips approximation"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        {/* Riemann rectangles */}
        {midpoints.map((mid, i) => {
          const left = a + i * dx;
          const right = left + dx;
          const fmid = preset.evaluate(mid);
          // Top of the rectangle.
          const top = scaleY(Math.max(fmid, 0));
          const bottom = scaleY(Math.min(fmid, 0));
          return (
            <rect
              className={
                fmid >= 0
                  ? "fill-success/40 stroke-success/70"
                  : "fill-review/40 stroke-review/70"
              }
              height={Math.abs(bottom - top)}
              key={i}
              strokeWidth="1"
              width={scaleX(right) - scaleX(left)}
              x={scaleX(left)}
              y={Math.min(top, bottom)}
            />
          );
        })}
        {/* Curve on top */}
        {curveSegments.map((points, index) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={index}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <SliderField
        label="Strip count"
        max={50}
        min={2}
        onChange={setStrips}
        step={1}
        value={strips}
      />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <span className="font-semibold">Approximation with {strips} strips:</span>{" "}
          {approximation.toFixed(4)}
        </p>
        <p>
          <span className="font-semibold">Exact value:</span> {exact.toFixed(4)}
        </p>
        <p className="text-ink-muted">
          Error: {Math.abs(error).toFixed(4)}{" "}
          ({error >= 0 ? "over-estimate" : "under-estimate"}).
        </p>
      </div>
    </div>
  );
}

interface BetweenPreset {
  label: string;
  upperLatex: string;
  lowerLatex: string;
  upper: (x: number) => number;
  lower: (x: number) => number;
  intervalA: number;
  intervalB: number;
  exactArea: number;
  yRange: [number, number];
}

const BETWEEN_PRESETS: BetweenPreset[] = [
  {
    label: "y = x  vs.  y = x²  on [0, 1]",
    upperLatex: "y = x",
    lowerLatex: "y = x^2",
    upper: (x) => x,
    lower: (x) => x * x,
    intervalA: 0,
    intervalB: 1,
    exactArea: 1 / 6,
    yRange: [-0.2, 1.3]
  },
  {
    label: "y = 4  vs.  y = x²  on [-2, 2]",
    upperLatex: "y = 4",
    lowerLatex: "y = x^2",
    upper: () => 4,
    lower: (x) => x * x,
    intervalA: -2,
    intervalB: 2,
    exactArea: 32 / 3,
    yRange: [-0.5, 5]
  },
  {
    label: "y = sin x  vs.  y = x/π  on [0, π]",
    upperLatex: "y = \\sin x",
    lowerLatex: "y = x/\\pi",
    upper: (x) => Math.sin(x),
    lower: (x) => x / Math.PI,
    intervalA: 0,
    intervalB: Math.PI,
    exactArea: 2 - Math.PI / 2,
    yRange: [-0.2, 1.2]
  }
];

function AreaBetweenMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = BETWEEN_PRESETS[presetIndex]!;
  const a = preset.intervalA;
  const b = preset.intervalB;

  const width = 720;
  const height = 280;
  const padding = 40;
  const xMin = a - 0.2 * (b - a);
  const xMax = b + 0.2 * (b - a);
  const [yMin, yMax] = preset.yRange;
  const scaleX = (v: number) =>
    padding + ((v - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (v: number) =>
    height - padding - ((v - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const upperSegments = buildPlotSegments(preset.upper, xMin, xMax, 220, scaleX, scaleY, yMin, yMax);
  const lowerSegments = buildPlotSegments(preset.lower, xMin, xMax, 220, scaleX, scaleY, yMin, yMax);
  // Build a filled polygon for the region between the curves on [a, b].
  const samples = 200;
  const upperPoints: string[] = [];
  const lowerPoints: string[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const x = a + ((b - a) * i) / samples;
    upperPoints.push(`${scaleX(x)},${scaleY(preset.upper(x))}`);
    lowerPoints.push(`${scaleX(x)},${scaleY(preset.lower(x))}`);
  }
  const polygon = `${upperPoints.join(" ")} ${lowerPoints.reverse().join(" ")}`;

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text={"The shaded region is bounded by the two curves on the interval $[a, b]$. The vertical-strip height at each $x$ is $\\text{upper}(x) - \\text{lower}(x)$, so the area is $\\int_a^b [\\text{upper} - \\text{lower}]\\,dx$. The simulator computes the exact value below."}
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Region
        </span>
        {BETWEEN_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => setPresetIndex(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock
        latex={`${preset.upperLatex},\\quad ${preset.lowerLatex},\\quad x \\in [${a.toFixed(2)}, ${b.toFixed(2)}]`}
      />
      <svg
        aria-label="Area between two curves"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        <polygon className="fill-accent/40" points={polygon} />
        {upperSegments.map((points, i) => (
          <polyline
            className="stroke-success"
            fill="none"
            key={`u-${i}`}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        {lowerSegments.map((points, i) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={`l-${i}`}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <MathText
            text={`Area $= \\int_{${a.toFixed(2)}}^{${b.toFixed(2)}} [\\text{upper}(x) - \\text{lower}(x)]\\,dx \\approx ${preset.exactArea.toFixed(4)}$.`}
          />
        </p>
        <MathText
          as="div"
          className="text-ink-muted mt-1"
          text={`Green curve is the upper boundary, blue curve is the lower. The orange-shaded region between them is what the integral measures.`}
        />
      </div>
    </div>
  );
}

interface VolumePreset {
  label: string;
  fLatex: string;
  f: (x: number) => number;
  intervalA: number;
  intervalB: number;
  exactVolume: number;
  exactLatex: string;
  yRange: [number, number];
}

const VOLUME_PRESETS: VolumePreset[] = [
  {
    label: "y = x on [0, 2] (cone)",
    fLatex: "f(x) = x",
    f: (x) => x,
    intervalA: 0,
    intervalB: 2,
    exactVolume: (8 * Math.PI) / 3,
    exactLatex: "V = \\dfrac{8\\pi}{3}",
    yRange: [-0.5, 2.5]
  },
  {
    label: "y = x² + 1 on [0, 1]",
    fLatex: "f(x) = x^2 + 1",
    f: (x) => x * x + 1,
    intervalA: 0,
    intervalB: 1,
    exactVolume: (28 * Math.PI) / 15,
    exactLatex: "V = \\dfrac{28\\pi}{15}",
    yRange: [-0.5, 2.5]
  },
  {
    label: "y = √x on [0, 4] (paraboloid)",
    fLatex: "f(x) = \\sqrt{x}",
    f: (x) => Math.sqrt(x),
    intervalA: 0,
    intervalB: 4,
    exactVolume: 8 * Math.PI,
    exactLatex: "V = 8\\pi",
    yRange: [-0.5, 2.5]
  }
];

function VolumeOfRevolutionMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const preset = VOLUME_PRESETS[presetIndex]!;
  const [discCount, setDiscCount] = React.useState(8);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setDiscCount(8);
  }

  const a = preset.intervalA;
  const b = preset.intervalB;
  // Riemann-sum approximation of the volume (midpoint rule on πf²)
  const dx = (b - a) / discCount;
  const midpoints = Array.from({ length: discCount }, (_, i) => a + (i + 0.5) * dx);
  const approxVolume = midpoints.reduce(
    (sum, mid) => sum + Math.PI * preset.f(mid) ** 2 * dx,
    0
  );

  const width = 720;
  const height = 280;
  const padding = 40;
  const xMin = a - 0.15 * (b - a);
  const xMax = b + 0.15 * (b - a);
  const [yMin, yMax] = preset.yRange;
  const scaleX = (v: number) =>
    padding + ((v - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const scaleY = (v: number) =>
    height - padding - ((v - yMin) / (yMax - yMin)) * (height - 2 * padding);
  // Draw the curve f and its mirror image -f, plus the disc stack between them.
  const upperSegs = buildPlotSegments(preset.f, xMin, xMax, 220, scaleX, scaleY, yMin, yMax);
  const lowerSegs = buildPlotSegments(
    (v) => -preset.f(v),
    xMin,
    xMax,
    220,
    scaleX,
    scaleY,
    yMin,
    yMax
  );

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text={"Rotating the region under $y = f(x)$ about the $x$-axis sweeps out a solid. The simulator approximates that solid as a stack of thin discs (a 2D side view is shown — each rectangle represents a disc's diameter cross-section, height $2|f(x)|$). The total volume is $V = \\pi\\int_a^b f(x)^2\\,dx$."}
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Solid
        </span>
        {VOLUME_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={`V = \\pi \\int_{${a}}^{${b}} ${preset.fLatex.split("=")[1] ?? "f(x)"}^2\\,dx, \\quad ${preset.exactLatex}`} />
      <svg
        aria-label="Volume of revolution disc stack"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        {/* Disc cross-sections — rectangles spanning from -f(mid) to +f(mid) at each strip */}
        {midpoints.map((mid, i) => {
          const left = a + i * dx;
          const right = left + dx;
          const r = preset.f(mid);
          return (
            <ellipse
              className="fill-accent/30 stroke-accent"
              cx={scaleX((left + right) / 2)}
              cy={scaleY(0)}
              key={i}
              rx={(scaleX(right) - scaleX(left)) / 2}
              ry={Math.abs(scaleY(r) - scaleY(0))}
              strokeWidth="1"
            />
          );
        })}
        {/* Upper and lower envelope curves */}
        {upperSegs.map((points, i) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={`u-${i}`}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        {lowerSegs.map((points, i) => (
          <polyline
            className="stroke-primary/50"
            fill="none"
            key={`l-${i}`}
            points={points}
            strokeWidth="2"
          />
        ))}
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <SliderField
        label="Disc count"
        max={40}
        min={3}
        onChange={setDiscCount}
        step={1}
        value={discCount}
      />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <span className="font-semibold">Disc approximation ({discCount} discs):</span>{" "}
          {approxVolume.toFixed(4)}
        </p>
        <p>
          <span className="font-semibold">Exact volume:</span>{" "}
          {preset.exactVolume.toFixed(4)} (
          <MathText text={`$${preset.exactLatex}$`} />)
        </p>
      </div>
    </div>
  );
}

export function RevisionAreaVolumeSimulator() {
  const [mode, setMode] = React.useState<AreaVolumeMode>("riemann");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "riemann":
      content = <RiemannStripsMode />;
      formula = "A = \\int_a^b f(x)\\,dx \\;\\approx\\; \\sum_{i} f(x_i^*)\\,\\Delta x";
      break;
    case "between":
      content = <AreaBetweenMode />;
      formula = "A = \\int_a^b [\\text{upper}(x) - \\text{lower}(x)]\\,dx";
      break;
    case "volume":
      content = <VolumeOfRevolutionMode />;
      formula = "V = \\pi \\int_a^b f(x)^2\\,dx \\quad (\\text{disc method about } x\\text{-axis})";
      break;
  }

  return (
    <RevisionFrame
      explain="Area and volume questions all reduce to integrate the cross-section. Decide what one thin slice looks like, write its area as a function of position, then integrate that area along the relevant axis."
      formula={formula}
      title="R1.9 Area and Volume Simulator"
      widgetKey="revision-area-volume-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "riemann"} onClick={() => setMode("riemann")}>
            Riemann strips
          </ModeTab>
          <ModeTab active={mode === "between"} onClick={() => setMode("between")}>
            Area between curves
          </ModeTab>
          <ModeTab active={mode === "volume"} onClick={() => setMode("volume")}>
            Volume of revolution
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

type LogarithmsMode = "laws" | "inverse";

function LogLawsMode() {
  const [twoPower, setTwoPower] = React.useState(3);
  const [threePower, setThreePower] = React.useState(2);
  const M = 2 ** twoPower;
  const N = 3 ** threePower;
  const lnM = Math.log(M);
  const lnN = Math.log(N);
  const lnMN = Math.log(M * N);
  const lnMoverN = Math.log(M / N);
  const exponentP = twoPower;
  const lnMp = Math.log(M ** exponentP);

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text={"Pick exponents for the bases $2$ and $3$. The simulator computes $M = 2^{(\\text{power on 2})}$ and $N = 3^{(\\text{power on 3})}$, then evaluates both sides of each log law numerically — they always agree."}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <SliderField
          label="Power on 2"
          max={5}
          min={0}
          onChange={setTwoPower}
          step={1}
          value={twoPower}
        />
        <SliderField
          label="Power on 3"
          max={5}
          min={0}
          onChange={setThreePower}
          step={1}
          value={threePower}
        />
      </div>
      <MathBlock
        latex={`M = 2^{${twoPower}} = ${M},\\quad N = 3^{${threePower}} = ${N}`}
      />
      <div className="overflow-x-auto rounded-md border-2 border-rim bg-white shadow-hard-sm">
        <table className="w-full text-center font-mono text-xs">
          <thead>
            <tr className="bg-surface-soft">
              <th className="border-b-2 border-rim px-3 py-2 text-left font-bold">
                Law
              </th>
              <th className="border-b-2 border-rim px-3 py-2 font-bold">Left side</th>
              <th className="border-b-2 border-rim px-3 py-2 font-bold">Right side</th>
              <th className="border-b-2 border-rim px-3 py-2 font-bold">Equal?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-b border-rim/30 px-3 py-2 text-left">
                <MathText text={`Product: $\\ln(MN) = \\ln M + \\ln N$`} />
              </td>
              <td className="border-b border-rim/30 px-3 py-2">
                ln({M * N}) = {lnMN.toFixed(4)}
              </td>
              <td className="border-b border-rim/30 px-3 py-2">
                {lnM.toFixed(4)} + {lnN.toFixed(4)} = {(lnM + lnN).toFixed(4)}
              </td>
              <td className="border-b border-rim/30 px-3 py-2 text-success font-bold">
                ✓
              </td>
            </tr>
            <tr>
              <td className="border-b border-rim/30 px-3 py-2 text-left">
                <MathText text={`Quotient: $\\ln(M/N) = \\ln M - \\ln N$`} />
              </td>
              <td className="border-b border-rim/30 px-3 py-2">
                ln({(M / N).toFixed(4)}) = {lnMoverN.toFixed(4)}
              </td>
              <td className="border-b border-rim/30 px-3 py-2">
                {lnM.toFixed(4)} − {lnN.toFixed(4)} = {(lnM - lnN).toFixed(4)}
              </td>
              <td className="border-b border-rim/30 px-3 py-2 text-success font-bold">
                ✓
              </td>
            </tr>
            <tr>
              <td className="px-3 py-2 text-left">
                <MathText text={`Power: $\\ln(M^p) = p\\,\\ln M$ (using $p = ${exponentP}$)`} />
              </td>
              <td className="px-3 py-2">
                ln({M ** exponentP}) = {lnMp.toFixed(4)}
              </td>
              <td className="px-3 py-2">
                {exponentP} × {lnM.toFixed(4)} = {(exponentP * lnM).toFixed(4)}
              </td>
              <td className="px-3 py-2 text-success font-bold">✓</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <span className="font-semibold">Combining everything:</span>{" "}
          <MathText
            text={`$${twoPower}\\ln 2 + ${threePower}\\ln 3 = \\ln(2^{${twoPower}}) + \\ln(3^{${threePower}}) = \\ln(2^{${twoPower}} \\cdot 3^{${threePower}}) = \\ln(${M * N})$.`}
          />
        </p>
        <MathText
          as="div"
          className="mt-1 text-ink-muted"
          text={`So solving $\\ln x = ${twoPower}\\ln 2 + ${threePower}\\ln 3$ by one-to-one gives $x = ${M * N}$, valid because $x > 0$ ✓.`}
        />
      </div>
    </div>
  );
}

function InverseGraphsMode() {
  const [base, setBase] = React.useState(2);
  const safeBase = Math.max(1.1, base);

  const width = 720;
  const height = 320;
  const padding = 40;
  const range = 4;
  const scaleX = (v: number) =>
    padding + ((v + range) / (2 * range)) * (width - 2 * padding);
  const scaleY = (v: number) =>
    height - padding - ((v + range) / (2 * range)) * (height - 2 * padding);

  // y = b^x is defined for all x; y = log_b(x) is defined for x > 0.
  const expSegments = buildPlotSegments(
    (x) => Math.pow(safeBase, x),
    -range,
    range,
    200,
    scaleX,
    scaleY,
    -range,
    range
  );
  const logSegments = buildPlotSegments(
    (x) => (x > 0 ? Math.log(x) / Math.log(safeBase) : null),
    -range,
    range,
    200,
    scaleX,
    scaleY,
    -range,
    range
  );

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text={"The green curve is $y = b^x$ (an exponential) and the blue curve is $y = \\log_b x$ (the logarithm with the same base). They are *inverses*: their graphs are mirror images across the line $y = x$ (the dashed orange diagonal). Slide the base $b$ to see how the steepness of the exponential controls the shape of its log."}
      />
      <SliderField
        label="Base b"
        max={5}
        min={1.1}
        onChange={setBase}
        step={0.1}
        value={base}
      />
      <MathBlock
        latex={`y = ${safeBase.toFixed(1)}^x \\quad \\text{and} \\quad y = \\log_{${safeBase.toFixed(1)}} x \\quad (\\text{reflections across } y = x)`}
      />
      <svg
        aria-label="Exponential and logarithm inverse graphs"
        className="w-full"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <line className="stroke-rim/40" x1={padding} x2={width - padding} y1={scaleY(0)} y2={scaleY(0)} />
        <line className="stroke-rim/40" x1={scaleX(0)} x2={scaleX(0)} y1={padding} y2={height - padding} />
        {/* y = x diagonal */}
        <line
          className="stroke-accent"
          strokeDasharray="6 4"
          strokeWidth="2"
          x1={scaleX(-range)}
          x2={scaleX(range)}
          y1={scaleY(-range)}
          y2={scaleY(range)}
        />
        {/* Exponential */}
        {expSegments.map((points, i) => (
          <polyline
            className="stroke-success"
            fill="none"
            key={`exp-${i}`}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        {/* Logarithm */}
        {logSegments.map((points, i) => (
          <polyline
            className="stroke-primary"
            fill="none"
            key={`log-${i}`}
            points={points}
            strokeWidth="2.5"
          />
        ))}
        {/* Tick labels */}
        {[-3, -2, -1, 1, 2, 3].map((v) => (
          <g key={v}>
            <text
              className="fill-ink-muted font-mono text-[9px]"
              textAnchor="middle"
              x={scaleX(v)}
              y={scaleY(0) + 14}
            >
              {v}
            </text>
            <text
              className="fill-ink-muted font-mono text-[9px]"
              textAnchor="end"
              x={scaleX(0) - 6}
              y={scaleY(v) + 3}
            >
              {v}
            </text>
          </g>
        ))}
        <rect
          className="fill-none stroke-rim/40"
          height={height - 2 * padding}
          width={width - 2 * padding}
          x={padding}
          y={padding}
        />
      </svg>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <MathText
            text={`At $x = 1$: the exponential reads $${safeBase.toFixed(1)}^1 = ${safeBase.toFixed(1)}$. At $x = ${safeBase.toFixed(1)}$: the logarithm reads $\\log_{${safeBase.toFixed(1)}}(${safeBase.toFixed(1)}) = 1$. The two points $(1, ${safeBase.toFixed(1)})$ and $(${safeBase.toFixed(1)}, 1)$ are reflections across $y = x$ — confirming the inverse relationship.`}
          />
        </p>
        <MathText
          as="div"
          className="mt-1 text-ink-muted"
          text={`Notice that the exponential is defined for every $x$ but its outputs are always positive — that's why the logarithm (the inverse) only accepts positive inputs. Domain of $\\log_b$ is $(0, \\infty)$.`}
        />
      </div>
    </div>
  );
}

export function RevisionLogarithmsSimulator() {
  const [mode, setMode] = React.useState<LogarithmsMode>("laws");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "laws":
      content = <LogLawsMode />;
      formula =
        "\\log_b(MN) = \\log_b M + \\log_b N,\\quad \\log_b(M/N) = \\log_b M - \\log_b N,\\quad \\log_b(M^p) = p\\,\\log_b M";
      break;
    case "inverse":
      content = <InverseGraphsMode />;
      formula = "\\log_b N = p \\iff b^p = N";
      break;
  }

  return (
    <RevisionFrame
      explain="Logarithms are the inverse question of exponentials: log_b N asks what exponent on b gives N. The log laws are the exponent laws in disguise — product becomes sum, quotient becomes difference, power becomes coefficient."
      formula={formula}
      title="R1.10 Logarithm Inverse Simulator"
      widgetKey="revision-logarithms-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "laws"} onClick={() => setMode("laws")}>
            Log laws explorer
          </ModeTab>
          <ModeTab active={mode === "inverse"} onClick={() => setMode("inverse")}>
            Inverse graphs
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

type RemainderMode = "shortcut" | "long-division";

interface RemainderPolynomialPreset {
  label: string;
  // Coefficients in descending order (highest power first).
  coeffs: number[];
  // LaTeX string of the polynomial p(x).
  latex: string;
}

const REMAINDER_POLYNOMIAL_PRESETS: RemainderPolynomialPreset[] = [
  {
    label: "p(x) = x³ − 5x² + 10x − 6",
    coeffs: [1, -5, 10, -6],
    latex: "p(x) = x^3 - 5x^2 + 10x - 6"
  },
  {
    label: "p(x) = x³ − 7x + 6",
    coeffs: [1, 0, -7, 6],
    latex: "p(x) = x^3 - 7x + 6"
  },
  {
    label: "p(x) = 2x³ + 3x² − 8x + 3",
    coeffs: [2, 3, -8, 3],
    latex: "p(x) = 2x^3 + 3x^2 - 8x + 3"
  }
];

// Evaluate a polynomial (coeffs descending) at x using Horner's method.
function evaluatePolynomial(coeffs: number[], x: number): number {
  return coeffs.reduce((acc, c) => acc * x + c, 0);
}

function ShortcutMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const [a, setA] = React.useState(2);
  const preset = REMAINDER_POLYNOMIAL_PRESETS[presetIndex]!;
  const p = evaluatePolynomial(preset.coeffs, a);
  const degree = preset.coeffs.length - 1;
  const isFactor = Math.abs(p) < 1e-9;

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setA(2);
  }

  // Build the symbolic substitution string for the readout.
  // p(a) = c_n·a^n + c_{n-1}·a^{n-1} + ... + c_0
  const substitutionTerms = preset.coeffs.map((c, i) => {
    const power = degree - i;
    const sign = c < 0 ? "-" : i === 0 ? "" : "+";
    const absC = Math.abs(c);
    const coeffStr = absC === 1 && power > 0 ? "" : absC.toString();
    const xStr = power === 0 ? "" : power === 1 ? `(${a})` : `(${a})^{${power}}`;
    return `${sign}${coeffStr}${xStr}`;
  });
  const substitutionLatex = substitutionTerms.join("");

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="Pick a polynomial and slide $a$ to set the divisor $x - a$. The simulator computes $p(a)$ on the fly — this is the remainder when $p(x)$ is divided by $x - a$, with *no long division required*. When $p(a) = 0$, the divisor $(x - a)$ is also a factor; otherwise the remainder is the nonzero value displayed."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Polynomial
        </span>
        {REMAINDER_POLYNOMIAL_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock latex={preset.latex} />
      <SliderField
        label="a in divisor x-a"
        max={5}
        min={-3}
        onChange={setA}
        step={1}
        value={a}
      />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => setA(1)} type="button" variant="outline">
          Test factor x - 1
        </Button>
        <Button onClick={() => setA(2)} type="button" variant="outline">
          Test factor x - 2
        </Button>
        <Button onClick={() => setA(3)} type="button" variant="outline">
          Test factor x - 3
        </Button>
        <Button onClick={() => setA(-3)} type="button" variant="outline">
          Test factor x + 3
        </Button>
      </div>
      <div
        className={
          isFactor
            ? "rounded-md border-2 border-success bg-success/10 p-3 text-sm leading-7"
            : "rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7"
        }
      >
        <p>
          <MathText
            text={`Substituting $x = ${a}$: $p(${a}) = ${substitutionLatex} = ${p}$.`}
          />
        </p>
        <p className={isFactor ? "mt-1 font-semibold text-success" : "mt-1 font-semibold"}>
          {isFactor
            ? `Because p(${a}) = 0, x ${a >= 0 ? "- " + a : "+ " + Math.abs(a)} is a factor of p(x).`
            : `Because p(${a}) = ${p} ≠ 0, x ${a >= 0 ? "- " + a : "+ " + Math.abs(a)} is not a factor — the remainder on division is ${p}.`}
        </p>
      </div>
    </div>
  );
}

// Long-division step: at each row, we divide the current leading coefficient
// by the divisor's leading coefficient (always 1 for x - a), multiply, then
// subtract. Returns each row plus the final remainder.
interface LongDivisionStep {
  // Current dividend coefficients (descending), top of the long-division stack.
  current: number[];
  // What we multiply (x - a) by to clear the leading term.
  leadingQuotient: number;
  // The result of multiplying (x - a) by leadingQuotient, ready to subtract.
  subtractRow: number[];
  // The new lower-degree dividend after subtraction.
  after: number[];
}

function runLongDivisionByLinear(
  coeffs: number[],
  a: number
): { steps: LongDivisionStep[]; quotient: number[]; remainder: number } {
  // For divisor x - a, dividing the leading term c·x^n gives c·x^{n-1},
  // multiplied by (x - a) yields c·x^n - c·a·x^{n-1}. Subtract from the current
  // dividend to eliminate the leading term and update the next coefficient.
  const working = [...coeffs];
  const steps: LongDivisionStep[] = [];
  const quotient: number[] = [];
  while (working.length > 1) {
    const leading = working[0]!;
    const beforeSnapshot = [...working];
    quotient.push(leading);
    const subtractRow = [leading, -leading * a];
    // Subtract the row from the first two coefficients of working.
    working[0] = working[0]! - subtractRow[0]!;
    working[1] = working[1]! - subtractRow[1]!;
    // Drop the leading zero (which is now exactly 0 by construction).
    working.shift();
    steps.push({
      current: beforeSnapshot,
      leadingQuotient: leading,
      subtractRow,
      after: [...working]
    });
  }
  return { steps, quotient, remainder: working[0]! };
}

function termLatex(coefficient: number, power: number, isFirst: boolean): string {
  if (coefficient === 0) return "";
  const sign = coefficient < 0 ? "-" : isFirst ? "" : "+";
  const absC = Math.abs(coefficient);
  if (power === 0) return `${sign}${absC}`;
  const coeffStr = absC === 1 ? "" : absC.toString();
  const xStr = power === 1 ? "x" : `x^{${power}}`;
  return `${sign}${coeffStr}${xStr}`;
}

function polynomialLatex(coeffs: number[]): string {
  const degree = coeffs.length - 1;
  const parts: string[] = [];
  let isFirst = true;
  for (let i = 0; i < coeffs.length; i += 1) {
    const power = degree - i;
    const piece = termLatex(coeffs[i]!, power, isFirst);
    if (piece !== "") {
      parts.push(piece);
      isFirst = false;
    }
  }
  return parts.length === 0 ? "0" : parts.join("");
}

function LongDivisionMode() {
  const [presetIndex, setPresetIndex] = React.useState(0);
  const [a, setA] = React.useState(2);
  const preset = REMAINDER_POLYNOMIAL_PRESETS[presetIndex]!;
  const { steps, quotient, remainder } = runLongDivisionByLinear(preset.coeffs, a);
  const directValue = evaluatePolynomial(preset.coeffs, a);

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setA(2);
  }

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="Walk through long division of $p(x)$ by $x - a$ step by step. Each row shows the current dividend, the leading-term match, and the subtraction that produces the next lower-degree dividend. The final value at the bottom is the remainder — and by the remainder theorem it equals $p(a)$ (shown for comparison)."
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Polynomial
        </span>
        {REMAINDER_POLYNOMIAL_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock
        latex={`${preset.latex},\\quad \\text{divide by } x ${a >= 0 ? "- " + a : "+ " + Math.abs(a)}`}
      />
      <SliderField
        label="a in long-division divisor"
        max={5}
        min={-3}
        onChange={setA}
        step={1}
        value={a}
      />
      <div className="rounded-md border-2 border-rim bg-white p-3 text-sm leading-7 shadow-hard-sm">
        <p className="font-semibold text-foreground">
          Long-division tableau ({steps.length} step{steps.length === 1 ? "" : "s"}):
        </p>
        <ol className="ml-4 mt-2 list-decimal space-y-3">
          {steps.map((step, index) => (
            <li key={index}>
              <MathText
                text={`Current dividend: $${polynomialLatex(step.current)}$.`}
              />{" "}
              <MathText
                text={`Leading-term match: $${step.leadingQuotient}\\,x^{${step.current.length - 1}} / x = ${step.leadingQuotient}\\,x^{${step.current.length - 2}}$, so multiply $(x ${a >= 0 ? "- " + a : "+ " + Math.abs(a)})$ by $${step.leadingQuotient}\\,x^{${step.current.length - 2}}$ to subtract.`}
              />
              <br />
              <MathText
                text={`After subtraction: $${polynomialLatex(step.after)}$.`}
              />
            </li>
          ))}
        </ol>
        <p className="mt-3 font-semibold text-foreground">
          <MathText
            text={`Quotient: $q(x) = ${polynomialLatex(quotient)}$, remainder: $r = ${remainder}$.`}
          />
        </p>
        <p className="mt-1 text-ink-muted">
          <MathText
            text={`Cross-check via the remainder theorem: $p(${a}) = ${directValue}$ — matches the remainder above.`}
          />
        </p>
      </div>
    </div>
  );
}

export function RevisionRemainderTheoremSimulator() {
  const [mode, setMode] = React.useState<RemainderMode>("shortcut");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "shortcut":
      content = <ShortcutMode />;
      formula =
        "p(x) = (x - a)\\,q(x) + r \\;\\Longrightarrow\\; r = p(a)\\quad (\\text{remainder theorem})";
      break;
    case "long-division":
      content = <LongDivisionMode />;
      formula = "p(x) \\div (x - a) = q(x) + \\frac{r}{x - a},\\quad r = p(a)";
      break;
  }

  return (
    <RevisionFrame
      explain="The remainder theorem says that dividing a polynomial p(x) by x − a leaves a remainder equal to p(a). The factor theorem is the special case p(a) = 0, where (x − a) is a true factor. Long division is the general procedure; the remainder theorem is the shortcut for divisors of the form x − a."
      formula={formula}
      title="R1.11 Remainder Theorem Simulator"
      widgetKey="revision-remainder-theorem-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "shortcut"} onClick={() => setMode("shortcut")}>
            Remainder theorem shortcut
          </ModeTab>
          <ModeTab
            active={mode === "long-division"}
            onClick={() => setMode("long-division")}
          >
            Polynomial long division
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

type BinomialMode = "pascal" | "term-finder";

function PascalAndExpansionMode() {
  const [n, setN] = React.useState(5);
  const safeN = Math.max(0, Math.min(10, n));

  // Compute Pascal's triangle rows 0 through safeN.
  const rows: number[][] = [];
  for (let row = 0; row <= safeN; row += 1) {
    rows.push(Array.from({ length: row + 1 }, (_, k) => binomial(row, k)));
  }
  // The expansion of (x+y)^n term by term as a LaTeX string.
  const selectedRow = rows[safeN]!;
  const expansionTerms = selectedRow.map((coeff, k) => {
    const aPower = safeN - k;
    const bPower = k;
    const sign = k === 0 ? "" : " + ";
    const coeffStr = coeff === 1 && (aPower > 0 || bPower > 0) ? "" : coeff.toString();
    const aStr = aPower === 0 ? "" : aPower === 1 ? "x" : `x^{${aPower}}`;
    const bStr = bPower === 0 ? "" : bPower === 1 ? "y" : `y^{${bPower}}`;
    return `${sign}${coeffStr}${aStr}${bStr}`;
  });
  const expansionLatex = `(x + y)^{${safeN}} = ${expansionTerms.join("")}`;

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text="Pick a power $n$ to highlight a row of Pascal's triangle. Each entry is the sum of the two directly above it. The chosen row is the list of coefficients for the binomial expansion of $(x + y)^n$, which is rendered below the triangle with the powers of $x$ and $y$ filled in."
      />
      <SliderField
        label="Power n"
        max={10}
        min={0}
        onChange={setN}
        step={1}
        value={n}
      />
      <div className="rounded-md border-2 border-rim bg-white p-4 shadow-hard-sm">
        <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted mb-3">
          Pascal&apos;s triangle (highlighted row = chosen n)
        </p>
        <div className="flex flex-col gap-1">
          {rows.map((row, rowIndex) => (
            <div
              className={
                rowIndex === safeN
                  ? "flex justify-center gap-2 font-mono text-sm font-bold text-primary"
                  : "flex justify-center gap-2 font-mono text-xs text-ink-muted"
              }
              key={rowIndex}
            >
              {row.map((value, k) => (
                <span
                  className={
                    rowIndex === safeN
                      ? "inline-flex min-w-[32px] items-center justify-center rounded-md border-2 border-rim bg-success/20 px-2 py-1"
                      : "inline-flex min-w-[28px] items-center justify-center"
                  }
                  key={k}
                >
                  {value}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p className="font-semibold text-foreground">
          Coefficients (row {safeN}): {selectedRow.join(", ")}.
        </p>
        <MathBlock latex={expansionLatex} />
        <MathText
          as="div"
          className="mt-2 text-ink-muted"
          text={`Notice the structure: the expansion has ${safeN + 1} terms, the powers of $x$ fall from ${safeN} to $0$, and the powers of $y$ rise from $0$ to ${safeN}$. Every term's exponent sum equals $n = ${safeN}$.`}
        />
      </div>
    </div>
  );
}

interface BinomialPreset {
  label: string;
  // LaTeX string of the original binomial expression.
  binomialLatex: string;
  // n value.
  n: number;
  // a as a *factor* and possibly an x-power. Stored as: coefficient times x to the power of axPower.
  aCoefficient: number;
  aXPower: number;
  // b is a constant (no x).
  bConstant: number;
  // LaTeX strings for a and b individually for display.
  aLatex: string;
  bLatex: string;
}

const BINOMIAL_TERM_PRESETS: BinomialPreset[] = [
  {
    label: "(x + y)^5 (Pascal row 1, 5, 10, 10, 5, 1)",
    binomialLatex: "(x + y)^5",
    n: 5,
    aCoefficient: 1,
    aXPower: 1,
    bConstant: 1, // b = y (treat as if y plays the constant role for the readout)
    aLatex: "x",
    bLatex: "y"
  },
  {
    label: "(1 + x)^6",
    binomialLatex: "(1 + x)^6",
    n: 6,
    aCoefficient: 1,
    aXPower: 0,
    bConstant: 1,
    aLatex: "1",
    bLatex: "x"
  },
  {
    label: "(2x^3 - 3)^7",
    binomialLatex: "(2x^3 - 3)^7",
    n: 7,
    aCoefficient: 2,
    aXPower: 3,
    bConstant: -3,
    aLatex: "2x^3",
    bLatex: "-3"
  }
];

function TermFinderMode() {
  const [presetIndex, setPresetIndex] = React.useState(2); // default: the (2x^3-3)^7 preset
  const preset = BINOMIAL_TERM_PRESETS[presetIndex]!;
  const [k, setK] = React.useState(3);
  const safeK = Math.max(0, Math.min(preset.n, k));

  function switchPreset(nextIndex: number) {
    setPresetIndex(nextIndex);
    setK(0);
  }

  // For preset (x+y)^5: a=x (coeff 1, power 1), b=y. The "x-power" interpretation isn't useful, so we
  // present coefficients/powers symbolically.
  const isSimple =
    preset.aLatex === "x" && preset.bLatex === "y";
  const binom = binomial(preset.n, safeK);
  const aPow = preset.n - safeK;
  const bPow = safeK;
  // Numeric coefficient (when b is a constant and a has form c·x^p).
  const aNumeric = Math.pow(preset.aCoefficient, aPow);
  const bNumeric = Math.pow(preset.bConstant, bPow);
  const numericCoefficient = binom * aNumeric * bNumeric;
  const totalXPower = isSimple ? null : preset.aXPower * aPow;

  return (
    <div className="grid gap-4">
      <MathText
        as="div"
        className="text-xs leading-5 text-ink-muted"
        text={"Pick a binomial and slide $k$ to inspect the $k$-th term of its expansion. The simulator shows the general formula $\\binom{n}{k} a^{n-k} b^{k}$ with the chosen $a$ and $b$ substituted in, along with the simplified coefficient and resulting power of $x$. Use this to find which $k$ produces a specific target power of $x$."}
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
          Binomial
        </span>
        {BINOMIAL_TERM_PRESETS.map((option, index) => (
          <Button
            aria-pressed={presetIndex === index}
            className={
              presetIndex === index
                ? "border-2 border-rim bg-primary text-white"
                : "border-2 border-rim bg-surface"
            }
            key={option.label}
            onClick={() => switchPreset(index)}
            type="button"
            variant={presetIndex === index ? "default" : "outline"}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <MathBlock
        latex={`${preset.binomialLatex}, \\quad \\text{general term} = \\binom{${preset.n}}{k}\\,a^{${preset.n}-k}\\,b^{k} \\;\\text{with}\\; a = ${preset.aLatex},\\ b = ${preset.bLatex}`}
      />
      <SliderField
        label="k (term index, 0 to n)"
        max={preset.n}
        min={0}
        onChange={setK}
        step={1}
        value={safeK}
      />
      <div className="rounded-md border-2 border-rim bg-surface-soft p-3 text-sm leading-7">
        <p>
          <MathText
            text={`Term at $k = ${safeK}$: $\\binom{${preset.n}}{${safeK}}\\,(${preset.aLatex})^{${aPow}}\\,(${preset.bLatex})^{${bPow}}$.`}
          />
        </p>
        <p>
          <MathText
            text={`$= ${binom} \\cdot (${preset.aLatex})^{${aPow}} \\cdot (${preset.bLatex})^{${bPow}}$`}
          />
        </p>
        {isSimple ? (
          <p className="mt-1 font-semibold">
            <MathText
              text={`Simplified: $${binom === 1 ? "" : binom}\\,${aPow === 0 ? "" : aPow === 1 ? "x" : `x^{${aPow}}`}${bPow === 0 ? "" : bPow === 1 ? "y" : `y^{${bPow}}`}$ (a single term of $(x+y)^{${preset.n}}$).`}
            />
          </p>
        ) : (
          <>
            <p>
              <MathText
                text={`$= ${binom} \\cdot ${aNumeric} \\cdot ${bNumeric} \\cdot x^{${totalXPower ?? 0}} = ${numericCoefficient}\\,x^{${totalXPower ?? 0}}$.`}
              />
            </p>
            <p className="mt-1 text-ink-muted">
              <MathText
                text={`Coefficient: $${numericCoefficient}$. Power of $x$: $${totalXPower ?? 0}$.`}
              />
            </p>
          </>
        )}
      </div>
      {!isSimple && totalXPower != null ? (
        <div className="rounded-md border-2 border-rim bg-white p-3 text-xs leading-5 text-ink-muted">
          <MathText
            text={`To find the coefficient of a specific $x^{m}$: set ${preset.aXPower}(${preset.n} - k) = m$ and solve for $k$. For this binomial, the available powers of $x$ across $k = 0, 1, \\ldots, ${preset.n}$ are: ${Array.from({ length: preset.n + 1 }, (_, kk) => preset.aXPower * (preset.n - kk)).join(", ")}.`}
          />
        </div>
      ) : null}
    </div>
  );
}

export function RevisionBinomialTheoremSimulator() {
  const [mode, setMode] = React.useState<BinomialMode>("pascal");

  let content: React.ReactNode;
  let formula: string;
  switch (mode) {
    case "pascal":
      content = <PascalAndExpansionMode />;
      formula =
        "(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k}\\,a^{n-k}\\,b^{k}";
      break;
    case "term-finder":
      content = <TermFinderMode />;
      formula =
        "\\text{k-th term} = \\binom{n}{k}\\,a^{n-k}\\,b^{k},\\quad \\text{exponent of } x \\text{ depends on } a";
      break;
  }

  return (
    <RevisionFrame
      explain="The binomial theorem says (a+b)^n expands as a sum of n+1 terms with coefficients from Pascal's triangle. The general term is C(n,k) · a^(n-k) · b^k — pick which term you want by choosing k."
      formula={formula}
      title="R1.12 Binomial Theorem Simulator"
      widgetKey="revision-binomial-theorem-simulator"
    >
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-ink-muted">
            Mode
          </span>
          <ModeTab active={mode === "pascal"} onClick={() => setMode("pascal")}>
            Pascal&apos;s triangle
          </ModeTab>
          <ModeTab active={mode === "term-finder"} onClick={() => setMode("term-finder")}>
            Specific term finder
          </ModeTab>
        </div>
        {content}
      </div>
    </RevisionFrame>
  );
}

function binomial(n: number, k: number) {
  if (k < 0 || k > n) {
    return 0;
  }

  let result = 1;
  for (let index = 1; index <= k; index += 1) {
    result = (result * (n - index + 1)) / index;
  }
  return Math.round(result);
}
