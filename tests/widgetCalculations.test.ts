import { describe, expect, it } from "vitest";
import {
  complexPolar,
  cross,
  determinant2x2,
  gaussianSystemInitial,
  gaussianSystemOperations,
  limitLinearDelta,
  projection,
  relatedRatesLadderDyDt,
  riemannApproximation,
  secantSlopeForSquare,
  transformUnitSquare
} from "@/lib/widgets/calculations";

describe("Stage 3 widget calculations", () => {
  it("computes complex polar forms and matrix determinant geometry", () => {
    expect(complexPolar({ x: 3, y: 4 }).modulus).toBe(5);
    expect(determinant2x2({ a: 2, b: 0, c: 0, d: 3 })).toBe(6);
    expect(transformUnitSquare({ a: 1, b: 2, c: 3, d: 4 })[2]).toEqual({
      x: 3,
      y: 7
    });
  });

  it("computes vector products and projections", () => {
    expect(cross({ x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 })).toEqual({
      x: 0,
      y: 0,
      z: 1
    });
    expect(projection({ x: 2, y: 2, z: 0 }, { x: 1, y: 0, z: 0 })).toEqual({
      x: 2,
      y: 0,
      z: 0
    });
  });

  it("computes calculus widget quantities", () => {
    expect(limitLinearDelta(0.4, 2)).toBeCloseTo(0.2);
    expect(secantSlopeForSquare(1, 0.25)).toBeCloseTo(2.25);
    expect(riemannApproximation("midpoint", 20)).toBeCloseTo(0.333125);
    expect(relatedRatesLadderDyDt(3, 1, 5)).toEqual({ y: 4, dyDt: -0.75 });
  });

  it("executes the Gaussian elimination challenge sequence", () => {
    const reduced = gaussianSystemOperations.reduce(
      (matrix, operation) => operation.apply(matrix),
      gaussianSystemInitial
    );

    expect(reduced).toEqual([
      [1, 0, 3],
      [-0, 1, 2]
    ]);
  });
});
