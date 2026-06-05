"use client";

import {
  roundTo,
  type Matrix2x2,
  type Point2D,
  type Vector3D
} from "@/lib/widgets/calculations";

export function VectorBoard({
  points
}: {
  points: { label: string; point: Vector3D }[];
}) {
  return (
    <div className="rounded-md border border-border bg-white p-3">
      <svg
        aria-label="Vector geometry sketch"
        className="h-72 w-full"
        role="img"
        viewBox="0 0 320 240"
      >
        <line stroke="#d4d4d8" x1="20" x2="300" y1="200" y2="200" />
        <line stroke="#d4d4d8" x1="80" x2="80" y1="20" y2="220" />
        <polygon
          fill="#d9f2ee"
          points="120,165 245,145 205,75 80,95"
          stroke="#1d6f69"
          strokeWidth="2"
        />
        {points.map(({ label, point }) => {
          const x = 80 + point.x * 32 + point.y * 10;
          const y = 200 - point.z * 34 - point.y * 16;
          return (
            <g key={label}>
              <line stroke="#0f172a" strokeWidth="2" x1="80" x2={x} y1="200" y2={y} />
              <circle cx={x} cy={y} fill="#d9480f" r="5" />
              <text fill="#0f172a" fontSize="12" x={x + 7} y={y - 7}>
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ArgandBoard({ points, radius }: { points: Point2D[]; radius: number }) {
  const scale = 70 / radius;
  return (
    <div className="rounded-md border border-border bg-white p-3">
      <svg
        aria-label="Argand roots sketch"
        className="h-72 w-full"
        role="img"
        viewBox="0 0 260 260"
      >
        <line stroke="#d4d4d8" x1="20" x2="240" y1="130" y2="130" />
        <line stroke="#d4d4d8" x1="130" x2="130" y1="20" y2="240" />
        <circle
          cx="130"
          cy="130"
          fill="none"
          r="70"
          stroke="#1d6f69"
          strokeDasharray="4 4"
        />
        {points.map((point, index) => (
          <circle
            cx={130 + point.x * scale}
            cy={130 - point.y * scale}
            fill="#d9480f"
            key={`${roundTo(point.x)}-${roundTo(point.y)}-${index}`}
            r="5"
          />
        ))}
      </svg>
    </div>
  );
}

export function MatrixAreaSketch({ matrix }: { matrix: Matrix2x2 }) {
  const points = [
    { x: 0, y: 0 },
    { x: matrix.a, y: matrix.c },
    { x: matrix.a + matrix.b, y: matrix.c + matrix.d },
    { x: matrix.b, y: matrix.d }
  ];
  const path = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${150 + point.x * 22} ${145 - point.y * 22}`
    )
    .join(" ");

  return (
    <div className="rounded-md border border-border bg-white p-3">
      <svg
        aria-label="Transformed unit square area"
        className="h-72 w-full"
        role="img"
        viewBox="0 0 300 260"
      >
        <line stroke="#d4d4d8" x1="20" x2="280" y1="145" y2="145" />
        <line stroke="#d4d4d8" x1="150" x2="150" y1="20" y2="240" />
        <path d={`${path} Z`} fill="#d9f2ee" stroke="#1d6f69" strokeWidth="2" />
      </svg>
    </div>
  );
}
