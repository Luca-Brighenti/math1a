import { readFileSync } from "node:fs";
import { join } from "node:path";

const manifestPath = join(
  process.cwd(),
  "lib",
  "content",
  "fullCourseQualityManifest.json"
);
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const failures = [];

if (manifest.totals.totalLeaves !== 349) {
  failures.push(`Expected 349 leaves, found ${manifest.totals.totalLeaves}.`);
}

if (manifest.totals.generatedExamLeaves !== 0) {
  failures.push(
    `Expected 0 generated exam leaves, found ${manifest.totals.generatedExamLeaves}.`
  );
}

if (manifest.totals.generatedBossQuestions !== 0) {
  failures.push(
    `Expected 0 generated boss questions, found ${manifest.totals.generatedBossQuestions}.`
  );
}

if (manifest.totals.insufficientNonMcqLeaves !== 0) {
  failures.push(
    `Expected 0 non-MCQ shortfalls, found ${manifest.totals.insufficientNonMcqLeaves}.`
  );
}

const authoredChapterLeafCounts = {
  A1: 33,
  A2: 31,
  A3: 33,
  A4: 22,
  A5: 25,
  C1: 21,
  C2: 22,
  C3: 9,
  C4: 19,
  C5: 24,
  C6: 14,
  C7: 18,
  C8: 32,
  C9: 15,
  C10: 18,
  R1: 13
};

for (const [chapterCode, expectedCount] of Object.entries(authoredChapterLeafCounts)) {
  // Revision chapters are split into dotted codes (R1.1 - R1.13).
  const chapterEntries = manifest.entries.filter((entry) =>
    chapterCode === "R1"
      ? entry.chapterCode.startsWith("R1")
      : entry.chapterCode === chapterCode
  );
  const missingAuthoredOverlay = chapterEntries.filter(
    (entry) => !entry.authoredOverlay
  );
  const missingAuthoredQuestions = chapterEntries.filter(
    (entry) => entry.authoredQuestionCount !== entry.questionCount
  );

  if (chapterEntries.length !== expectedCount) {
    failures.push(
      `Expected ${expectedCount} ${chapterCode} leaves, found ${chapterEntries.length}.`
    );
  }

  if (missingAuthoredOverlay.length > 0) {
    failures.push(
      `${chapterCode} leaves missing manual authored overlays: ${missingAuthoredOverlay.map((entry) => entry.leafKey).join(", ")}.`
    );
  }

  if (missingAuthoredQuestions.length > 0) {
    failures.push(
      `${chapterCode} leaves missing authored practice questions: ${missingAuthoredQuestions.map((entry) => entry.leafKey).join(", ")}.`
    );
  }
}

for (const entry of manifest.entries) {
  const isReference = entry.chapterCode === "A0" || entry.chapterCode === "C0";
  const expectedStatus = isReference ? "reviewed-reference" : "exam-ready";

  if (entry.status !== expectedStatus) {
    failures.push(
      `${entry.leafKey} has status ${entry.status}; expected ${expectedStatus}.`
    );
  }

  if (entry.nonMcqCount < entry.requiredNonMcqCount) {
    failures.push(
      `${entry.leafKey} has ${entry.nonMcqCount} non-MCQ questions; expected at least ${entry.requiredNonMcqCount}.`
    );
  }
}

for (const fight of manifest.bossFights) {
  if (fight.questionIds.length !== 10) {
    failures.push(`${fight.key} has ${fight.questionIds.length} questions.`);
  }

  if (fight.generatedRecallQuestionIds.length > 0) {
    failures.push(
      `${fight.key} includes generated recall questions: ${fight.generatedRecallQuestionIds.join(", ")}.`
    );
  }
}

const requiredWidgetKeys = new Set([
  "line-plane-explorer",
  "scalar-triple-volume",
  "point-plane-distance",
  "complex-roots-loci",
  "parameter-gaussian-trainer",
  "matrix-inverse-determinant",
  "function-inequality-refresher",
  "continuity-ivt",
  "mvt-optimization",
  "inverse-function",
  "curve-sketching",
  "integration-technique",
  "log-exp",
  "hyperbolic",
  "revision-gauntlet",
  "revision-inequality-simulator",
  "revision-trig-simulator",
  "revision-functions-simulator",
  "revision-rational-limit-simulator",
  "revision-differentiation-simulator",
  "revision-tangent-normal-simulator",
  "revision-stationary-points-simulator",
  "revision-integration-simulator",
  "revision-substitution-simulator",
  "revision-area-volume-simulator",
  "revision-logarithms-simulator",
  "revision-remainder-theorem-simulator",
  "revision-binomial-theorem-simulator"
]);
const actualWidgetKeys = new Set(
  (manifest.widgetChallenges ?? []).map((challenge) => challenge.widgetKey)
);
for (const widgetKey of requiredWidgetKeys) {
  if (!actualWidgetKeys.has(widgetKey)) {
    failures.push(`Missing required widget challenge: ${widgetKey}.`);
  }
}

if (failures.length > 0) {
  console.error("Quality audit failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

const authoredSummary = Object.keys(authoredChapterLeafCounts)
  .map((chapterCode) => {
    const key = chapterCode.toLowerCase();
    return `${manifest.totals[`${key}AuthoredLeaves`]} ${chapterCode} authored leaves, ${manifest.totals[`${key}AuthoredQuestionLeaves`]} ${chapterCode} authored-question leaves`;
  })
  .join(", ");

console.log(
  `Quality audit passed: ${manifest.totals.examReadyLeaves} exam-ready leaves, ${manifest.totals.reviewedReferenceLeaves} reviewed reference leaves, ${authoredSummary}, 0 generated exam leaves, 0 generated boss questions, 0 non-MCQ shortfalls.`
);
