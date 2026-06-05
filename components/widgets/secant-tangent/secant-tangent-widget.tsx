"use client";

import { CheckCircle2 } from "lucide-react";
import * as React from "react";
import { Math as InlineMath } from "@/components/math";
import { Button } from "@/components/ui/button";
import { roundTo, secantSlopeForSquare } from "@/lib/widgets/calculations";
import { cn } from "@/lib/utils";
import { useWidgetXp } from "../shared";

const X_FIXED = 1;
const H_MIN = 0.05;
const H_MAX = 1.75;
const VIEWBOX_WIDTH = 640;
const VIEWBOX_HEIGHT = 360;
const PLOT = {
  left: 52,
  right: 28,
  top: 22,
  bottom: 50,
  xMin: -1.1,
  xMax: 3.15,
  yMin: -0.3,
  yMax: 8.7
};
const PLOT_WIDTH = VIEWBOX_WIDTH - PLOT.left - PLOT.right;
const PLOT_HEIGHT = VIEWBOX_HEIGHT - PLOT.top - PLOT.bottom;
const X_TICKS = [-1, 0, 1, 2, 3];
const Y_TICKS = [0, 2, 4, 6, 8];

interface GraphPoint {
  x: number;
  y: number;
}

export function SecantTangentWidget() {
  const [h, setH] = React.useState(1.25);
  const slope = secantSlopeForSquare(X_FIXED, h);
  const tangentSlope = 2 * X_FIXED;
  const fixedPoint = pointOnCurve(X_FIXED);
  const nearbyPoint = pointOnCurve(X_FIXED + h);
  const secantLine = lineAcrossPlot(fixedPoint, slope);
  const tangentLine = lineAcrossPlot(fixedPoint, tangentSlope);
  const hGuideY = 0.28;
  const differenceQuotient = roundTo(slope, 3);
  const challengeComplete = h <= 0.1;
  const widgetXp = useWidgetXp("secant-tangent", 16);
  const clipId = React.useId().replaceAll(":", "");

  return (
    <section
      aria-labelledby="secant-tangent-title"
      className="rounded-2xl bg-surface-soft p-2 text-foreground sm:p-5"
    >
      <div className="space-y-4">
        <div className="min-w-0">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                Interactive visual
              </p>
              <h3
                className="mt-1 font-display text-xl font-semibold text-foreground"
                id="secant-tangent-title"
              >
                Secant to Tangent Explorer
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <LegendSwatch className="bg-ink" label="Secant line" />
              <LegendSwatch className="bg-accent" label="Tangent line" />
            </div>
          </div>

          <svg
            aria-labelledby="secant-graph-title secant-graph-description"
            className="mt-4 block h-auto w-full rounded-2xl bg-white shadow-card"
            role="img"
            viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          >
            <title id="secant-graph-title">
              Derivative visual for y equals x squared
            </title>
            <desc id="secant-graph-description">
              A secant line through x and x plus h rotates toward the dashed tangent
              line as h gets smaller.
            </desc>
            <defs>
              <clipPath id={clipId}>
                <rect
                  height={PLOT_HEIGHT}
                  width={PLOT_WIDTH}
                  x={PLOT.left}
                  y={PLOT.top}
                />
              </clipPath>
            </defs>

            <GridLines />

            <g clipPath={`url(#${clipId})`}>
              <path
                d={curvePath()}
                fill="none"
                stroke="#126B63"
                strokeLinecap="round"
                strokeWidth="4"
              />
              <line
                aria-label="Dashed tangent line at x equals 1"
                stroke="#F6C945"
                strokeDasharray="10 9"
                strokeLinecap="round"
                strokeWidth="5"
                {...lineProps(tangentLine)}
              />
              <line
                aria-label="Secant line through x and x plus h"
                stroke="#1E293B"
                strokeLinecap="round"
                strokeWidth="4"
                {...lineProps(secantLine)}
              />
              <line
                stroke="#64748B"
                strokeDasharray="5 6"
                strokeWidth="2"
                {...lineProps({
                  start: { x: nearbyPoint.x, y: PLOT.yMin },
                  end: nearbyPoint
                })}
              />
              <line
                stroke="#94A3B8"
                strokeLinecap="round"
                strokeWidth="3"
                {...lineProps({
                  start: { x: X_FIXED, y: hGuideY },
                  end: { x: nearbyPoint.x, y: hGuideY }
                })}
              />
              <circle
                aria-label="Fixed point at x equals 1"
                fill="#126B63"
                r="7"
                {...circleProps(fixedPoint)}
              />
              <circle
                aria-label="Nearby point at x plus h"
                fill="#FFFDF7"
                r="7"
                stroke="#126B63"
                strokeWidth="4"
                {...circleProps(nearbyPoint)}
              />
            </g>

            <GraphLabel dx={12} dy={-12} point={fixedPoint}>
              x
            </GraphLabel>
            <GraphLabel dx={12} dy={-12} point={nearbyPoint}>
              x + h
            </GraphLabel>
            <GraphLabel
              className="fill-ink-muted"
              dx={Math.max(18, toScreenX(nearbyPoint.x) - toScreenX(X_FIXED) - 10)}
              dy={18}
              point={{ x: X_FIXED, y: hGuideY }}
            >
              h
            </GraphLabel>
          </svg>
        </div>

        <div className="grid gap-4 rounded-2xl bg-white p-3 shadow-card sm:p-4 md:grid-cols-[minmax(0,1fr)_17rem]">
          <label className="grid gap-2 text-sm font-semibold" htmlFor="secant-h-slider">
            <span className="flex items-center justify-between gap-3">
              <span>Move the nearby point</span>
              <span className="rounded-full bg-surface-alt px-3 py-1 font-mono text-xs text-ink-muted">
                h = {formatNumber(h)}
              </span>
            </span>
            <input
              aria-label="h value"
              className="min-h-11 w-full accent-primary"
              id="secant-h-slider"
              max={H_MAX}
              min={H_MIN}
              onChange={(event) => setH(Number(event.target.value))}
              step="0.05"
              type="range"
              value={h}
            />
          </label>

          <div
            aria-live="polite"
            className="rounded-2xl bg-surface-soft p-4 text-sm leading-6 md:row-span-2"
          >
            <p className="font-semibold text-foreground">Difference quotient</p>
            <p
              className="mt-2 font-mono text-3xl font-semibold text-primary-dark"
              data-testid="difference-quotient-value"
            >
              {formatNumber(differenceQuotient, 3)}
            </p>
            <p className="mt-3 text-ink-muted">
              <InlineMath latex="\frac{f(1+h)-f(1)}{h}=2+h" />. At this h, the secant
              slope is {formatNumber(differenceQuotient, 3)}.
            </p>
          </div>

          <div className="rounded-2xl bg-accent-soft p-4 text-sm leading-6">
            <p className="font-semibold text-foreground">What to notice</p>
            <p className="mt-1 text-ink-muted">
              As h approaches 0, the moving point slides back to{" "}
              <InlineMath latex="(1,1)" /> and the secant line settles onto the tangent
              slope <InlineMath latex="f'(1)=2" />.
            </p>
          </div>

          <div className="md:col-start-2">
            <Button
              className={cn("w-full", widgetXp.awarded && "text-success")}
              disabled={!challengeComplete || widgetXp.awarded}
              onClick={widgetXp.award}
              type="button"
              variant="outline"
            >
              <CheckCircle2 className="size-4" aria-hidden="true" />
              {widgetXp.awarded
                ? "Insight XP claimed"
                : challengeComplete
                  ? "Claim 16 insight XP"
                  : "Slide h near 0 to unlock XP"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function pointOnCurve(x: number): GraphPoint {
  return { x, y: x ** 2 };
}

function toScreenX(x: number) {
  return PLOT.left + ((x - PLOT.xMin) / (PLOT.xMax - PLOT.xMin)) * PLOT_WIDTH;
}

function toScreenY(y: number) {
  return PLOT.top + ((PLOT.yMax - y) / (PLOT.yMax - PLOT.yMin)) * PLOT_HEIGHT;
}

function lineAcrossPlot(point: GraphPoint, slope: number) {
  return {
    start: {
      x: PLOT.xMin,
      y: point.y + slope * (PLOT.xMin - point.x)
    },
    end: {
      x: PLOT.xMax,
      y: point.y + slope * (PLOT.xMax - point.x)
    }
  };
}

function lineProps({ start, end }: { start: GraphPoint; end: GraphPoint }) {
  return {
    x1: toScreenX(start.x),
    x2: toScreenX(end.x),
    y1: toScreenY(start.y),
    y2: toScreenY(end.y)
  };
}

function circleProps(point: GraphPoint) {
  return {
    cx: toScreenX(point.x),
    cy: toScreenY(point.y)
  };
}

function curvePath() {
  return Array.from({ length: 100 }, (_, index) => {
    const ratio = index / 99;
    const x = PLOT.xMin + ratio * (PLOT.xMax - PLOT.xMin);
    const y = x ** 2;
    return `${index === 0 ? "M" : "L"} ${toScreenX(x).toFixed(2)} ${toScreenY(y).toFixed(2)}`;
  }).join(" ");
}

function formatNumber(value: number, places = 2) {
  return roundTo(value, places).toFixed(places);
}

function GridLines() {
  return (
    <g aria-hidden="true">
      <rect
        fill="#FFFFFF"
        height={PLOT_HEIGHT}
        width={PLOT_WIDTH}
        x={PLOT.left}
        y={PLOT.top}
      />
      {X_TICKS.map((x) => (
        <g key={`x-${x}`}>
          <line
            stroke="#E2E8F0"
            strokeWidth="1"
            x1={toScreenX(x)}
            x2={toScreenX(x)}
            y1={PLOT.top}
            y2={PLOT.top + PLOT_HEIGHT}
          />
          <text
            fill="#64748B"
            fontSize="12"
            textAnchor="middle"
            x={toScreenX(x)}
            y={VIEWBOX_HEIGHT - 18}
          >
            {x}
          </text>
        </g>
      ))}
      {Y_TICKS.map((y) => (
        <g key={`y-${y}`}>
          <line
            stroke="#E2E8F0"
            strokeWidth="1"
            x1={PLOT.left}
            x2={PLOT.left + PLOT_WIDTH}
            y1={toScreenY(y)}
            y2={toScreenY(y)}
          />
          <text
            fill="#64748B"
            fontSize="12"
            textAnchor="end"
            x={PLOT.left - 10}
            y={toScreenY(y) + 4}
          >
            {y}
          </text>
        </g>
      ))}
      <line
        stroke="#94A3B8"
        strokeWidth="2"
        x1={PLOT.left}
        x2={PLOT.left + PLOT_WIDTH}
        y1={toScreenY(0)}
        y2={toScreenY(0)}
      />
      <line
        stroke="#94A3B8"
        strokeWidth="2"
        x1={toScreenX(0)}
        x2={toScreenX(0)}
        y1={PLOT.top}
        y2={PLOT.top + PLOT_HEIGHT}
      />
      <text fill="#1E293B" fontSize="14" fontWeight="600" x="560" y="54">
        y = x^2
      </text>
    </g>
  );
}

function GraphLabel({
  children,
  className,
  dx,
  dy,
  point
}: {
  children: React.ReactNode;
  className?: string;
  dx: number;
  dy: number;
  point: GraphPoint;
}) {
  return (
    <text
      className={cn("fill-foreground text-[13px] font-semibold", className)}
      x={toScreenX(point.x) + dx}
      y={toScreenY(point.y) + dy}
    >
      {children}
    </text>
  );
}

function LegendSwatch({ className, label }: { className: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-ink-muted shadow-card">
      <span className={cn("size-2.5 rounded-full", className)} aria-hidden="true" />
      {label}
    </span>
  );
}
