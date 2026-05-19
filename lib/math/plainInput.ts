import type { JsonValue } from "@/lib/content";

export const MAPLE_STYLE_INPUT_NAME = "Maple-style input";

export const MAPLE_STYLE_INPUT_DESCRIPTION =
  "Use calculator-style syntax: x^4, (x+1)/(2), sqrt(9), exp(4), sin(x), vectors as <1,2>, and matrices as <<1,3>|<1,2>>.";

export function mathInputToLatexPreview(input: string) {
  const trimmed = input.trim();
  if (trimmed.length === 0) {
    return "";
  }

  const matrix = parseMapleMatrixInput(trimmed);
  if (matrix) {
    return `\\begin{pmatrix}${matrix
      .map((row) => row.map(escapeLatexText).join("&"))
      .join("\\\\")}\\end{pmatrix}`;
  }

  const vector = parseAngleVectorInput(trimmed);
  if (vector) {
    return `\\begin{pmatrix}${vector.map(escapeLatexText).join("\\\\")}\\end{pmatrix}`;
  }

  return plainExpressionToLatex(trimmed);
}

export function vectorToMapleInput(value: number[]) {
  return `<${value.join(",")}>`;
}

export function matrixToMapleInput(value: number[][]) {
  if (value.length === 0) {
    return "<<>>";
  }

  const columnCount = Math.max(...value.map((row) => row.length));
  const columns = Array.from({ length: columnCount }, (_, columnIndex) => {
    const column = value.map((row) => row[columnIndex] ?? 0);
    return vectorToMapleInput(column);
  });

  return `<${columns.join("|")}>`;
}

export function answerToPlainInput(value: JsonValue) {
  if (Array.isArray(value)) {
    if (value.every((entry) => typeof entry === "number")) {
      return vectorToMapleInput(value);
    }

    if (
      value.every(
        (row) => Array.isArray(row) && row.every((entry) => typeof entry === "number")
      )
    ) {
      return matrixToMapleInput(value as number[][]);
    }
  }

  return typeof value === "string" ? value : String(value ?? "");
}

function plainExpressionToLatex(input: string) {
  return input
    .replace(/\bpi\b/g, "\\pi")
    .replace(/\binfinity\b|\binfty\b|\binf\b/g, "\\infty")
    .replace(/<=/g, "\\le ")
    .replace(/>=/g, "\\ge ")
    .replace(/!=/g, "\\ne ")
    .replace(/\*/g, "\\cdot ")
    .replace(/\bexp\(([^()]+)\)/g, "e^{$1}")
    .replace(/\bsqrt\(([^()]+)\)/g, "\\sqrt{$1}")
    .replace(/\b(sin|cos|tan|sec|csc|cot|ln|log|sinh|cosh|tanh)\(/g, "\\$1(");
}

export function parseAngleVectorInput(value: string): string[] | null {
  const trimmed = value.trim();
  if (!/^<[^<>|]+>$/.test(trimmed)) {
    return null;
  }

  const entries = trimmed
    .slice(1, -1)
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

  return entries.length > 0 ? entries : null;
}

export function parseMapleMatrixInput(value: string): string[][] | null {
  const trimmed = value.trim();
  if (!/^<<[\s\S]+>>$/.test(trimmed) || !trimmed.includes("|")) {
    return null;
  }

  const inner = trimmed.slice(1, -1);
  const columns = inner
    .split("|")
    .map((column) => parseAngleVectorInput(column.trim()))
    .filter((column): column is string[] => column !== null);

  if (columns.length === 0 || columns.length !== inner.split("|").length) {
    return null;
  }

  const rowCount = columns[0]?.length ?? 0;
  if (rowCount === 0 || columns.some((column) => column.length !== rowCount)) {
    return null;
  }

  return Array.from({ length: rowCount }, (_, rowIndex) =>
    columns.map((column) => column[rowIndex] ?? "")
  );
}

function escapeLatexText(value: string | number) {
  return String(value).replace(/_/g, "\\_");
}
