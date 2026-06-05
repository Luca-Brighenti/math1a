// Shared numerical helpers for the calculus simulators (C5 onward).

export type Fn = (x: number) => number;

/** Central-difference first derivative. */
export const dfdx = (f: Fn, x: number) => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4;

/** Central second derivative. */
export const d2fdx2 = (f: Fn, x: number) => (f(x + 1e-3) - 2 * f(x) + f(x - 1e-3)) / 1e-6;

/** Two endpoints of the line through (x0, y0) with the given slope, over [lo, hi]. */
export function lineFrom(
  x0: number,
  y0: number,
  slope: number,
  lo: number,
  hi: number
): Array<[number, number]> {
  return [
    [lo, y0 + slope * (lo - x0)],
    [hi, y0 + slope * (hi - x0)]
  ];
}

/** Tangent line to f at x = a, spanning [lo, hi]. */
export function tangentPts(f: Fn, a: number, lo: number, hi: number) {
  return lineFrom(a, f(a), dfdx(f, a), lo, hi);
}

function bisect(g: Fn, aa: number, bb: number): number {
  for (let k = 0; k < 40; k += 1) {
    const m = (aa + bb) / 2;
    if (g(aa) * g(m) <= 0) bb = m;
    else aa = m;
  }
  return (aa + bb) / 2;
}

/** First root of g in [lo, hi]. Handles samples that land exactly on a root. */
export function findRoot(g: Fn, lo: number, hi: number, steps = 500): number | null {
  return findRoots(g, lo, hi, steps)[0] ?? null;
}

/**
 * All roots of g in [lo, hi], one per crossing. Robust to a sample landing
 * exactly on a root (v === 0), which a strict sign-change test would skip.
 */
export function findRoots(g: Fn, lo: number, hi: number, steps = 500): number[] {
  const roots: number[] = [];
  const minGap = ((hi - lo) / steps) * 0.5;
  const push = (r: number) => {
    if (roots.length === 0 || Math.abs(r - roots[roots.length - 1]!) > minGap) {
      roots.push(r);
    }
  };
  let prev = lo;
  let prevV = g(lo);
  if (prevV === 0) push(lo);
  for (let i = 1; i <= steps; i += 1) {
    const x = lo + ((hi - lo) * i) / steps;
    const v = g(x);
    if (v === 0) {
      push(x);
    } else if (prevV !== 0 && prevV * v < 0) {
      push(bisect(g, prev, x));
    }
    prev = x;
    prevV = v;
  }
  return roots;
}

/** Definite integral of f from a to b by the midpoint rule. */
export function integrate(f: Fn, a: number, b: number, n = 400): number {
  if (b === a) return 0;
  const h = (b - a) / n;
  let sum = 0;
  for (let i = 0; i < n; i += 1) {
    sum += f(a + h * (i + 0.5));
  }
  return sum * h;
}

/** Min and max of f' over [lo, hi]. */
export function derivRange(f: Fn, lo: number, hi: number, steps = 240) {
  let mn = Infinity;
  let mx = -Infinity;
  for (let i = 0; i <= steps; i += 1) {
    const x = lo + ((hi - lo) * i) / steps;
    const d = dfdx(f, x);
    mn = Math.min(mn, d);
    mx = Math.max(mx, d);
  }
  return { mn, mx };
}
