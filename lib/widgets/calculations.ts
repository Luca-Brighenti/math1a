export interface Point2D {
  x: number;
  y: number;
}

export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export type RiemannMode = "left" | "right" | "midpoint" | "trapezoid";

export interface Matrix2x2 {
  a: number;
  b: number;
  c: number;
  d: number;
}

export type AugmentedRow = [number, number, number];
export type AugmentedMatrix2 = [AugmentedRow, AugmentedRow];

export interface RowOperation {
  id: string;
  label: string;
  apply: (matrix: AugmentedMatrix2) => AugmentedMatrix2;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function roundTo(value: number, places = 3) {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
}

export function complexPolar(point: Point2D) {
  const modulus = Math.hypot(point.x, point.y);
  const argument = Math.atan2(point.y, point.x);

  return {
    modulus,
    argument,
    cartesianLatex: `${roundTo(point.x)}${point.y < 0 ? "" : "+"}${roundTo(point.y)}i`,
    polarLatex: `${roundTo(modulus)}(\\cos ${roundTo(argument)}+i\\sin ${roundTo(argument)})`,
    exponentialLatex: `${roundTo(modulus)}e^{${roundTo(argument)}i}`
  };
}

export function multiplyComplex(left: Point2D, right: Point2D): Point2D {
  return {
    x: left.x * right.x - left.y * right.y,
    y: left.x * right.y + left.y * right.x
  };
}

export function dot(left: Vector3D, right: Vector3D) {
  return left.x * right.x + left.y * right.y + left.z * right.z;
}

export function cross(left: Vector3D, right: Vector3D): Vector3D {
  return {
    x: left.y * right.z - left.z * right.y,
    y: left.z * right.x - left.x * right.z,
    z: left.x * right.y - left.y * right.x
  };
}

export function norm(vector: Vector3D) {
  return Math.hypot(vector.x, vector.y, vector.z);
}

export function scalarMultiply(vector: Vector3D, scalar: number): Vector3D {
  return { x: vector.x * scalar, y: vector.y * scalar, z: vector.z * scalar };
}

export function projection(ofVector: Vector3D, ontoVector: Vector3D): Vector3D {
  const denominator = dot(ontoVector, ontoVector);
  if (denominator === 0) {
    return { x: 0, y: 0, z: 0 };
  }

  return scalarMultiply(ontoVector, dot(ofVector, ontoVector) / denominator);
}

export function determinant2x2(matrix: Matrix2x2) {
  return matrix.a * matrix.d - matrix.b * matrix.c;
}

export function transformUnitSquare(matrix: Matrix2x2): Point2D[] {
  return [
    { x: 0, y: 0 },
    { x: matrix.a, y: matrix.c },
    { x: matrix.a + matrix.b, y: matrix.c + matrix.d },
    { x: matrix.b, y: matrix.d }
  ];
}

export function limitLinearDelta(epsilon: number, slope = 2) {
  return slope === 0 ? Number.POSITIVE_INFINITY : epsilon / Math.abs(slope);
}

export function secantSlopeForSquare(x0: number, h: number) {
  if (h === 0) {
    return 2 * x0;
  }

  return ((x0 + h) ** 2 - x0 ** 2) / h;
}

export function riemannApproximation(mode: RiemannMode, n: number) {
  const intervals = Math.max(1, Math.floor(n));
  const width = 1 / intervals;

  if (mode === "trapezoid") {
    let sum = 0;
    for (let index = 0; index <= intervals; index += 1) {
      const x = index * width;
      const weight = index === 0 || index === intervals ? 0.5 : 1;
      sum += weight * x ** 2;
    }
    return sum * width;
  }

  let sum = 0;
  for (let index = 0; index < intervals; index += 1) {
    const x =
      mode === "left"
        ? index * width
        : mode === "right"
          ? (index + 1) * width
          : (index + 0.5) * width;
    sum += x ** 2 * width;
  }

  return sum;
}

export function relatedRatesLadderDyDt(x: number, dxDt: number, ladderLength = 5) {
  const y = Math.sqrt(Math.max(0, ladderLength ** 2 - x ** 2));
  if (y === 0) {
    return { y, dyDt: Number.NEGATIVE_INFINITY };
  }

  return { y, dyDt: -(x / y) * dxDt };
}

export const gaussianSystemInitial: AugmentedMatrix2 = [
  [1, 1, 5],
  [2, -1, 4]
];

export const gaussianSystemOperations: RowOperation[] = [
  {
    id: "r2-minus-2r1",
    label: "R2 <- R2 - 2R1",
    apply: (matrix) => [
      [...matrix[0]],
      [
        matrix[1][0] - 2 * matrix[0][0],
        matrix[1][1] - 2 * matrix[0][1],
        matrix[1][2] - 2 * matrix[0][2]
      ]
    ]
  },
  {
    id: "scale-r2",
    label: "R2 <- -1/3 R2",
    apply: (matrix) => [
      [...matrix[0]],
      [matrix[1][0] / -3, matrix[1][1] / -3, matrix[1][2] / -3]
    ]
  },
  {
    id: "r1-minus-r2",
    label: "R1 <- R1 - R2",
    apply: (matrix) => [
      [
        matrix[0][0] - matrix[1][0],
        matrix[0][1] - matrix[1][1],
        matrix[0][2] - matrix[1][2]
      ],
      [...matrix[1]]
    ]
  }
];
