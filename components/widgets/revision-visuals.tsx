"use client";

import * as React from "react";
import { MathBlock } from "@/components/math";
import { SliderField, WidgetFrame, useWidgetXp } from "./shared/widget-frame";

function round(value: number) {
  return Math.round(value * 100) / 100;
}

/**
 * Lightweight interactive number line for interval and absolute-value revision.
 * A draggable radius slider expands or shrinks the shaded tether interval
 * $(a-\delta,\,a+\delta)$ around the anchor $a$.
 */
export function NumberLineIntervalWidget() {
  const [center, setCenter] = React.useState(2);
  const [radius, setRadius] = React.useState(3);
  const completed = Math.abs(radius - 4) <= 0.5;
  const xp = useWidgetXp("number-line-interval", 15);

  const domainMin = -8;
  const domainMax = 8;
  const left = 14;
  const span = 332;
  const baseline = 58;
  const toX = (value: number) =>
    left + ((value - domainMin) / (domainMax - domainMin)) * span;
  const lower = Math.max(domainMin, center - radius);
  const upper = Math.min(domainMax, center + radius);

  return (
    <WidgetFrame
      challenge="Open the tether to a radius of 4 and watch the shaded interval grow symmetrically about the anchor."
      completed={completed}
      explain={
        <p>
          An absolute-value inequality reads as a distance: every point inside the
          shaded band sits less than the tether radius from the anchor. A strict
          inequality leaves the endpoints hollow.
        </p>
      }
      onAwardXp={xp.award}
      title="Interval and Absolute-Value Number Line"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="rounded-md border border-border bg-white p-3">
          <svg
            aria-label="Number line showing the absolute-value interval"
            className="w-full"
            role="img"
            viewBox="0 0 360 96"
          >
            {/* shaded tether interval */}
            <rect
              className="fill-accent/30"
              height="22"
              width={Math.max(0, toX(upper) - toX(lower))}
              x={toX(lower)}
              y={baseline - 11}
            />
            {/* axis */}
            <line
              className="stroke-rim"
              strokeWidth="2"
              x1={left}
              x2={left + span}
              y1={baseline}
              y2={baseline}
            />
            {/* integer ticks */}
            {Array.from({ length: domainMax - domainMin + 1 }, (_, index) => {
              const value = domainMin + index;
              return (
                <g key={value}>
                  <line
                    className="stroke-rim/50"
                    strokeWidth="1"
                    x1={toX(value)}
                    x2={toX(value)}
                    y1={baseline - 5}
                    y2={baseline + 5}
                  />
                  {value % 4 === 0 ? (
                    <text
                      className="fill-ink-muted font-mono text-[9px]"
                      textAnchor="middle"
                      x={toX(value)}
                      y={baseline + 18}
                    >
                      {value}
                    </text>
                  ) : null}
                </g>
              );
            })}
            {/* anchor a */}
            <line
              className="stroke-primary"
              strokeWidth="2"
              x1={toX(center)}
              x2={toX(center)}
              y1={baseline - 18}
              y2={baseline + 12}
            />
            <text
              className="fill-primary font-mono text-[10px] font-bold"
              textAnchor="middle"
              x={toX(center)}
              y={baseline - 23}
            >
              a
            </text>
            {/* hollow endpoints */}
            {[lower, upper].map((value, index) => (
              <circle
                className="fill-white stroke-rim"
                cx={toX(value)}
                cy={baseline}
                key={index}
                r="5"
                strokeWidth="2"
              />
            ))}
          </svg>
        </div>
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Anchor a"
            max={6}
            min={-6}
            onChange={setCenter}
            value={center}
          />
          <SliderField
            label="Tether radius delta"
            max={8}
            min={0}
            onChange={setRadius}
            value={radius}
          />
          <MathBlock
            latex={`|x-${round(center)}|<${round(radius)}\\iff x\\in(${round(
              lower
            )},\\,${round(upper)})`}
          />
        </div>
      </div>
    </WidgetFrame>
  );
}

/**
 * Lightweight interactive unit circle for trigonometry revision. A draggable
 * angle slider tracks the moving point and reads sine and cosine off as the
 * vertical and horizontal projections.
 */
export function UnitCircleWidget() {
  const [angleDeg, setAngleDeg] = React.useState(45);
  const completed = Math.abs(angleDeg - 60) <= 4;
  const xp = useWidgetXp("unit-circle", 15);

  const radians = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const cx = 100;
  const cy = 100;
  const r = 78;
  const pointX = cx + r * cos;
  const pointY = cy - r * sin;

  return (
    <WidgetFrame
      challenge="Drag the angle to 60 degrees and read the sine and cosine projections off the axes."
      completed={completed}
      explain={
        <p>
          On the unit circle the moving point has coordinates cosine and sine. Cosine is
          the horizontal projection and sine is the vertical one, so every identity is
          just a relationship between those two shadows.
        </p>
      }
      onAwardXp={xp.award}
      title="Unit Circle Projection Explorer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid place-items-center rounded-md border border-border bg-white p-3">
          <svg
            aria-label="Unit circle showing sine and cosine projections"
            className="w-full max-w-[220px]"
            role="img"
            viewBox="0 0 200 200"
          >
            {/* axes */}
            <line className="stroke-rim/40" x1="10" x2="190" y1={cy} y2={cy} />
            <line className="stroke-rim/40" x1={cx} x2={cx} y1="10" y2="190" />
            {/* unit circle */}
            <circle
              className="fill-none stroke-rim"
              cx={cx}
              cy={cy}
              r={r}
              strokeWidth="2"
            />
            {/* cosine projection */}
            <line
              className="stroke-success"
              strokeWidth="3"
              x1={cx}
              x2={pointX}
              y1={cy}
              y2={cy}
            />
            {/* sine projection */}
            <line
              className="stroke-accent"
              strokeDasharray="4 3"
              strokeWidth="2"
              x1={pointX}
              x2={pointX}
              y1={cy}
              y2={pointY}
            />
            {/* radius to the moving point */}
            <line
              className="stroke-primary"
              strokeWidth="2"
              x1={cx}
              x2={pointX}
              y1={cy}
              y2={pointY}
            />
            <circle className="fill-primary" cx={pointX} cy={pointY} r="5" />
          </svg>
        </div>
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Angle theta (degrees)"
            max={360}
            min={0}
            onChange={setAngleDeg}
            step={1}
            value={angleDeg}
          />
          <MathBlock
            latex={`\\theta=${Math.round(angleDeg)}^\\circ\\Rightarrow(\\cos\\theta,\\sin\\theta)=(${round(
              cos
            )},\\,${round(sin)})`}
          />
        </div>
      </div>
    </WidgetFrame>
  );
}
