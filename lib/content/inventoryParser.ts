import type { ContentType, Difficulty, InteractivityCandidate } from "./types";

export interface ContentInventoryEntry {
  strand: "Algebra" | "Calculus" | "Revision";
  chapter: string;
  section: string;
  code: string;
  label: string;
  description: string;
  contentType: ContentType;
  interactivityCandidate: InteractivityCandidate;
  priority: Difficulty;
  rawLine: string;
}

export interface ContentInventorySummary {
  total: number;
  byStrand: Record<ContentInventoryEntry["strand"], number>;
  byContentType: Record<ContentType, number>;
  byInteractivity: Record<InteractivityCandidate, number>;
  byPriority: Record<Difficulty, number>;
}

const leafPattern =
  /^- \[ \]\s+([^:]+):\s+(.+?)\s+\{\s*contentType:\s*"([^"]+)",\s*interactivityCandidate:\s*"([^"]+)",\s*priority:\s*([123])\s*\}$/;

export function parseContentInventory(markdown: string): ContentInventoryEntry[] {
  const entries: ContentInventoryEntry[] = [];
  let strand: ContentInventoryEntry["strand"] | undefined;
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

    entries.push({
      strand,
      chapter,
      section,
      code,
      label,
      description: match[2] ?? "",
      contentType: match[3] as ContentType,
      interactivityCandidate: match[4] as InteractivityCandidate,
      priority: Number(match[5]) as Difficulty,
      rawLine: line
    });
  }

  return entries;
}

export function summarizeContentInventory(
  entries: ContentInventoryEntry[]
): ContentInventorySummary {
  return entries.reduce<ContentInventorySummary>(
    (summary, entry) => ({
      total: summary.total + 1,
      byStrand: increment(summary.byStrand, entry.strand),
      byContentType: increment(summary.byContentType, entry.contentType),
      byInteractivity: increment(summary.byInteractivity, entry.interactivityCandidate),
      byPriority: increment(summary.byPriority, entry.priority)
    }),
    {
      total: 0,
      byStrand: { Algebra: 0, Calculus: 0, Revision: 0 },
      byContentType: {
        application: 0,
        computation: 0,
        definition: 0,
        proof: 0,
        theorem: 0
      },
      byInteractivity: {
        compute: 0,
        drag: 0,
        match: 0,
        none: 0,
        plot: 0,
        "step-fill": 0
      },
      byPriority: { 1: 0, 2: 0, 3: 0 }
    }
  );
}

function increment<Key extends string | number>(
  record: Record<Key, number>,
  key: Key
): Record<Key, number> {
  return {
    ...record,
    [key]: record[key] + 1
  };
}
