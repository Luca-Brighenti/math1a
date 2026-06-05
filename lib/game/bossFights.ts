import type { BossFight, BossFightAttempt, Question, UUID } from "@/lib/content";
import { STAGE2_SUBTOPIC_IDS, STAGE2_TOPIC_IDS } from "@/lib/content/stage2Demo";

const CREATED_AT = "2026-05-18T00:00:00.000Z";

const BOSS_IDS = {
  algebraVectors: "70000000-0000-4000-8000-000000000001",
  algebraSystems: "70000000-0000-4000-8000-000000000002",
  calculusLimits: "70000000-0000-4000-8000-000000000003",
  calculusDifferentiation: "70000000-0000-4000-8000-000000000004"
} as const;

export const bossFightQuestions: Question[] = [
  ...numericSeries(
    "vector-dot",
    STAGE2_TOPIC_IDS.vectorGeometry,
    STAGE2_SUBTOPIC_IDS.dotProduct,
    [
      ["Compute (1,2) dot (3,4).", "11"],
      ["Compute (2,-1) dot (5,3).", "7"],
      ["Compute (0,4) dot (-2,1).", "4"],
      ["Compute |(3,4)|.", "5"],
      ["Compute the area scale det [[2,0],[0,3]].", "6"],
      ["Compute det [[1,2],[3,4]].", "-2"],
      ["Compute (1,-1,3)+2(2,0,-4), first component.", "5"],
      ["Compute (1,-1,3)+2(2,0,-4), third component.", "-5"],
      ["Compute |(0,0,2) x (0,3,0)|.", "6"],
      ["If z=3+4i, compute |z|.", "5"]
    ]
  ),
  ...numericSeries(
    "systems",
    STAGE2_TOPIC_IDS.systems,
    STAGE2_SUBTOPIC_IDS.dotProduct,
    [
      ["For x+y=5 and 2x-y=4, find x.", "3"],
      ["For x+y=5 and 2x-y=4, find y.", "2"],
      ["In R2 <- R2 - 2R1 for [[1,1|5],[2,-1|4]], new R2 third entry.", "-6"],
      ["For matrix [[1,2],[3,4]], compute determinant.", "-2"],
      ["For matrix [[2,1],[0,3]], compute determinant.", "6"],
      ["If A is 2 by 2 with det(A)=0, how many pivots can it have at most?", "1"],
      ["Solve 2x=8.", "4"],
      ["Solve x-3=7.", "10"],
      ["Solve 3y=12.", "4"],
      ["Solve x+y=9 with y=4.", "5"]
    ]
  ),
  ...numericSeries(
    "limits",
    STAGE2_TOPIC_IDS.limits,
    STAGE2_SUBTOPIC_IDS.limitsAtPoint,
    [
      ["For f(x)=2x+1 at a=1, L is?", "3"],
      ["If epsilon=0.4 for f(x)=2x+1, largest delta is?", "0.2"],
      ["lim x->2 of x+3.", "5"],
      ["lim x->1 of x^2.", "1"],
      ["lim x->0 of 3x+7.", "7"],
      ["lim x->infinity of 1/x.", "0"],
      ["lim x->3 of 2x.", "6"],
      ["lim x->4 of sqrt(x).", "2"],
      ["lim x->0 of sin(x)/x.", "1"],
      ["lim x->2 of x^2-4 over x-2.", "4"]
    ]
  ),
  ...numericSeries(
    "derivatives",
    STAGE2_TOPIC_IDS.derivatives,
    STAGE2_SUBTOPIC_IDS.derivativeRules,
    [
      ["For f(x)=x^2, f'(1) is?", "2"],
      ["For f(x)=x^2, f'(3) is?", "6"],
      ["For f(x)=3x+1, f'(x) is?", "3"],
      ["For f(x)=x^3, f'(2) is?", "12"],
      ["For f(x)=sin(x), f'(0) is?", "1"],
      ["For f(x)=cos(x), f'(0) is?", "0"],
      ["For f(x)=e^x, f'(0) is?", "1"],
      ["For y=x^2, dy/dx at x=4 is?", "8"],
      ["For x^2+y^2=25, dy/dx at (3,4) is?", "-0.75"],
      ["If h=0.25 for f(x)=x^2 at x=1, secant slope is?", "2.25"]
    ]
  )
];

export const bossFights: BossFight[] = [
  bossFight(
    BOSS_IDS.algebraVectors,
    "algebra-vectors",
    "Algebra Boss: Vectors and Complex Numbers",
    STAGE2_TOPIC_IDS.vectorGeometry,
    "No hints. Ten fast computations across vectors, determinants, and complex modulus.",
    "vector-dot",
    [STAGE2_TOPIC_IDS.complex]
  ),
  bossFight(
    BOSS_IDS.algebraSystems,
    "algebra-systems",
    "Algebra Boss: Systems and Matrices",
    STAGE2_TOPIC_IDS.systems,
    "No hints. Row operations, determinants, and direct system solving.",
    "systems",
    [STAGE2_TOPIC_IDS.limits]
  ),
  bossFight(
    BOSS_IDS.calculusLimits,
    "calculus-limits",
    "Calculus Boss: Limits",
    STAGE2_TOPIC_IDS.limits,
    "No hints. Limit values, epsilon-delta scaling, and standard limits.",
    "limits",
    [STAGE2_TOPIC_IDS.derivatives]
  ),
  bossFight(
    BOSS_IDS.calculusDifferentiation,
    "calculus-differentiation",
    "Calculus Boss: Differentiation",
    STAGE2_TOPIC_IDS.derivatives,
    "No hints. Derivative values, secant slopes, implicit differentiation, and rates.",
    "derivatives",
    [STAGE2_TOPIC_IDS.integration]
  )
];

export function scoreBossFight(
  bossFight: BossFight,
  correctQuestionIds: UUID[],
  startedAt: string,
  completedAt: string
): BossFightAttempt {
  const uniqueCorrect = new Set(correctQuestionIds);
  const correctCount = bossFight.questionIds.filter((id) =>
    uniqueCorrect.has(id)
  ).length;
  const scorePercent = Math.round((correctCount / bossFight.questionIds.length) * 100);

  return {
    id: crypto.randomUUID(),
    bossFightId: bossFight.id,
    questionIds: bossFight.questionIds,
    correctQuestionIds: bossFight.questionIds.filter((id) => uniqueCorrect.has(id)),
    scorePercent,
    passed: scorePercent >= bossFight.passingScorePercent,
    startedAt,
    completedAt,
    durationMs: Math.max(0, Date.parse(completedAt) - Date.parse(startedAt)),
    createdAt: startedAt,
    updatedAt: completedAt
  };
}

function bossFight(
  id: UUID,
  key: string,
  title: string,
  topicId: UUID,
  description: string,
  questionPrefix: string,
  unlockTopicIds: UUID[]
): BossFight {
  return {
    id,
    key,
    title,
    description,
    topicId,
    questionIds: bossFightQuestions
      .filter((question) => question.id.startsWith(`boss-${questionPrefix}-`))
      .map((question) => question.id),
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds,
    sourceRefs: [
      {
        sourceId: "content-inventory",
        sourceFile: "content_inventory.md",
        sectionCode: topicId
      }
    ],
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT
  };
}

function numericSeries(
  prefix: string,
  topicId: UUID,
  subTopicId: UUID,
  items: [string, string][]
): Question[] {
  return items.map(([prompt, answer], index) => ({
    id: `boss-${prefix}-${String(index + 1).padStart(2, "0")}`,
    topicId,
    subTopicId,
    kind: "numeric",
    difficulty: index < 4 ? 1 : index < 8 ? 2 : 3,
    promptMarkdown: prompt,
    validation: {
      kind: "numeric",
      expected: Number(answer),
      tolerance: 0.01
    },
    hints: [],
    syntaxHint: "Enter a plain number. Decimals are allowed; do not type units.",
    solutionMarkdown: `Expected value: ${answer}`,
    sourceRefs: [
      {
        sourceId: "content-inventory",
        sourceFile: "content_inventory.md",
        sectionCode: prefix
      }
    ],
    tags: ["Boss fight"],
    isExtension: false,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT
  }));
}
