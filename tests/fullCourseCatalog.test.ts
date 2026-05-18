import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  fullCourseBossFights,
  fullCourseInventoryEntries,
  fullCourseLessonBlocks,
  fullCoursePracticeSets,
  fullCourseQuestions,
  fullCourseSubTopics,
  fullCourseTopics,
  fullCourseWorkedExamples,
  parseContentInventory
} from "@/lib/content";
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

    expect(parsedInventory).toHaveLength(357);
    expect(fullCourseInventoryEntries).toHaveLength(357);
    expect(fullCourseSubTopics).toHaveLength(357);
    expect(fullCourseLessonBlocks).toHaveLength(357);
    expect(fullCourseWorkedExamples).toHaveLength(357);
    expect(fullCoursePracticeSets).toHaveLength(357);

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
      for (const questionId of practiceSet?.questionIds ?? []) {
        expect(questionIds.has(questionId), `${entry.code} ${questionId}`).toBe(true);
      }
    }

    expect(fullCourseQuestions).toHaveLength(1640);
  });

  it("keeps questions JSON-safe, sourced, hinted, solved, tagged, and validatable", async () => {
    const seenIds = new Set<string>();

    for (const question of fullCourseQuestions) {
      expect(seenIds.has(question.id), question.id).toBe(false);
      seenIds.add(question.id);
      expect(question.sourceRefs.length, question.id).toBeGreaterThan(0);
      expect(question.hints.length, question.id).toBeGreaterThan(0);
      expect(question.solutionMarkdown.trim().length, question.id).toBeGreaterThan(0);
      expect(question.tags.length, question.id).toBeGreaterThan(0);
      expect(JSON.parse(JSON.stringify(question))).toEqual(question);

      if (question.validation.kind === "mcq") {
        expect(question.options?.length, question.id).toBeGreaterThanOrEqual(2);
        for (const correctOptionId of question.validation.correctOptionIds) {
          expect(
            question.options?.some((option) => option.id === correctOptionId),
            question.id
          ).toBe(true);
        }
        const outcome = await validateQuestionAnswer(
          question,
          question.validation.correctOptionIds[0] ?? ""
        );
        expect(outcome.correct, question.id).toBe(true);
      }
    }
  });

  it("builds one 10-question boss fight for every examinable chapter", () => {
    const questionIds = new Set(fullCourseQuestions.map((question) => question.id));
    const topicIds = new Set(fullCourseTopics.map((topic) => topic.id));

    expect(fullCourseBossFights).toHaveLength(16);
    for (const fight of fullCourseBossFights) {
      expect(fight.questionIds).toHaveLength(10);
      expect(fight.timeLimitSeconds).toBe(600);
      expect(fight.passingScorePercent).toBe(70);
      expect(topicIds.has(fight.topicId), fight.key).toBe(true);
      for (const questionId of fight.questionIds) {
        expect(questionIds.has(questionId), `${fight.key} ${questionId}`).toBe(true);
      }
    }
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
