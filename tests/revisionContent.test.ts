import { describe, expect, it } from "vitest";
import { COURSE_WIDGET_DEFINITIONS } from "@/components/widgets";
import {
  fullCourseLessonBlocks,
  fullCourseQuestions,
  fullCourseWorkedExamples
} from "@/lib/content";
import { validateQuestionAnswer } from "@/lib/math/validation";

const REVISION_WIDGET_BY_CODE = {
  "R1-Q": "revision-inequality-simulator",
  "R2-Q": "revision-trig-simulator",
  "R3-Q": "revision-functions-simulator",
  "R4-Q": "revision-rational-limit-simulator",
  "R5-Q": "revision-differentiation-simulator",
  "R6-Q": "revision-tangent-normal-simulator",
  "R7-Q": "revision-stationary-points-simulator",
  "R8-Q": "revision-integration-simulator",
  "R9-Q": "revision-substitution-simulator",
  "R10-Q": "revision-area-volume-simulator",
  "R11-Q": "revision-logarithms-simulator",
  "R12-Q": "revision-remainder-theorem-simulator",
  "R13-Q": "revision-binomial-theorem-simulator"
} as const;

const REVISION_BODY_TERMS: Record<RevisionCode, string[]> = {
  "R1-Q": ["distance", "sign chart", "endpoints"],
  "R2-Q": ["unit circle", "reference triangle", "exact"],
  "R3-Q": ["domain", "composition", "output"],
  "R4-Q": ["removable", "factor", "hole"],
  "R5-Q": ["product rule", "chain rule", "rate of change"],
  "R6-Q": ["tangent", "normal", "point-slope"],
  "R7-Q": ["stationary", "sign chart", "maximum"],
  "R8-Q": ["constant", "antiderivative", "point"],
  "R9-Q": ["substitution", "differential", "substitute back"],
  "R10-Q": ["area", "volume", "axis"],
  "R11-Q": ["logarithm", "one-to-one", "positive"],
  "R12-Q": ["remainder theorem", "factor", "evaluate"],
  "R13-Q": ["binomial", "pascal", "coefficient"]
};

type RevisionCode = keyof typeof REVISION_WIDGET_BY_CODE;

describe("revision tab content", () => {
  it("uses one bespoke custom simulator per revision lesson", () => {
    const widgets = new Set<string>();

    for (const code of revisionCodes()) {
      const lesson = lessonFor(code);
      const expectedWidget = REVISION_WIDGET_BY_CODE[code];

      expect(lesson?.widgetKey, code).toBe(expectedWidget);
      expect(widgets.has(expectedWidget), code).toBe(false);
      widgets.add(expectedWidget);

      const definition =
        COURSE_WIDGET_DEFINITIONS[
          expectedWidget as keyof typeof COURSE_WIDGET_DEFINITIONS
        ];
      expect(definition?.kind, expectedWidget).toBe("bespoke");
      expect(definition?.strand, expectedWidget).toBe("Revision");
    }
  });

  it("keeps every revision explanation first-time learner friendly and topic-specific", () => {
    for (const code of revisionCodes()) {
      const lesson = lessonFor(code);
      expect(lesson, code).toBeDefined();
      if (!lesson) continue;

      expect(lesson.priorKnowledgeMarkdown, code).toBeUndefined();

      for (const heading of [
        "What this means:",
        "Why this matters:",
        "How to use it:",
        "Small example to anchor it:",
        "Common trap:",
        "Before you practise:"
      ]) {
        expect(lesson.bodyMarkdown, `${code} ${heading}`).toContain(heading);
      }

      const lowerBody = lesson.bodyMarkdown.toLowerCase();
      for (const term of REVISION_BODY_TERMS[code]) {
        expect(lowerBody, `${code} ${term}`).toContain(term);
      }

      expect(lesson.bodyMarkdown, code).not.toContain(
        "Revision problems train topic recognition under exam conditions"
      );
    }
  });

  it("keeps the R1.1 inequality explanation beginner-readable", () => {
    const lesson = lessonFor("R1-Q");
    expect(lesson).toBeDefined();
    if (!lesson) return;

    expect(lesson.bodyMarkdown).toContain("Start with the number line.");
    expect(lesson.bodyMarkdown).toContain("boundary points -> split -> test -> keep");
    expect(lesson.bodyMarkdown).toContain("Absolute value means distance.");
    expect(lesson.bodyMarkdown).not.toContain("**sign chart**");
  });

  it("provides a longer simplified explanation for the ELI5 toggle", () => {
    for (const code of revisionCodes()) {
      const lesson = lessonFor(code);
      expect(lesson, code).toBeDefined();
      if (!lesson) continue;

      expect(lesson.eli5Markdown, code).toBeDefined();
      expect(lesson.eli5Markdown, code).toContain("What this means:");
      expect(lesson.eli5Markdown, code).toContain("Why this matters:");
      expect(lesson.eli5Markdown, code).toContain("How to use it:");
      expect(wordCount(lesson.eli5Markdown ?? ""), code).toBeGreaterThanOrEqual(170);
      expect(lesson.eli5Markdown, code).not.toContain(
        "Revision problems train topic recognition under exam conditions"
      );
    }
  });

  it("provides thorough revision walkthroughs instead of terse three-step answers", () => {
    for (const code of revisionCodes()) {
      const example = fullCourseWorkedExamples.find(
        (candidate) => candidate.inventoryCode === code
      );

      expect(example, code).toBeDefined();
      expect(example?.stepsMarkdown.length, code).toBeGreaterThanOrEqual(6);
      expect(example?.stepsMarkdown.join(" "), code).not.toContain(
        "Classify the revision problem first"
      );
    }
  });

  it("keeps every revision quick-check hinted, validated, and tied to the lesson", async () => {
    const questionById = new Map(
      fullCourseQuestions.map((question) => [question.id, question])
    );
    const badHintSnippets = [
      "which core skill",
      "region sketch",
      "Set up that skill's standard move"
    ];

    for (const code of revisionCodes()) {
      const lesson = lessonFor(code);
      expect(lesson, code).toBeDefined();
      if (!lesson) continue;

      expect(lesson.questionIds.length, code).toBeGreaterThanOrEqual(2);

      for (const questionId of lesson.questionIds) {
        const question = questionById.get(questionId);
        expect(question, `${code} ${questionId}`).toBeDefined();
        if (!question) continue;

        expect(question.hints, `${code} ${questionId}`).toHaveLength(3);
        for (const badSnippet of badHintSnippets) {
          expect(question.hints.join(" "), `${code} ${questionId}`).not.toContain(
            badSnippet
          );
        }

        const outcome = await validateQuestionAnswer(
          question,
          correctSubmittedAnswer(question)
        );
        expect(outcome.correct, `${code} ${questionId}`).toBe(true);
      }
    }
  });
});

function revisionCodes() {
  return Object.keys(REVISION_WIDGET_BY_CODE) as RevisionCode[];
}

function lessonFor(code: RevisionCode) {
  return fullCourseLessonBlocks.find((lesson) => lesson.inventoryCode === code);
}

function wordCount(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

function correctSubmittedAnswer(question: (typeof fullCourseQuestions)[number]) {
  switch (question.validation.kind) {
    case "mcq":
      return question.validation.correctOptionIds[0] ?? "";
    case "numeric":
      return String(question.validation.expected);
    case "latex":
      return question.validation.acceptedLatex[0] ?? "";
    case "vector":
      return question.validation.expected.join(", ");
    case "matrix":
      return question.validation.expected.map((row) => row.join(", ")).join("; ");
    case "step-derivation":
      return Object.fromEntries(
        question.validation.steps.map((step) => [step.id, step.acceptedLatex[0] ?? ""])
      );
  }
}
