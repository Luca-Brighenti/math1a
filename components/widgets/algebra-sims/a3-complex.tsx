"use client";

import * as React from "react";
import { MathText } from "@/components/math";
import { SliderField } from "@/components/widgets/shared";
import {
  DraggablePoint,
  PlaneArc,
  PlaneCanvas,
  PlaneCircle,
  PlanePolyline,
  VectorArrow,
  usePlane
} from "@/components/widgets/shared/plane-canvas";
import { cn } from "@/lib/utils";
import { Readout, SimShell, Stat, ToggleRow, fmt, snap } from "./sim-kit";

// Bespoke simulators for chapter A3 (Complex Numbers). The Argand-plane sims
// treat the shared 2D lab as Re (x) / Im (y).

interface Cx {
  re: number;
  im: number;
}

const cmul = (p: Cx, q: Cx): Cx => ({
  re: p.re * q.re - p.im * q.im,
  im: p.re * q.im + p.im * q.re
});
const cpow = (p: Cx, n: number): Cx => {
  let r: Cx = { re: 1, im: 0 };
  for (let i = 0; i < n; i += 1) r = cmul(r, p);
  return r;
};
const modOf = (p: Cx) => Math.hypot(p.re, p.im);
const argOf = (p: Cx) => Math.atan2(p.im, p.re);
const deg = (rad: number) => (rad * 180) / Math.PI;
const cstr = (re: number, im: number) =>
  `${fmt(re)} ${im >= 0 ? "+" : "-"} ${fmt(Math.abs(im))}i`;

/** Re / Im axis labels for the Argand sims. */
function ArgandAxes() {
  const { toPx, toPy, xDomain, yDomain } = usePlane();
  return (
    <>
      <text className="fill-rim font-mono text-[11px]" x={toPx(xDomain[1]) - 16} y={toPy(0) - 5}>
        Re
      </text>
      <text className="fill-rim font-mono text-[11px]" x={toPx(0) + 6} y={toPy(yDomain[1]) + 12}>
        Im
      </text>
    </>
  );
}

/* ================================================================== */
/* A3.1 — Number systems (the nested tower N ⊂ Z ⊂ Q ⊂ R ⊂ C)         */
/* ================================================================== */
const A31_NUMBERS = [
  { label: "5", sets: ["N", "Z", "Q", "R", "C"] },
  { label: "-3", sets: ["Z", "Q", "R", "C"] },
  { label: "\\tfrac{1}{2}", sets: ["Q", "R", "C"] },
  { label: "\\sqrt{2}", sets: ["R", "C"] },
  { label: "\\pi", sets: ["R", "C"] },
  { label: "i", sets: ["C"] },
  { label: "2+3i", sets: ["C"] }
];
const A31_RINGS = [
  { id: "C", label: "ℂ", r: 140 },
  { id: "R", label: "ℝ", r: 112 },
  { id: "Q", label: "ℚ", r: 84 },
  { id: "Z", label: "ℤ", r: 56 },
  { id: "N", label: "ℕ", r: 28 }
];

export function A3NumberSystemsSim() {
  const [pick, setPick] = React.useState(0);
  const selected = A31_NUMBERS[pick]!;
  const innermost = A31_RINGS.filter((ring) => selected.sets.includes(ring.id)).pop();

  return (
    <SimShell
      hint="Pick a number. The rings light up to show every set it belongs to — each new number system is built by adding what the previous one was missing (negatives, fractions, irrationals, then i)."
      canvas={
        <svg aria-label="Nested number systems" className="block h-auto w-full" role="img" viewBox="0 0 320 300">
          <rect className="fill-white" height={300} width={320} x={0} y={0} />
          {A31_RINGS.map((ring) => {
            const inSet = selected.sets.includes(ring.id);
            return (
              <g key={ring.id}>
                <circle
                  className={cn(inSet ? "fill-success/10 stroke-success" : "fill-none stroke-rim/30")}
                  cx={160}
                  cy={150}
                  r={ring.r}
                  strokeWidth={inSet ? 2.5 : 1.5}
                />
                <text
                  className={cn("font-mono text-[13px] font-bold", inSet ? "fill-success" : "fill-rim/50")}
                  textAnchor="middle"
                  x={160}
                  y={150 - ring.r + 16}
                >
                  {ring.label}
                </text>
              </g>
            );
          })}
          {innermost ? (
            <circle className="fill-primary stroke-white" cx={160} cy={150} r={7} strokeWidth={2} />
          ) : null}
        </svg>
      }
      controls={
        <>
          <div className="grid grid-cols-3 gap-2">
            {A31_NUMBERS.map((num, index) => (
              <button
                className={cn(
                  "btn-tactile rounded-lg border-2 border-rim px-2 py-2 text-sm font-bold",
                  index === pick ? "bg-primary text-white" : "bg-surface text-foreground"
                )}
                key={num.label}
                onClick={() => setPick(index)}
                type="button"
              >
                <MathText text={`$${num.label}$`} />
              </button>
            ))}
          </div>
          <Readout>
            <Stat text={`$${selected.label}$ belongs to: ${selected.sets.join(", ")}`} />
            <Stat text={innermost?.id === "C" && selected.sets.length === 1 ? "Only ℂ contains a genuine imaginary part." : `Smallest system: ${innermost?.label}`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A3.2 — Introduction to complex numbers (z = a + bi)                */
/* ================================================================== */
export function A3IntroSim() {
  const [z, setZ] = React.useState<Cx>({ re: 3, im: 2 });
  return (
    <SimShell
      hint="Drag z. Its horizontal position is the real part a, its vertical position is the imaginary part b, and together they fix z = a + bi."
      canvas={
        <PlaneCanvas ariaLabel="A complex number on the Argand plane" xDomain={[-5, 5]} yDomain={[-5, 5]}>
          <ArgandAxes />
          <PlanePolyline className="stroke-rim/50" points={[[z.re, 0], [z.re, z.im]]} width={1.5} />
          <PlanePolyline className="stroke-rim/50" points={[[0, z.im], [z.re, z.im]]} width={1.5} />
          <VectorArrow className="stroke-primary text-primary" headX={z.re} headY={z.im} label="z" />
          <DraggablePoint label="z" onChange={(x, y) => setZ({ re: snap(x, -5, 5), im: snap(y, -5, 5) })} x={z.re} y={z.im} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`$z = ${cstr(z.re, z.im)}$`} />
          <Stat text={`Real part $\\operatorname{Re}(z) = ${fmt(z.re)}$`} />
          <Stat text={`Imaginary part $\\operatorname{Im}(z) = ${fmt(z.im)}$`} />
        </Readout>
      }
    />
  );
}

/* ================================================================== */
/* A3.3 — Arithmetic rules (addition and multiplication)              */
/* ================================================================== */
export function A3ArithmeticSim() {
  const [z1, setZ1] = React.useState<Cx>({ re: 1.5, im: 1 });
  const [z2, setZ2] = React.useState<Cx>({ re: 1, im: -1.5 });
  const [mode, setMode] = React.useState<"add" | "mul">("add");
  const sum: Cx = { re: z1.re + z2.re, im: z1.im + z2.im };
  const prod = cmul(z1, z2);
  const clampSmall = (x: number, y: number) => ({ x: snap(x, -2.5, 2.5), y: snap(y, -2.5, 2.5) });

  return (
    <SimShell
      hint="Drag z₁ and z₂. Adding is the head-to-tail vector sum. Multiplying multiplies the moduli and adds the arguments — a rotation plus a scaling."
      canvas={
        <PlaneCanvas ariaLabel="Complex addition and multiplication" xDomain={[-7, 7]} yDomain={[-7, 7]}>
          <ArgandAxes />
          <VectorArrow className="stroke-primary text-primary" headX={z1.re} headY={z1.im} label="z₁" />
          <VectorArrow className="stroke-accent text-accent" headX={z2.re} headY={z2.im} label="z₂" />
          {mode === "add" ? (
            <VectorArrow className="stroke-success text-success" headX={sum.re} headY={sum.im} label="z₁+z₂" />
          ) : (
            <VectorArrow className="stroke-success text-success" headX={prod.re} headY={prod.im} label="z₁z₂" />
          )}
          <DraggablePoint color="fill-primary" clamp={clampSmall} onChange={(x, y) => setZ1({ re: snap(x, -2.5, 2.5), im: snap(y, -2.5, 2.5) })} x={z1.re} y={z1.im} />
          <DraggablePoint color="fill-accent" clamp={clampSmall} onChange={(x, y) => setZ2({ re: snap(x, -2.5, 2.5), im: snap(y, -2.5, 2.5) })} x={z2.re} y={z2.im} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow
            onChange={setMode}
            options={[{ id: "add", label: "z₁ + z₂" }, { id: "mul", label: "z₁ · z₂" }]}
            value={mode}
          />
          <Readout>
            <Stat text={`$z_1 = ${cstr(z1.re, z1.im)}$`} />
            <Stat text={`$z_2 = ${cstr(z2.re, z2.im)}$`} />
            {mode === "add" ? (
              <Stat text={`$z_1 + z_2 = ${cstr(sum.re, sum.im)}$`} />
            ) : (
              <>
                <Stat text={`$z_1 z_2 = ${cstr(prod.re, prod.im)}$`} />
                <Stat text={`$|z_1||z_2| = ${fmt(modOf(z1) * modOf(z2))} = |z_1 z_2|$`} />
              </>
            )}
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A3.4 — Real / imaginary parts and the conjugate                    */
/* ================================================================== */
export function A3ConjugateSim() {
  const [z, setZ] = React.useState<Cx>({ re: 3, im: 2 });
  const m2 = z.re * z.re + z.im * z.im;
  return (
    <SimShell
      hint="Drag z. Its conjugate z̄ is the mirror image across the real axis. Adding a number to its conjugate cancels the imaginary part; multiplying gives |z|²."
      canvas={
        <PlaneCanvas ariaLabel="A complex number and its conjugate" xDomain={[-5, 5]} yDomain={[-5, 5]}>
          <ArgandAxes />
          <PlanePolyline className="stroke-rim/40" points={[[z.re, z.im], [z.re, -z.im]]} width={1.5} />
          <VectorArrow className="stroke-primary text-primary" headX={z.re} headY={z.im} label="z" />
          <VectorArrow className="stroke-review text-review" headX={z.re} headY={-z.im} label="z̄" />
          <DraggablePoint label="z" onChange={(x, y) => setZ({ re: snap(x, -5, 5), im: snap(y, -5, 5) })} x={z.re} y={z.im} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`$z = ${cstr(z.re, z.im)},\\quad \\bar{z} = ${cstr(z.re, -z.im)}$`} />
          <Stat text={`$z + \\bar{z} = ${fmt(2 * z.re)}$ (real)`} />
          <Stat text={`$z\\bar{z} = ${fmt(m2)} = |z|^2$`} />
        </Readout>
      }
    />
  );
}

/* ================================================================== */
/* A3.5 — The Argand diagram (modulus and argument)                   */
/* ================================================================== */
export function A3ArgandSim() {
  const [z, setZ] = React.useState<Cx>({ re: 3, im: 3 });
  const m = modOf(z);
  const a = argOf(z);
  return (
    <SimShell
      hint="Drag z. The modulus |z| is the distance from the origin (the circle's radius); the argument is the angle the vector turns from the positive real axis."
      canvas={
        <PlaneCanvas ariaLabel="Modulus and argument on the Argand diagram" xDomain={[-5, 5]} yDomain={[-5, 5]}>
          <ArgandAxes />
          <PlaneCircle className="fill-none stroke-accent/50" dashed r={m} width={1.5} />
          <PlaneArc className="stroke-review" from={0} r={Math.min(1.4, m * 0.6)} to={a} width={2} />
          <VectorArrow className="stroke-primary text-primary" headX={z.re} headY={z.im} label="z" />
          <DraggablePoint label="z" onChange={(x, y) => setZ({ re: snap(x, -5, 5), im: snap(y, -5, 5) })} x={z.re} y={z.im} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`$z = ${cstr(z.re, z.im)}$`} />
          <Stat text={`$|z| = \\sqrt{${fmt(z.re * z.re + z.im * z.im)}} = ${fmt(m)}$`} />
          <Stat text={`$\\arg z = ${fmt(deg(a))}^\\circ = ${fmt(a)}\\text{ rad}$`} />
        </Readout>
      }
    />
  );
}

/* ================================================================== */
/* A3.6 — Polar form, modulus and argument                            */
/* ================================================================== */
export function A3PolarSim() {
  const [r, setR] = React.useState(3);
  const [thetaDeg, setThetaDeg] = React.useState(45);
  const t = (thetaDeg * Math.PI) / 180;
  const z: Cx = { re: r * Math.cos(t), im: r * Math.sin(t) };
  return (
    <SimShell
      hint="Set the modulus r and argument θ. Polar form r(cos θ + i sin θ) and Cartesian a + bi describe the same point — the sliders convert between them live."
      canvas={
        <PlaneCanvas ariaLabel="Polar form of a complex number" xDomain={[-6, 6]} yDomain={[-6, 6]}>
          <ArgandAxes />
          <PlaneCircle className="fill-none stroke-accent/50" dashed r={r} width={1.5} />
          <PlaneArc className="stroke-review" from={0} r={Math.min(1.4, r * 0.6)} to={t} width={2} />
          <VectorArrow className="stroke-primary text-primary" headX={z.re} headY={z.im} label="z" />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="modulus r" max={5} min={0} onChange={setR} step={0.5} value={r} />
          <SliderField label="argument θ°" max={180} min={-180} onChange={setThetaDeg} step={15} value={thetaDeg} />
          <Readout>
            <Stat text={`Polar: $${fmt(r)}(\\cos ${fmt(thetaDeg)}^\\circ + i\\sin ${fmt(thetaDeg)}^\\circ)$`} />
            <Stat text={`Cartesian: $${cstr(z.re, z.im)}$`} />
            <Stat text={`$= ${fmt(r)}\\,\\operatorname{cis}\\,${fmt(thetaDeg)}^\\circ$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A3.7 — Properties of polar form: powers (de Moivre)                */
/* ================================================================== */
export function A3PowersSim() {
  const [r, setR] = React.useState(1.15);
  const [thetaDeg, setThetaDeg] = React.useState(35);
  const [n, setN] = React.useState(4);
  const t = (thetaDeg * Math.PI) / 180;
  const base: Cx = { re: r * Math.cos(t), im: r * Math.sin(t) };
  const powers: Cx[] = [];
  for (let k = 1; k <= n; k += 1) powers.push(cpow(base, k));
  const zn = powers[n - 1] ?? base;

  return (
    <SimShell
      hint="Each power multiplies the modulus and adds the argument, so z, z², z³, … spiral outward by a fixed turn. That is de Moivre's theorem: zⁿ = rⁿ(cos nθ + i sin nθ)."
      canvas={
        <PlaneCanvas ariaLabel="Powers of a complex number spiralling on the plane" xDomain={[-4, 4]} yDomain={[-4, 4]}>
          <ArgandAxes />
          <PlanePolyline className="stroke-rim/40" points={[[0, 0], ...powers.map((p): [number, number] => [p.re, p.im])]} width={1.5} />
          {powers.map((p, index) => (
            <DraggablePoint color={index === n - 1 ? "fill-success" : "fill-primary"} key={index} onChange={() => undefined} r={index === n - 1 ? 7 : 5} x={p.re} y={p.im} />
          ))}
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="modulus r" max={1.3} min={0.6} onChange={setR} step={0.05} value={r} />
          <SliderField label="argument θ°" max={170} min={-170} onChange={setThetaDeg} step={5} value={thetaDeg} />
          <SliderField label="power n" max={5} min={1} onChange={(v) => setN(Math.round(v))} step={1} value={n} />
          <Readout>
            <Stat text={`$z^{${n}} = r^{${n}}\\,\\operatorname{cis}(${n}\\theta)$`} />
            <Stat text={`$= ${fmt(Math.pow(r, n))}\\,\\operatorname{cis}\\,${fmt(thetaDeg * n)}^\\circ$`} />
            <Stat text={`$= ${cstr(zn.re, zn.im)}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A3.8 — Trigonometric applications of de Moivre                     */
/* ================================================================== */
export function A3TrigSim() {
  const [thetaDeg, setThetaDeg] = React.useState(40);
  const [n, setN] = React.useState(2);
  const t = (thetaDeg * Math.PI) / 180;
  const base: Cx = { re: Math.cos(t), im: Math.sin(t) };
  const zn = cpow(base, n);

  return (
    <SimShell
      hint="On the unit circle (cos θ + i sin θ)ⁿ lands at angle nθ, so its real part is cos nθ and its imaginary part is sin nθ. That is how de Moivre's theorem produces multiple-angle identities."
      canvas={
        <PlaneCanvas ariaLabel="de Moivre on the unit circle" xDomain={[-1.5, 1.5]} yDomain={[-1.5, 1.5]}>
          <ArgandAxes />
          <PlaneCircle className="fill-none stroke-accent/50" r={1} width={1.5} />
          <VectorArrow className="stroke-primary text-primary" headX={base.re} headY={base.im} label="z" />
          <VectorArrow className="stroke-success text-success" headX={zn.re} headY={zn.im} label="zⁿ" />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="angle θ°" max={170} min={0} onChange={setThetaDeg} step={5} value={thetaDeg} />
          <SliderField label="power n" max={5} min={1} onChange={(v) => setN(Math.round(v))} step={1} value={n} />
          <Readout>
            <Stat text={`$(\\cos\\theta + i\\sin\\theta)^{${n}} = \\cos ${n}\\theta + i\\sin ${n}\\theta$`} />
            <Stat text={`$\\cos ${fmt(thetaDeg * n)}^\\circ = ${fmt(zn.re)}$`} />
            <Stat text={`$\\sin ${fmt(thetaDeg * n)}^\\circ = ${fmt(zn.im)}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A3.9 — Geometric applications (loci in the plane)                  */
/* ================================================================== */
export function A3LociSim() {
  const [mode, setMode] = React.useState<"circle" | "bisector">("circle");
  const [a, setA] = React.useState<Cx>({ re: -1, im: 1 });
  const [b, setB] = React.useState<Cx>({ re: 2, im: -1 });
  const [r, setR] = React.useState(2);
  // Perpendicular bisector of a and b: passes through midpoint, perpendicular to (b-a).
  const mid = { x: (a.re + b.re) / 2, y: (a.im + b.im) / 2 };
  const dir = { x: -(b.im - a.im), y: b.re - a.re };

  return (
    <SimShell
      hint="A complex equation describes a shape. |z − a| = r is a circle of radius r around a; |z − a| = |z − b| is the set of points equidistant from a and b — their perpendicular bisector."
      canvas={
        <PlaneCanvas ariaLabel="Loci defined by complex equations" xDomain={[-5, 5]} yDomain={[-5, 5]}>
          <ArgandAxes />
          {mode === "circle" ? (
            <PlaneCircle className="fill-primary/10 stroke-primary" cx={a.re} cy={a.im} r={r} width={2} />
          ) : (
            <PlanePolyline className="stroke-primary" points={[[mid.x - 3 * dir.x, mid.y - 3 * dir.y], [mid.x + 3 * dir.x, mid.y + 3 * dir.y]]} width={2} />
          )}
          <DraggablePoint color="fill-accent" label="a" onChange={(x, y) => setA({ re: snap(x, -5, 5), im: snap(y, -5, 5) })} x={a.re} y={a.im} />
          {mode === "bisector" ? (
            <DraggablePoint color="fill-review" label="b" onChange={(x, y) => setB({ re: snap(x, -5, 5), im: snap(y, -5, 5) })} x={b.re} y={b.im} />
          ) : null}
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow
            onChange={setMode}
            options={[{ id: "circle", label: "|z−a|=r" }, { id: "bisector", label: "|z−a|=|z−b|" }]}
            value={mode}
          />
          {mode === "circle" ? (
            <SliderField label="radius r" max={4} min={0.5} onChange={setR} step={0.5} value={r} />
          ) : null}
          <Readout>
            {mode === "circle" ? (
              <>
                <Stat text={`$|z - (${cstr(a.re, a.im)})| = ${fmt(r)}$`} />
                <Stat text={"A circle, centre $a$, radius $r$."} />
              </>
            ) : (
              <>
                <Stat text={`$a = ${cstr(a.re, a.im)},\\ b = ${cstr(b.re, b.im)}$`} />
                <Stat text={"The perpendicular bisector of $a$ and $b$."} />
              </>
            )}
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A3.10 — Complex polynomials: nth roots                             */
/* ================================================================== */
export function A3RootsSim() {
  const [w, setW] = React.useState<Cx>({ re: 1, im: 0 });
  const [n, setN] = React.useState(5);
  const R = Math.pow(modOf(w), 1 / n);
  const baseArg = argOf(w);
  const roots: Cx[] = [];
  for (let k = 0; k < n; k += 1) {
    const ang = (baseArg + 2 * Math.PI * k) / n;
    roots.push({ re: R * Math.cos(ang), im: R * Math.sin(ang) });
  }

  return (
    <SimShell
      hint="The n nth-roots of a complex number sit equally spaced on a circle of radius |w|^(1/n), forming a regular n-gon. Set w = 1 to see the roots of unity."
      canvas={
        <PlaneCanvas ariaLabel="The nth roots of a complex number" xDomain={[-3, 3]} yDomain={[-3, 3]}>
          <ArgandAxes />
          <PlaneCircle className="fill-none stroke-accent/50" dashed r={R} width={1.5} />
          <PlanePolyline className="stroke-primary/40" points={[...roots.map((p): [number, number] => [p.re, p.im]), [roots[0]!.re, roots[0]!.im]]} width={1.5} />
          {roots.map((p, index) => (
            <DraggablePoint color="fill-primary" key={index} onChange={() => undefined} r={5} x={p.re} y={p.im} />
          ))}
          <DraggablePoint color="fill-review" label="w" onChange={(x, y) => setW({ re: snap(x, -2.5, 2.5), im: snap(y, -2.5, 2.5) })} x={w.re} y={w.im} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="root order n" max={6} min={2} onChange={(v) => setN(Math.round(v))} step={1} value={n} />
          <Readout>
            <Stat text={`$w = ${cstr(w.re, w.im)}$`} />
            <Stat text={`Each root has modulus $|w|^{1/${n}} = ${fmt(R)}$`} />
            <Stat text={`Spaced $${fmt(360 / n)}^\\circ$ apart — a regular ${n}-gon.`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A3.11 — Proof by induction (the domino chain)                      */
/* ================================================================== */
export function A3InductionSim() {
  const [base, setBase] = React.useState(true);
  const [step, setStep] = React.useState(true);
  // A domino n falls if the base case holds and the step carries the chain.
  const falls = (k: number) => (k === 1 ? base : base && step);
  const allFall = base && step;

  return (
    <SimShell
      hint="Induction needs two ingredients. The base case knocks over the first domino; the inductive step guarantees each falling domino knocks the next. Remove either and the chain breaks."
      canvas={
        <svg aria-label="Induction as a chain of dominoes" className="block h-auto w-full" role="img" viewBox="0 0 360 200">
          <rect className="fill-white" height={200} width={360} x={0} y={0} />
          <line className="stroke-rim/40" x1={10} x2={350} y1={150} y2={150} />
          {Array.from({ length: 8 }, (_, i) => i + 1).map((k) => {
            const x = 24 + (k - 1) * 42;
            const down = falls(k);
            return (
              <g key={k} transform={down ? `rotate(-62 ${x} 150)` : undefined}>
                <rect
                  className={cn(down ? "fill-success/80 stroke-success" : "fill-surface stroke-rim")}
                  height={64}
                  rx={3}
                  strokeWidth={2}
                  width={20}
                  x={x - 10}
                  y={86}
                />
                <text className="fill-rim font-mono text-[10px]" textAnchor="middle" x={x} y={172}>
                  {k}
                </text>
              </g>
            );
          })}
        </svg>
      }
      controls={
        <>
          <button
            className={cn("btn-tactile w-full rounded-lg border-2 border-rim px-3 py-2 text-sm font-bold", base ? "bg-success text-white" : "bg-surface text-foreground")}
            onClick={() => setBase((v) => !v)}
            type="button"
          >
            Base case P(1): {base ? "proved" : "missing"}
          </button>
          <button
            className={cn("btn-tactile w-full rounded-lg border-2 border-rim px-3 py-2 text-sm font-bold", step ? "bg-success text-white" : "bg-surface text-foreground")}
            onClick={() => setStep((v) => !v)}
            type="button"
          >
            Step P(k)⇒P(k+1): {step ? "proved" : "missing"}
          </button>
          <Readout>
            <Stat
              text={
                allFall
                  ? "Both parts hold — P(n) is true for every n ≥ 1."
                  : base
                    ? "Only P(1) is guaranteed; the chain cannot continue."
                    : "Without the base case, nothing is guaranteed."
              }
            />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A3.12 — The binomial theorem (Pascal's triangle)                   */
/* ================================================================== */
function binom(n: number, k: number) {
  let c = 1;
  for (let i = 0; i < k; i += 1) c = (c * (n - i)) / (i + 1);
  return Math.round(c);
}

export function A3BinomialSim() {
  const [n, setN] = React.useState(4);
  const [k, setK] = React.useState(2);
  const kk = Math.min(k, n);
  const coeff = binom(n, kk);

  return (
    <SimShell
      hint="Each row of Pascal's triangle holds the binomial coefficients of (a+b)ⁿ, and every entry is the sum of the two above it. The k slider picks out one term of the expansion."
      canvas={
        <div className="flex h-full flex-col items-center justify-center gap-1 bg-white p-4">
          {Array.from({ length: n + 1 }, (_, row) => (
            <div className="flex gap-1.5" key={row}>
              {Array.from({ length: row + 1 }, (_, col) => {
                const active = row === n && col === kk;
                return (
                  <span
                    className={cn(
                      "grid size-8 place-items-center rounded-md border-2 font-mono text-xs font-bold",
                      row === n ? "border-rim" : "border-rim/30 text-ink-muted",
                      active ? "bg-accent text-rim" : row === n ? "bg-surface text-foreground" : "bg-white"
                    )}
                    key={col}
                  >
                    {binom(row, col)}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      }
      controls={
        <>
          <SliderField label="power n" max={7} min={1} onChange={(v) => setN(Math.round(v))} step={1} value={n} />
          <SliderField label="term k" max={n} min={0} onChange={(v) => setK(Math.round(v))} step={1} value={kk} />
          <Readout>
            <Stat text={`$(a+b)^{${n}}$ — row ${n} of the triangle.`} />
            <Stat text={`$\\binom{${n}}{${kk}} = ${coeff}$`} />
            <Stat text={`Term: $${coeff}\\,a^{${n - kk}}b^{${kk}}$`} />
          </Readout>
        </>
      }
    />
  );
}
