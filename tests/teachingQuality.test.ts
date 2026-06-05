import { describe, expect, it } from "vitest";
import {
  fullCourseLessonBlocks,
  fullCourseQuestions,
  fullCourseWorkedExamples
} from "@/lib/content";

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

  it("gives every lesson an ELI5 explanation with the rendered sections", () => {
    for (const lesson of fullCourseLessonBlocks) {
      expect(lesson.eli5Markdown, lesson.inventoryCode).toBeTruthy();
      // BigIdeaStep renders the "What this means" and "Why this matters"
      // sections of the ELI5 view, so both headings must be present.
      expect(lesson.eli5Markdown, lesson.inventoryCode).toContain("What this means:");
      expect(lesson.eli5Markdown, lesson.inventoryCode).toContain("Why this matters:");
    }
  });

  it("keeps worked examples to literal, unpadded mathematical steps", () => {
    for (const example of fullCourseWorkedExamples) {
      expect(
        example.promptMarkdown.trim().length,
        example.inventoryCode
      ).toBeGreaterThan(0);
      expect(
        example.stepsMarkdown.length,
        example.inventoryCode
      ).toBeGreaterThanOrEqual(1);
      for (const step of example.stepsMarkdown) {
        expect(step.trim().length, `${example.inventoryCode} step`).toBeGreaterThan(0);
      }
      expect(
        example.conclusionMarkdown.trim().length,
        example.inventoryCode
      ).toBeGreaterThan(0);

      for (const phrase of GENERIC_STUDY_SURFACE_PHRASES) {
        expect(
          `${example.promptMarkdown} ${example.stepsMarkdown.join(" ")} ${example.conclusionMarkdown}`,
          `${example.inventoryCode} ${phrase}`
        ).not.toContain(phrase);
      }
    }
  });

  it("gives every question a three-tier hint ladder", () => {
    for (const question of fullCourseQuestions) {
      expect(question.hints.length, question.id).toBe(3);
      for (const hint of question.hints) {
        expect(hint.trim().length, question.id).toBeGreaterThan(0);
      }
    }
  });
});

function wordCount(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}
