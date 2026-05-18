import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parseContentInventory, summarizeContentInventory } from "@/lib/content";

describe("content inventory parser", () => {
  it("parses tagged leaf entries with hierarchy and metadata", () => {
    const markdown = [
      "# Inventory",
      "## Algebra",
      "### A1. Introduction to Vectors",
      "#### A1.1 Vector quantities",
      '- [ ] A1.1-D Definitions: zero vector; vector equality. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }'
    ].join("\n");

    expect(parseContentInventory(markdown)).toEqual([
      {
        strand: "Algebra",
        chapter: "A1. Introduction to Vectors",
        section: "A1.1 Vector quantities",
        code: "A1.1-D",
        label: "Definitions",
        description: "zero vector; vector equality.",
        contentType: "definition",
        interactivityCandidate: "drag",
        priority: 1,
        rawLine:
          '- [ ] A1.1-D Definitions: zero vector; vector equality. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }'
      }
    ]);
  });

  it("summarises the full Stage 0 inventory without dropping leaf nodes", () => {
    const inventory = readFileSync(join(process.cwd(), "content_inventory.md"), "utf8");
    const entries = parseContentInventory(inventory);
    const summary = summarizeContentInventory(entries);

    expect(summary.total).toBe(357);
    expect(summary.byStrand.Algebra).toBeGreaterThan(100);
    expect(summary.byStrand.Calculus).toBeGreaterThan(150);
    expect(summary.byStrand.Revision).toBe(14);
    expect(summary.byContentType.definition).toBeGreaterThan(80);
    expect(summary.byInteractivity["step-fill"]).toBeGreaterThan(40);
    expect(summary.byPriority[1]).toBeGreaterThan(150);
  });
});
