import { describe, expect, it } from "vitest";
import { fullCourseLessonBlocks, fullCourseWorkedExamples } from "@/lib/content";

const REQUIRED_BEGINNER_SECTIONS = [
  "What this means:",
  "Why this matters:",
  "How to use it:",
  "Small example to anchor it:",
  "Common trap:",
  "Before you practise:"
];

const GENERIC_STUDY_SURFACE_PHRASES = [
  "This lesson is tied to",
  "exam-ready study unit",
  "Identify the item as a",
  "Use the notes'",
  "chapter method"
];

describe("from-scratch teaching quality", () => {
  it("gives every lesson a beginner-readable explanation scaffold", () => {
    for (const lesson of fullCourseLessonBlocks) {
      for (const section of REQUIRED_BEGINNER_SECTIONS) {
        expect(lesson.bodyMarkdown, `${lesson.inventoryCode} ${section}`).toContain(
          section
        );
      }

      expect(
        wordCount(lesson.bodyMarkdown),
        lesson.inventoryCode
      ).toBeGreaterThanOrEqual(120);

      for (const phrase of GENERIC_STUDY_SURFACE_PHRASES) {
        expect(lesson.bodyMarkdown, `${lesson.inventoryCode} ${phrase}`).not.toContain(
          phrase
        );
      }
    }
  });

  it("keeps worked examples instructional rather than answer-only", () => {
    for (const example of fullCourseWorkedExamples) {
      expect(example.promptMarkdown, example.inventoryCode).toMatch(/^Goal:/);
      expect(
        example.stepsMarkdown.length,
        example.inventoryCode
      ).toBeGreaterThanOrEqual(5);
      expect(example.stepsMarkdown[0], `${example.inventoryCode} first step`).toContain(
        "Read the problem"
      );
      expect(
        example.stepsMarkdown.at(-1),
        `${example.inventoryCode} final step`
      ).toContain("Check the final line");
      expect(
        wordCount(example.stepsMarkdown.join(" ")),
        example.inventoryCode
      ).toBeGreaterThanOrEqual(55);

      for (const phrase of GENERIC_STUDY_SURFACE_PHRASES) {
        expect(
          `${example.promptMarkdown} ${example.stepsMarkdown.join(" ")} ${example.conclusionMarkdown}`,
          `${example.inventoryCode} ${phrase}`
        ).not.toContain(phrase);
      }
    }
  });
});

function wordCount(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}
