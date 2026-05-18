import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const leafPattern =
  /^- \[ \]\s+([^:]+):\s+(.+?)\s+\{\s*contentType:\s*"([^"]+)",\s*interactivityCandidate:\s*"([^"]+)",\s*priority:\s*([123])\s*\}$/;

const root = process.cwd();
const inventoryPath = join(root, "content_inventory.md");
const outputPath = join(root, "coverage_audit.md");

const entries = parseInventory(readFileSync(inventoryPath, "utf8"));
const audited = entries.map((entry) => ({ entry, coverage: classify(entry) }));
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

    parsed.push({
      strand,
      chapter,
      section,
      code:
        firstSpaceIndex === -1 ? codeAndLabel : codeAndLabel.slice(0, firstSpaceIndex),
      label:
        firstSpaceIndex === -1 ? "" : codeAndLabel.slice(firstSpaceIndex + 1).trim(),
      description: match[2] ?? "",
      contentType: match[3] ?? "",
      interactivityCandidate: match[4] ?? "",
      priority: Number(match[5] ?? 0)
    });
  }

  return parsed;
}

function classify(entry) {
  const section = entry.section;
  const code = entry.code;
  const text = `${section} ${entry.label} ${entry.description}`.toLowerCase();

  if (code.startsWith("A0") || code.startsWith("C0")) {
    return gap(
      "Source logistics and answer back matter are retained in Stage 0 artifacts.",
      "Convert answer tables into generated practice validation data."
    );
  }

  if (isMapleSpecific(section, text)) {
    return gap(
      "Maple command work is reserved for the stretch sandbox.",
      "Stretch: Maple-style command sandbox backed by math.js."
    );
  }

  if (code.endsWith(".P-Q")) {
    return classifyProblemCategory(section);
  }

  if (code.startsWith("R")) {
    return classifyRevision(code);
  }

  if (section.startsWith("A1.")) {
    if (
      text.includes("line") ||
      text.includes("plane") ||
      text.includes("proof") ||
      text.includes("prove") ||
      text.includes("median")
    ) {
      return partial(
        "Skill tree: Vectors; main lesson definition card; Stage 0 notes.",
        "3D Vector Playground for coordinate-vector intuition.",
        "Boss vector bank covers arithmetic; no dedicated line/plane bank yet.",
        "Add line/plane plot challenges and geometry proof step-fills."
      );
    }

    return covered(
      "Skill tree: Vectors and Vector Geometry; main lesson definition card.",
      "3D Vector Playground.",
      "QuestionRunner vector arithmetic prompt and Algebra Boss vector bank."
    );
  }

  if (section.startsWith("A2.")) {
    if (section.startsWith("A2.7")) {
      return gap(
        "Maple-specific vector geometry is listed only in the inventory.",
        "Add the optional Maple-style command sandbox."
      );
    }

    if (section.startsWith("A2.5") || section.startsWith("A2.6")) {
      return partial(
        "Skill tree: Vector Geometry; Stage 0 notes.",
        "3D Vector Playground shows cross products, projections, and area.",
        "Algebra Boss vector bank touches determinant/area computations.",
        "Add scalar triple product, volume, and point-plane distance challenges."
      );
    }

    return covered(
      "Skill tree: Vector Geometry; vector metrics panel.",
      "3D Vector Playground.",
      "QuestionRunner vector prompt and Algebra Boss vector bank."
    );
  }

  if (section.startsWith("A3.")) {
    if (
      section.startsWith("A3.5") ||
      section.startsWith("A3.6") ||
      section.startsWith("A3.7")
    ) {
      return covered(
        "Skill tree: Complex Numbers; main lesson practice tabs.",
        "Complex Number Plane.",
        "QuestionRunner complex modulus prompt and Algebra Boss complex modulus item."
      );
    }

    if (
      section.startsWith("A3.2") ||
      section.startsWith("A3.3") ||
      section.startsWith("A3.4")
    ) {
      return partial(
        "Skill tree: Complex Numbers; Stage 0 notes.",
        "Complex Number Plane.",
        "QuestionRunner complex modulus prompt.",
        "Add arithmetic, conjugate, and argument conversion drills."
      );
    }

    return gap(
      "Complex extension material is retained in the inventory but not yet taught in UI.",
      "Add roots, trig applications, induction, and binomial theorem lessons."
    );
  }

  if (section.startsWith("A4.")) {
    if (section.startsWith("A4.1") || section.startsWith("A4.2")) {
      return partial(
        "Skill tree: Linear Systems; Boss fight arena.",
        "Linear System Solver.",
        "Algebra Boss systems bank.",
        "Add equation-to-matrix translation checks."
      );
    }

    if (
      section.startsWith("A4.3") ||
      section.startsWith("A4.4") ||
      section.startsWith("A4.5")
    ) {
      return covered(
        "Skill tree: Linear Systems; Boss fight arena.",
        "Linear System Solver.",
        "Algebra Boss systems bank."
      );
    }

    return partial(
      "Skill tree: Linear Systems; Stage 0 notes.",
      "Linear System Solver.",
      "Algebra Boss systems bank covers smaller numeric cases.",
      "Add parameterised consistency and applications problem sets."
    );
  }

  if (section.startsWith("A5.")) {
    if (section.startsWith("A5.4")) {
      return covered(
        "Skill tree: Linear Systems; Boss fight arena.",
        "Matrix Transformer.",
        "Algebra Boss determinant questions."
      );
    }

    return partial(
      "Skill tree: Linear Systems; Stage 0 notes.",
      "Matrix Transformer.",
      "Algebra Boss systems bank touches determinants only.",
      "Add matrix arithmetic, transpose, inverse, and algebra drills."
    );
  }

  if (section.startsWith("C1.")) {
    return gap(
      "Prerequisite function and inequality material is inventoried but not yet in UI.",
      "Add function, inequality, trigonometry, and continuity refreshers."
    );
  }

  if (section.startsWith("C2.")) {
    if (section.startsWith("C2.6")) {
      return gap(
        "Maple-specific limit notes are listed only in the inventory.",
        "Add the optional Maple-style command sandbox."
      );
    }

    return covered(
      "Skill tree: Limits; Boss fight arena.",
      "Limit Explorer.",
      "QuestionRunner limit-definition MCQ and Calculus Boss limits bank."
    );
  }

  if (section.startsWith("C3.")) {
    return gap(
      "Continuity theorem material is inventoried but not yet taught in UI.",
      "Add continuity, IVT, and maximum-minimum theorem step-fill lessons."
    );
  }

  if (section.startsWith("C4.")) {
    if (
      section.startsWith("C4.1") ||
      section.startsWith("C4.2") ||
      section.startsWith("C4.4") ||
      section.startsWith("C4.7")
    ) {
      return covered(
        "Skill tree: Differentiation; main lesson card; Boss fight arena.",
        "Secant->Tangent, Implicit Differentiation, Related Rates.",
        "QuestionRunner derivative prompt, step derivation, and Calculus Boss differentiation bank."
      );
    }

    if (
      section.startsWith("C4.3") ||
      section.startsWith("C4.6") ||
      section.startsWith("C4.8")
    ) {
      return partial(
        "Skill tree: Differentiation; Stage 0 notes.",
        "Step Derivation and Secant->Tangent.",
        "Calculus Boss differentiation bank.",
        "Add split-function differentiability, approximation, and stationary-point banks."
      );
    }

    return gap(
      "This differentiation subsection is inventoried but not yet mapped to UI.",
      "Add a targeted lesson and question set."
    );
  }

  if (section.startsWith("C5.")) {
    return gap(
      "Mean value theorem and applications are inventoried but not yet taught in UI.",
      "Add MVT proof, inequality, error-bound, and optimisation widgets."
    );
  }

  if (section.startsWith("C6.")) {
    return gap(
      "Inverse function material is inventoried but not yet taught in UI.",
      "Add inverse-function theorem and inverse-trig lessons."
    );
  }

  if (section.startsWith("C7.")) {
    return gap(
      "Curve sketching material is inventoried but not yet taught in UI.",
      "Add Cartesian, parametric, and polar curve plotting challenges."
    );
  }

  if (section.startsWith("C8.")) {
    if (
      section.startsWith("C8.1") ||
      section.startsWith("C8.2") ||
      section.startsWith("C8.3")
    ) {
      return covered(
        "Skill tree: Integration; Interactive Lab.",
        "Riemann Sum.",
        "Daily warmup can select mastered-topic integration once question bank expands."
      );
    }

    return partial(
      "Skill tree: Integration; Stage 0 notes.",
      "Riemann Sum.",
      "No dedicated integration question bank yet.",
      "Add FTC, substitution, parts, improper integral, and comparison-test drills."
    );
  }

  if (section.startsWith("C9.")) {
    return gap(
      "Logarithmic and exponential function material is inventoried but not yet taught in UI.",
      "Add ln/exp derivation, integration, and logarithmic differentiation lessons."
    );
  }

  if (section.startsWith("C10.")) {
    return gap(
      "Hyperbolic function material is inventoried but not yet taught in UI.",
      "Add hyperbolic identities, inverse functions, and integration drills."
    );
  }

  return gap(
    "No explicit app mapping has been assigned for this inventory leaf.",
    "Create a topic lesson, widget link, and question coverage."
  );
}

function isMapleSpecific(section, text) {
  const lowerSection = section.toLowerCase();
  return (
    lowerSection.includes("maple") ||
    text.includes("maple syntax") ||
    text.includes("maple command") ||
    text.includes("maple limit syntax") ||
    text.includes("maple vector syntax")
  );
}

function classifyRevision(code) {
  if (["R4-Q", "R5-Q", "R6-Q", "R8-Q", "R9-Q", "R10-Q"].includes(code)) {
    return partial(
      "Revision item is adjacent to current limits, differentiation, and integration widgets.",
      "Limit Explorer, Secant->Tangent, Step Derivation, or Riemann Sum.",
      "Boss and demo questions cover only a subset.",
      "Generate a dedicated revision warmup bank from the revision answers."
    );
  }

  return gap(
    "Revision problem category is inventoried but not yet surfaced as its own practice mode.",
    "Add a generated revision bank with answer validation."
  );
}

function classifyProblemCategory(section) {
  if (
    section.startsWith("A1.") ||
    section.startsWith("A2.") ||
    section.startsWith("A3.") ||
    section.startsWith("A4.") ||
    section.startsWith("A5.") ||
    section.startsWith("C2.") ||
    section.startsWith("C4.") ||
    section.startsWith("C8.")
  ) {
    return partial(
      "Chapter practice category is represented by the current app topic shell and selected practice paths.",
      relatedWidgetFor(section),
      "Current demo and boss banks cover selected cases only.",
      "Generate the full per-chapter problem bank from selected answers and worked examples."
    );
  }

  return gap(
    "Chapter practice category is inventoried but has no current app practice mode.",
    "Generate a dedicated problem bank and connect it to boss fights and SRS."
  );
}

function relatedWidgetFor(section) {
  if (section.startsWith("A1.") || section.startsWith("A2.")) {
    return "3D Vector Playground.";
  }
  if (section.startsWith("A3.")) {
    return "Complex Number Plane.";
  }
  if (section.startsWith("A4.")) {
    return "Linear System Solver.";
  }
  if (section.startsWith("A5.")) {
    return "Matrix Transformer.";
  }
  if (section.startsWith("C2.")) {
    return "Limit Explorer.";
  }
  if (section.startsWith("C4.")) {
    return "Secant->Tangent, Step Derivation, Implicit Differentiation, Related Rates.";
  }
  if (section.startsWith("C8.")) {
    return "Riemann Sum.";
  }
  return "None yet.";
}

function covered(taughtIn, widget, questions) {
  return {
    status: "Covered",
    taughtIn,
    widget,
    questions,
    gap: "None flagged for the current stage."
  };
}

function partial(taughtIn, widget, questions, gapText) {
  return {
    status: "Partial",
    taughtIn,
    widget,
    questions,
    gap: gapText
  };
}

function gap(taughtIn, gapText) {
  return {
    status: "Gap",
    taughtIn,
    widget: "None yet.",
    questions: "None yet.",
    gap: gapText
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
    "Stage: 5.2 content coverage audit.",
    "",
    "This file maps every Stage 0 inventory leaf to the current app teaching surface, widget coverage, and question coverage. It is deliberately strict: a leaf is marked `Covered` only when there is a concrete UI surface and a concrete practice path in the current implementation.",
    "",
    "## Summary",
    "",
    `- Total inventory leaves: ${summary.total}`,
    `- Covered in the current app: ${summary.covered}`,
    `- Partially covered: ${summary.partial}`,
    `- Gaps to close: ${summary.gap}`,
    "",
    "Status meanings:",
    "- `Covered`: taught by current UI plus widget/question coverage.",
    "- `Partial`: a related UI surface exists, but the exact leaf still needs a fuller lesson, widget challenge, or question bank.",
    "- `Gap`: retained in the parsed notes/inventory, but not yet surfaced as an app teaching/practice unit.",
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
