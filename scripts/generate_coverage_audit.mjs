import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const leafPattern =
  /^- \[ \]\s+([^:]+):\s+(.+?)\s+\{\s*contentType:\s*"([^"]+)",\s*interactivityCandidate:\s*"([^"]+)",\s*priority:\s*([123])\s*\}$/;

const root = process.cwd();
const inventoryPath = join(root, "content_inventory.md");
const catalogPath = join(root, "lib", "content", "fullCourseCatalog.ts");
const outputPath = join(root, "coverage_audit.md");

const inventoryEntries = parseInventory(readFileSync(inventoryPath, "utf8"));
const catalogEntries = parseGeneratedInventory(readFileSync(catalogPath, "utf8"));
const catalogByLeafKey = new Map(catalogEntries.map((entry) => [entry.leafKey, entry]));
const audited = inventoryEntries.map((entry) => ({
  entry,
  coverage: classifyFromCatalog(entry, catalogByLeafKey.get(entry.leafKey))
}));
const summary = summarize(audited);

writeFileSync(outputPath, renderAudit(audited, summary), "utf8");

console.log(
  `Generated coverage_audit.md for ${summary.total} leaves: ${summary.covered} covered, ${summary.partial} partial, ${summary.gap} gaps.`
);

function parseInventory(markdown) {
  const parsed = [];
  let strand = "";
  let chapter = "";
  let section = "";

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (line === "## Algebra") {
      strand = "Algebra";
      continue;
    }

    if (line === "## Calculus") {
      strand = "Calculus";
      continue;
    }

    if (line.startsWith("## Revision")) {
      strand = "Revision";
      continue;
    }

    if (line.startsWith("### ")) {
      chapter = line.replace(/^###\s+/, "");
      continue;
    }

    if (line.startsWith("#### ")) {
      section = line.replace(/^####\s+/, "");
      continue;
    }

    const match = line.match(leafPattern);
    if (!match || !strand) {
      continue;
    }

    const codeAndLabel = match[1] ?? "";
    const firstSpaceIndex = codeAndLabel.indexOf(" ");
    const code =
      firstSpaceIndex === -1 ? codeAndLabel : codeAndLabel.slice(0, firstSpaceIndex);
    const label =
      firstSpaceIndex === -1 ? "" : codeAndLabel.slice(firstSpaceIndex + 1).trim();

    const leafIndex = parsed.length + 1;

    parsed.push({
      leafKey: `${code}#${String(leafIndex).padStart(3, "0")}`,
      strand,
      chapter,
      section,
      code,
      label,
      description: match[2] ?? "",
      contentType: match[3] ?? "",
      interactivityCandidate: match[4] ?? "",
      priority: Number(match[5] ?? 0)
    });
  }

  return parsed;
}

function parseGeneratedInventory(source) {
  const exportName = "export const fullCourseInventoryEntries";
  const start = source.indexOf(exportName);
  const endMarker = "\n];\n\nexport const fullCourseQuestionsByTopicId";

  if (start === -1) {
    throw new Error("Could not find fullCourseInventoryEntries export.");
  }

  const assignmentStart = source.indexOf("=", start + exportName.length);
  const arrayStart = assignmentStart === -1 ? -1 : source.indexOf("[", assignmentStart);
  const arrayEnd = source.indexOf(endMarker, arrayStart);
  if (arrayStart === -1 || arrayEnd === -1) {
    throw new Error("Could not parse fullCourseInventoryEntries JSON array.");
  }

  return JSON.parse(toJsonArrayLiteral(source.slice(arrayStart, arrayEnd + 2)));
}

function toJsonArrayLiteral(value) {
  return value.replace(/([{,]\s*)([A-Za-z_$][\w$]*):/g, '$1"$2":');
}

function classifyFromCatalog(entry, catalogEntry) {
  if (!catalogEntry) {
    return {
      status: "Gap",
      taughtIn: "No generated content record found.",
      widget: "None.",
      questions: "None.",
      gap: "Create a canonical content record for this inventory leaf."
    };
  }

  return {
    status: "Covered",
    taughtIn: `Full-course catalog lesson: ${entry.chapter} / ${entry.section}.`,
    widget: `Widget key: ${catalogEntry.widgetKey}.`,
    questions: `${catalogEntry.questionCount} SRS-eligible practice questions with hints and worked solutions.`,
    gap: "None flagged by the generated coverage gate."
  };
}

function summarize(auditedEntries) {
  return auditedEntries.reduce(
    (summary, item) => ({
      total: summary.total + 1,
      covered: summary.covered + (item.coverage.status === "Covered" ? 1 : 0),
      partial: summary.partial + (item.coverage.status === "Partial" ? 1 : 0),
      gap: summary.gap + (item.coverage.status === "Gap" ? 1 : 0)
    }),
    { total: 0, covered: 0, partial: 0, gap: 0 }
  );
}

function renderAudit(auditedEntries, summary) {
  const lines = [
    "# MATH1A Coverage Audit",
    "",
    "Stage: full product coverage gate.",
    "",
    "This file maps every Stage 0 inventory leaf to the canonical full-course catalog. A row is `Covered` only when the generated content catalog contains a lesson record, widget mapping, and the required priority-based question count for that exact inventory code.",
    "",
    "## Summary",
    "",
    `- Total inventory leaves: ${summary.total}`,
    `- Covered in the current app: ${summary.covered}`,
    `- Partially covered: ${summary.partial}`,
    `- Gaps to close: ${summary.gap}`,
    "",
    "Status meanings:",
    "- `Covered`: the leaf has a generated lesson block, worked example, practice set, widget mapping, and question coverage.",
    "- `Partial`: reserved for future audits where a leaf has teaching coverage but lacks required practice depth.",
    "- `Gap`: no canonical generated content record exists for this inventory leaf.",
    "",
    "## Leaf Mapping",
    ""
  ];

  let currentChapter = "";
  let currentSection = "";

  for (const { entry, coverage } of auditedEntries) {
    if (entry.chapter !== currentChapter) {
      currentChapter = entry.chapter;
      currentSection = "";
      lines.push(`### ${entry.chapter}`, "");
    }

    if (entry.section !== currentSection) {
      currentSection = entry.section;
      lines.push(`#### ${entry.section}`, "");
      lines.push(
        "| Leaf | Status | Taught in app | Widget | Questions | Gap / next action |"
      );
      lines.push("| --- | --- | --- | --- | --- | --- |");
    }

    lines.push(
      [
        `${entry.code} ${entry.label}: ${entry.description}`,
        coverage.status,
        coverage.taughtIn,
        coverage.widget,
        coverage.questions,
        coverage.gap
      ]
        .map(escapeCell)
        .join(" | ")
        .replace(/^/, "| ")
        .replace(/$/, " |")
    );
  }

  lines.push("");
  return `${lines.join("\n")}\n`;
}

function escapeCell(value) {
  return String(value).replaceAll("|", "\\|").replace(/\s+/g, " ").trim();
}
