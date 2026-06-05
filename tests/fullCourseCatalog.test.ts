import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  fullCourseBossFights,
  fullCourseAnswerHelp,
  fullCourseInventoryEntries,
  fullCourseLatexInputExamples,
  fullCourseLessonBlocks,
  fullCoursePracticeSets,
  fullCourseQuestionGroups,
  fullCourseQuestions,
  fullCourseSubTopics,
  fullCourseTopics,
  fullCourseWidgetChallenges,
  fullCourseWorkedExamples,
  parseContentInventory
} from "@/lib/content";
import { fullCourseSubLessons } from "@/lib/content/courseShellIndex";
import qualityManifest from "@/lib/content/fullCourseQualityManifest.json";
import { validateQuestionAnswer } from "@/lib/math/validation";

describe("full course content catalog", () => {
  it("maps every Stage 0 inventory leaf to canonical teaching records", () => {
    const inventory = readFileSync(join(process.cwd(), "content_inventory.md"), "utf8");
    const parsedInventory = parseContentInventory(inventory);
    const catalogByLeafKey = new Map(
      fullCourseInventoryEntries.map((entry) => [entry.leafKey, entry])
    );
    const lessonIds = new Set(fullCourseLessonBlocks.map((lesson) => lesson.id));
    const exampleIds = new Set(fullCourseWorkedExamples.map((example) => example.id));
    const practiceIds = new Set(
      fullCoursePracticeSets.map((practiceSet) => practiceSet.id)
    );

    expect(parsedInventory).toHaveLength(349);
    expect(fullCourseInventoryEntries).toHaveLength(349);
    expect(fullCourseSubTopics).toHaveLength(349);
    expect(fullCourseLessonBlocks).toHaveLength(349);
    expect(fullCourseWorkedExamples).toHaveLength(349);
    expect(fullCoursePracticeSets).toHaveLength(349);

    for (const [index, leaf] of parsedInventory.entries()) {
      const leafKey = `${leaf.code}#${String(index + 1).padStart(3, "0")}`;
      const catalogEntry = catalogByLeafKey.get(leafKey);

      expect(catalogEntry, leafKey).toBeDefined();
      expect(catalogEntry?.code, leafKey).toBe(leaf.code);
      expect(lessonIds.has(catalogEntry?.lessonBlockId ?? ""), leafKey).toBe(true);
      expect(exampleIds.has(catalogEntry?.workedExampleId ?? ""), leafKey).toBe(true);
      expect(practiceIds.has(catalogEntry?.practiceSetId ?? ""), leafKey).toBe(true);
    }
  });

  it("meets the required priority-based question depth for every leaf", () => {
    const questionIds = new Set(fullCourseQuestions.map((question) => question.id));
    const practiceByCode = new Map(
      fullCoursePracticeSets.map((practiceSet) => [practiceSet.id, practiceSet])
    );

    for (const entry of fullCourseInventoryEntries) {
      const expectedCount = expectedQuestionCount(entry.priority);
      const practiceSet = practiceByCode.get(entry.practiceSetId);

      expect(entry.questionCount, entry.code).toBe(expectedCount);
      expect(practiceSet?.srsEligible, entry.code).toBe(true);
      expect(practiceSet?.questionIds, entry.code).toHaveLength(expectedCount);
      expect(entry.questionIds, entry.code).toHaveLength(expectedCount);
      expect(nonMcqQuestionCount(entry.questionIds), entry.code).toBeGreaterThanOrEqual(
        expectedNonMcqQuestionCount(entry.priority)
      );
      for (const questionId of practiceSet?.questionIds ?? []) {
        expect(questionIds.has(questionId), `${entry.code} ${questionId}`).toBe(true);
      }
    }

    expect(fullCourseQuestions).toHaveLength(1616);
  });

  it("keeps questions JSON-safe, sourced, hinted, solved, tagged, and validatable", async () => {
    const seenIds = new Set<string>();

    for (const question of fullCourseQuestions) {
      expect(seenIds.has(question.id), question.id).toBe(false);
      seenIds.add(question.id);
      expect(question.sourceRefs.length, question.id).toBeGreaterThan(0);
      expect(question.hints.length, question.id).toBe(3);
      expect(question.solutionMarkdown.trim().length, question.id).toBeGreaterThan(0);
      expect(question.tags.length, question.id).toBeGreaterThan(0);
      expect(question.tags, question.id).toContain("exam-style");
      expect(question.tags, question.id).not.toContain("generated-role-recall");
      expect(JSON.parse(JSON.stringify(question))).toEqual(question);

      if (question.validation.kind === "mcq") {
        expect(question.options?.length, question.id).toBeGreaterThanOrEqual(2);
        for (const correctOptionId of question.validation.correctOptionIds) {
          expect(
            question.options?.some((option) => option.id === correctOptionId),
            question.id
          ).toBe(true);
        }
      }

      const outcome = await validateQuestionAnswer(
        question,
        correctSubmittedAnswer(question)
      );
      expect(outcome.correct, question.id).toBe(true);
    }
  });

  it("builds one 10-question boss fight for every examinable chapter", () => {
    const questionsById = new Map(
      fullCourseQuestions.map((question) => [question.id, question])
    );
    const topicIds = new Set(fullCourseTopics.map((topic) => topic.id));

    expect(fullCourseBossFights).toHaveLength(16);
    for (const fight of fullCourseBossFights) {
      expect(fight.questionIds).toHaveLength(10);
      expect(fight.timeLimitSeconds).toBe(600);
      expect(fight.passingScorePercent).toBe(70);
      expect(topicIds.has(fight.topicId), fight.key).toBe(true);
      for (const questionId of fight.questionIds) {
        const question = questionsById.get(questionId);
        expect(question, `${fight.key} ${questionId}`).toBeDefined();
        expect(question?.kind, `${fight.key} ${questionId}`).not.toBe(
          "step-derivation"
        );
        expect(question?.tags, `${fight.key} ${questionId}`).toContain("exam-style");
        expect(question?.tags, `${fight.key} ${questionId}`).not.toContain(
          "generated-role-recall"
        );
      }
    }
  });

  it("exposes product-quality overlays, chapter widgets, and input help", () => {
    expect(fullCourseQuestionGroups).toHaveLength(16);
    expect(fullCourseWidgetChallenges.length).toBeGreaterThanOrEqual(16);
    expect(fullCourseAnswerHelp).toHaveLength(fullCourseQuestions.length);
    expect(fullCourseLatexInputExamples).toHaveLength(10);
    expect(qualityManifest.totals).toMatchObject({
      totalLeaves: 349,
      generatedExamLeaves: 0,
      generatedBossQuestions: 0,
      a1AuthoredLeaves: 33,
      a1AuthoredQuestionLeaves: 33,
      a2AuthoredLeaves: 31,
      a2AuthoredQuestionLeaves: 31,
      a3AuthoredLeaves: 33,
      a3AuthoredQuestionLeaves: 33,
      a4AuthoredLeaves: 22,
      a4AuthoredQuestionLeaves: 22,
      a5AuthoredLeaves: 25,
      a5AuthoredQuestionLeaves: 25,
      c1AuthoredLeaves: 21,
      c1AuthoredQuestionLeaves: 21,
      c2AuthoredLeaves: 22,
      c2AuthoredQuestionLeaves: 22,
      c3AuthoredLeaves: 9,
      c3AuthoredQuestionLeaves: 9,
      c4AuthoredLeaves: 19,
      c4AuthoredQuestionLeaves: 19,
      c5AuthoredLeaves: 24,
      c5AuthoredQuestionLeaves: 24,
      c6AuthoredLeaves: 14,
      c6AuthoredQuestionLeaves: 14,
      c7AuthoredLeaves: 18,
      c7AuthoredQuestionLeaves: 18,
      c8AuthoredLeaves: 32,
      c8AuthoredQuestionLeaves: 32,
      c9AuthoredLeaves: 15,
      c9AuthoredQuestionLeaves: 15,
      c10AuthoredLeaves: 18,
      c10AuthoredQuestionLeaves: 18,
      r1AuthoredLeaves: 13,
      r1AuthoredQuestionLeaves: 13,
      insufficientNonMcqLeaves: 0
    });
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "A1" && entry.authoredOverlay
      )
    ).toHaveLength(33);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "A1" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(33);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "A2" && entry.authoredOverlay
      )
    ).toHaveLength(31);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "A2" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(31);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "A3" && entry.authoredOverlay
      )
    ).toHaveLength(33);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "A3" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(33);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "A4" && entry.authoredOverlay
      )
    ).toHaveLength(22);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "A4" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(22);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "A5" && entry.authoredOverlay
      )
    ).toHaveLength(25);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "A5" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(25);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "C1" && entry.authoredOverlay
      )
    ).toHaveLength(21);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "C1" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(21);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "C2" && entry.authoredOverlay
      )
    ).toHaveLength(22);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "C2" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(22);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "C3" && entry.authoredOverlay
      )
    ).toHaveLength(9);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "C3" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(9);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "C4" && entry.authoredOverlay
      )
    ).toHaveLength(19);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "C4" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(19);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "C5" && entry.authoredOverlay
      )
    ).toHaveLength(24);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "C5" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(24);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "C6" && entry.authoredOverlay
      )
    ).toHaveLength(14);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "C6" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(14);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "C7" && entry.authoredOverlay
      )
    ).toHaveLength(18);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "C7" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(18);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "C8" && entry.authoredOverlay
      )
    ).toHaveLength(32);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "C8" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(32);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "C9" && entry.authoredOverlay
      )
    ).toHaveLength(15);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "C9" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(15);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode === "C10" && entry.authoredOverlay
      )
    ).toHaveLength(18);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode === "C10" &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(18);
    expect(
      qualityManifest.entries.filter(
        (entry) => entry.chapterCode.startsWith("R1") && entry.authoredOverlay
      )
    ).toHaveLength(13);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode.startsWith("R1") &&
          entry.authoredQuestionCount === entry.questionCount
      )
    ).toHaveLength(13);
    expect(
      qualityManifest.entries.filter(
        (entry) =>
          entry.chapterCode !== "A0" &&
          entry.chapterCode !== "C0" &&
          entry.status !== "exam-ready"
      )
    ).toHaveLength(0);
  });

  it("groups every leaf into a 3-tier sub-lesson under its parent chapter", () => {
    expect(fullCourseSubLessons.length).toBeGreaterThan(0);
    expect(new Set(fullCourseSubLessons.map((sub) => sub.chapterCode)).size).toBe(16);

    const lessonBlockIds = new Set(fullCourseLessonBlocks.map((lesson) => lesson.id));
    const coveredLessonBlocks = new Set<string>();

    for (const subLesson of fullCourseSubLessons) {
      expect(subLesson.lessonBlockIds.length, subLesson.code).toBeGreaterThan(0);
      expect(subLesson.summary?.trim().length, subLesson.code).toBeGreaterThan(0);
      expect(subLesson.quickCheckCount, subLesson.code).toBe(
        subLesson.questionIds.length
      );
      for (const lessonBlockId of subLesson.lessonBlockIds) {
        expect(lessonBlockIds.has(lessonBlockId), lessonBlockId).toBe(true);
        expect(coveredLessonBlocks.has(lessonBlockId), lessonBlockId).toBe(false);
        coveredLessonBlocks.add(lessonBlockId);
      }
    }

    expect(coveredLessonBlocks.size).toBe(fullCourseLessonBlocks.length);
  });
});

function expectedQuestionCount(priority: 1 | 2 | 3) {
  switch (priority) {
    case 1:
      return 5;
    case 2:
      return 3;
    case 3:
      return 2;
  }
}

function expectedNonMcqQuestionCount(priority: 1 | 2 | 3) {
  switch (priority) {
    case 1:
      return 3;
    case 2:
      return 2;
    case 3:
      return 1;
  }
}

function nonMcqQuestionCount(questionIds: string[]) {
  const questionsById = new Map(
    fullCourseQuestions.map((question) => [question.id, question])
  );
  return questionIds.filter((questionId) => {
    const question = questionsById.get(questionId);
    return question && question.kind !== "mcq";
  }).length;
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
