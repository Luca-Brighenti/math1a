import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C2",
    strand: "calculus",
    title: "Limits",
    order: 9,
    topicIds: ["00000002-0000-4000-8000-000000000009"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2",
        note: "C2"
      }
    ],
    summary: "Full-course study track for Limits."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C2",
    strand: "calculus",
    course: "shared",
    title: "Limits",
    summary:
      "limit as x tends to infinity; large-x behaviour. basic rules for limits at infinity. the pinching theorem at infinity.",
    order: 9,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000008"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000173",
      "00000003-0000-4000-8000-000000000174",
      "00000003-0000-4000-8000-000000000175",
      "00000003-0000-4000-8000-000000000176",
      "00000003-0000-4000-8000-000000000177",
      "00000003-0000-4000-8000-000000000178",
      "00000003-0000-4000-8000-000000000179",
      "00000003-0000-4000-8000-000000000180",
      "00000003-0000-4000-8000-000000000181",
      "00000003-0000-4000-8000-000000000182",
      "00000003-0000-4000-8000-000000000183",
      "00000003-0000-4000-8000-000000000184",
      "00000003-0000-4000-8000-000000000185",
      "00000003-0000-4000-8000-000000000186",
      "00000003-0000-4000-8000-000000000187",
      "00000003-0000-4000-8000-000000000188",
      "00000003-0000-4000-8000-000000000189",
      "00000003-0000-4000-8000-000000000190",
      "00000003-0000-4000-8000-000000000191",
      "00000003-0000-4000-8000-000000000192",
      "00000003-0000-4000-8000-000000000193",
      "00000003-0000-4000-8000-000000000194"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2",
        note: "C2"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-D",
      title: "Definitions: limit as x tends to infinity",
      order: 173,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. limit as x tends to infinity; large-x behaviour. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-T",
      title: "Subtopic: basic rules for limits at infinity",
      order: 174,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. basic rules for limits at infinity. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-T",
      title: "Subtopic: the pinching theorem at infinity",
      order: 175,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. the pinching theorem at infinity. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-T",
      title:
        "Subtopic: limits of the form f(x)/g(x), especially rational-function growth comparisons",
      order: 176,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753",
        "00000007-0000-4000-8000-000000001754",
        "00000007-0000-4000-8000-000000001755"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. limits of the form f(x)/g(x), especially rational-function growth comparisons. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-T",
      title:
        "Subtopic: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods",
      order: 177,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-T",
      title:
        "Subtopic: indeterminate forms and how to transform them before evaluation",
      order: 178,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772",
        "00000007-0000-4000-8000-000000001773",
        "00000007-0000-4000-8000-000000001774",
        "00000007-0000-4000-8000-000000001775"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. indeterminate forms and how to transform them before evaluation. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-H",
      title: "Theorem/proposition family: basic limit rules",
      order: 179,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783",
        "00000007-0000-4000-8000-000000001784",
        "00000007-0000-4000-8000-000000001785"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. basic limit rules; pinching theorem; indeterminate-form handling. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.1-C",
      title: "Worked examples: limits of rational functions",
      order: 180,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.2-D",
      title:
        "Definition: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers",
      order: 181,
      contentType: "definition",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.2 Definition of limit at infinity and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.2-C",
      title: "Worked examples: interpret epsilon/M bands geometrically",
      order: 182,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. interpret epsilon/M bands geometrically. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.2 Definition of limit at infinity and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.3-P",
      title: "Proof topic: proving that lim f(x)=L using the limit definition",
      order: 183,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823"
      ],
      lessonMarkdown:
        "Track the logical structure: assumption, transformation, and conclusion. proving that lim f(x)=L using the limit definition; choosing M in response to epsilon. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.3 Proving limits from the definition and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.3-C",
      title:
        "Worked examples: construct epsilon/M proofs for rational and reciprocal functions",
      order: 184,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. construct epsilon/M proofs for rational and reciprocal functions. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.3 Proving limits from the definition and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.4-P",
      title: "Proof topic: MATH1141-only proofs of limit laws",
      order: 185,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842"
      ],
      lessonMarkdown:
        "Track the logical structure: assumption, transformation, and conclusion. MATH1141-only proofs of limit laws. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.4 Proofs of basic limit results and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.4-H",
      title:
        "Theorems: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws",
      order: 186,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. sum, difference, scalar multiple, product, quotient, and order-preserving limit laws. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.4 Proofs of basic limit results and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-D",
      title: "Definitions: left-hand limit",
      order: 187,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863",
        "00000007-0000-4000-8000-000000001864",
        "00000007-0000-4000-8000-000000001865"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. left-hand limit; right-hand limit; two-sided limit; continuity via limits. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-T",
      title: "Subtopic: left-hand, right-hand and two-sided limits",
      order: 188,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. left-hand, right-hand and two-sided limits. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-T",
      title: "Subtopic: limits and continuous functions",
      order: 189,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001884",
        "00000007-0000-4000-8000-000000001885"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. limits and continuous functions. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-T",
      title: "Subtopic: rules for limits at a point",
      order: 190,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893",
        "00000007-0000-4000-8000-000000001894",
        "00000007-0000-4000-8000-000000001895"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. rules for limits at a point. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-H",
      title: "Theorems/proposition family: pointwise limit rules",
      order: 191,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903",
        "00000007-0000-4000-8000-000000001904",
        "00000007-0000-4000-8000-000000001905"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.5-C",
      title: "Worked examples: evaluate point limits",
      order: 192,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001914",
        "00000007-0000-4000-8000-000000001915"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.6-A",
      title: "Application: Maple limit syntax and graph-supported limit exploration",
      order: 193,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple limit syntax and graph-supported limit exploration. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.6 Maple notes and is included as an exam-ready study unit for C2. Limits."
    },
    {
      id: "00000003-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      code: "C2.P-Q",
      title:
        "Practice categories: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit ...",
      order: 194,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.P Problems for Chapter 2 and is included as an exam-ready study unit for C2. Limits."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      inventoryCode: "C2.1-D",
      kind: "definition",
      title: "C2.1-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. limit as x tends to infinity; large-x behaviour. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      inventoryCode: "C2.1-T",
      kind: "theorem",
      title: "C2.1-T Subtopic",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. basic rules for limits at infinity. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      inventoryCode: "C2.1-T",
      kind: "theorem",
      title: "C2.1-T Subtopic",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. the pinching theorem at infinity. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      inventoryCode: "C2.1-T",
      kind: "computation",
      title: "C2.1-T Subtopic",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. limits of the form f(x)/g(x), especially rational-function growth comparisons. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753",
        "00000007-0000-4000-8000-000000001754",
        "00000007-0000-4000-8000-000000001755"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      inventoryCode: "C2.1-T",
      kind: "computation",
      title: "C2.1-T Subtopic",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      inventoryCode: "C2.1-T",
      kind: "definition",
      title: "C2.1-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. indeterminate forms and how to transform them before evaluation. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772",
        "00000007-0000-4000-8000-000000001773",
        "00000007-0000-4000-8000-000000001774",
        "00000007-0000-4000-8000-000000001775"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      inventoryCode: "C2.1-H",
      kind: "theorem",
      title: "C2.1-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. basic limit rules; pinching theorem; indeterminate-form handling. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783",
        "00000007-0000-4000-8000-000000001784",
        "00000007-0000-4000-8000-000000001785"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      inventoryCode: "C2.1-C",
      kind: "computation",
      title: "C2.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.1 Limits at infinity and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      inventoryCode: "C2.2-D",
      kind: "definition",
      title: "C2.2-D Definition",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.2 Definition of limit at infinity and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      inventoryCode: "C2.2-C",
      kind: "computation",
      title: "C2.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. interpret epsilon/M bands geometrically. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.2 Definition of limit at infinity and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      inventoryCode: "C2.3-P",
      kind: "proof",
      title: "C2.3-P Proof topic",
      bodyMarkdown:
        "Track the logical structure: assumption, transformation, and conclusion. proving that lim f(x)=L using the limit definition; choosing M in response to epsilon. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.3 Proving limits from the definition and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "\\therefore Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      inventoryCode: "C2.3-C",
      kind: "computation",
      title: "C2.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. construct epsilon/M proofs for rational and reciprocal functions. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.3 Proving limits from the definition and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      inventoryCode: "C2.4-P",
      kind: "proof",
      title: "C2.4-P Proof topic",
      bodyMarkdown:
        "Track the logical structure: assumption, transformation, and conclusion. MATH1141-only proofs of limit laws. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.4 Proofs of basic limit results and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "\\therefore Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      inventoryCode: "C2.4-H",
      kind: "theorem",
      title: "C2.4-H Theorems",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. sum, difference, scalar multiple, product, quotient, and order-preserving limit laws. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.4 Proofs of basic limit results and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      inventoryCode: "C2.5-D",
      kind: "definition",
      title: "C2.5-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. left-hand limit; right-hand limit; two-sided limit; continuity via limits. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863",
        "00000007-0000-4000-8000-000000001864",
        "00000007-0000-4000-8000-000000001865"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      inventoryCode: "C2.5-T",
      kind: "definition",
      title: "C2.5-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. left-hand, right-hand and two-sided limits. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      inventoryCode: "C2.5-T",
      kind: "theorem",
      title: "C2.5-T Subtopic",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. limits and continuous functions. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001884",
        "00000007-0000-4000-8000-000000001885"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      inventoryCode: "C2.5-T",
      kind: "theorem",
      title: "C2.5-T Subtopic",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. rules for limits at a point. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893",
        "00000007-0000-4000-8000-000000001894",
        "00000007-0000-4000-8000-000000001895"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      inventoryCode: "C2.5-H",
      kind: "theorem",
      title: "C2.5-H Theorems/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903",
        "00000007-0000-4000-8000-000000001904",
        "00000007-0000-4000-8000-000000001905"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      inventoryCode: "C2.5-C",
      kind: "computation",
      title: "C2.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.5 Limits at a point and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001914",
        "00000007-0000-4000-8000-000000001915"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      inventoryCode: "C2.6-A",
      kind: "application",
      title: "C2.6-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple limit syntax and graph-supported limit exploration. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.6 Maple notes and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      inventoryCode: "C2.P-Q",
      kind: "computation",
      title: "C2.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple. Core method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required. Formal anchor: $\\lim_{x\\to a}f(x)=L$. Common trap: Substituting into a discontinuous expression without simplification. Exam move: State whether the limit is two-sided, one-sided, infinite, or does not exist. This lesson is tied to C2.P Problems for Chapter 2 and is included as an exam-ready study unit for C2. Limits.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      inventoryCode: "C2.1-D",
      title: "Worked example for C2.1-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: limit as x tends to infinity; large-x behaviour.",
      stepsMarkdown: [
        "Identify the item as a definition task from C2.1 Limits at infinity.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      inventoryCode: "C2.1-T",
      title: "Worked example for C2.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: basic rules for limits at infinity.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C2.1 Limits at infinity.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      inventoryCode: "C2.1-T",
      title: "Worked example for C2.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: the pinching theorem at infinity.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C2.1 Limits at infinity.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      inventoryCode: "C2.1-T",
      title: "Worked example for C2.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: limits of the form f(x)/g(x), especially rational-function growth comparisons.",
      stepsMarkdown: [
        "Identify the item as a computation task from C2.1 Limits at infinity.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      inventoryCode: "C2.1-T",
      title: "Worked example for C2.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods.",
      stepsMarkdown: [
        "Identify the item as a computation task from C2.1 Limits at infinity.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      inventoryCode: "C2.1-T",
      title: "Worked example for C2.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: indeterminate forms and how to transform them before evaluation.",
      stepsMarkdown: [
        "Identify the item as a definition task from C2.1 Limits at infinity.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      inventoryCode: "C2.1-H",
      title: "Worked example for C2.1-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: basic limit rules; pinching theorem; indeterminate-form handling.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C2.1 Limits at infinity.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      inventoryCode: "C2.1-C",
      title: "Worked example for C2.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms.",
      stepsMarkdown: [
        "Identify the item as a computation task from C2.1 Limits at infinity.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      inventoryCode: "C2.2-D",
      title: "Worked example for C2.2-D",
      promptMarkdown:
        "Use the notes' definition material to handle: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers.",
      stepsMarkdown: [
        "Identify the item as a definition task from C2.2 Definition of limit at infinity.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      inventoryCode: "C2.2-C",
      title: "Worked example for C2.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: interpret epsilon/M bands geometrically.",
      stepsMarkdown: [
        "Identify the item as a computation task from C2.2 Definition of limit at infinity.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      inventoryCode: "C2.3-P",
      title: "Worked example for C2.3-P",
      promptMarkdown:
        "Use the notes' proof topic material to handle: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon.",
      stepsMarkdown: [
        "Identify the item as a proof task from C2.3 Proving limits from the definition.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant proof, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      inventoryCode: "C2.3-C",
      title: "Worked example for C2.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: construct epsilon/M proofs for rational and reciprocal functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C2.3 Proving limits from the definition.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      inventoryCode: "C2.4-P",
      title: "Worked example for C2.4-P",
      promptMarkdown:
        "Use the notes' proof topic material to handle: MATH1141-only proofs of limit laws.",
      stepsMarkdown: [
        "Identify the item as a proof task from C2.4 Proofs of basic limit results.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant proof, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      inventoryCode: "C2.4-H",
      title: "Worked example for C2.4-H",
      promptMarkdown:
        "Use the notes' theorems material to handle: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C2.4 Proofs of basic limit results.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      inventoryCode: "C2.5-D",
      title: "Worked example for C2.5-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: left-hand limit; right-hand limit; two-sided limit; continuity via limits.",
      stepsMarkdown: [
        "Identify the item as a definition task from C2.5 Limits at a point.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      inventoryCode: "C2.5-T",
      title: "Worked example for C2.5-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: left-hand, right-hand and two-sided limits.",
      stepsMarkdown: [
        "Identify the item as a definition task from C2.5 Limits at a point.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      inventoryCode: "C2.5-T",
      title: "Worked example for C2.5-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: limits and continuous functions.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C2.5 Limits at a point.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      inventoryCode: "C2.5-T",
      title: "Worked example for C2.5-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: rules for limits at a point.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C2.5 Limits at a point.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      inventoryCode: "C2.5-H",
      title: "Worked example for C2.5-H",
      promptMarkdown:
        "Use the notes' theorems/proposition family material to handle: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C2.5 Limits at a point.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      inventoryCode: "C2.5-C",
      title: "Worked example for C2.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity.",
      stepsMarkdown: [
        "Identify the item as a computation task from C2.5 Limits at a point.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      inventoryCode: "C2.6-A",
      title: "Worked example for C2.6-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple limit syntax and graph-supported limit exploration.",
      stepsMarkdown: [
        "Identify the item as a application task from C2.6 Maple notes.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      inventoryCode: "C2.P-Q",
      title: "Worked example for C2.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from C2.P Problems for Chapter 2.",
        "Write the formal anchor first: $\\lim_{x\\to a}f(x)=L$.",
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State whether the limit is two-sided, one-sided, infinite, or does not exist."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      inventoryCode: "C2.1-D",
      title: "Practice set: C2.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000176",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753",
        "00000007-0000-4000-8000-000000001754",
        "00000007-0000-4000-8000-000000001755"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000177",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000178",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      inventoryCode: "C2.1-T",
      title: "Practice set: C2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772",
        "00000007-0000-4000-8000-000000001773",
        "00000007-0000-4000-8000-000000001774",
        "00000007-0000-4000-8000-000000001775"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000179",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      inventoryCode: "C2.1-H",
      title: "Practice set: C2.1-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783",
        "00000007-0000-4000-8000-000000001784",
        "00000007-0000-4000-8000-000000001785"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000180",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      inventoryCode: "C2.1-C",
      title: "Practice set: C2.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      inventoryCode: "C2.2-D",
      title: "Practice set: C2.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      inventoryCode: "C2.2-C",
      title: "Practice set: C2.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      inventoryCode: "C2.3-P",
      title: "Practice set: C2.3-P",
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      inventoryCode: "C2.3-C",
      title: "Practice set: C2.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      inventoryCode: "C2.4-P",
      title: "Practice set: C2.4-P",
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000186",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      inventoryCode: "C2.4-H",
      title: "Practice set: C2.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000187",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      inventoryCode: "C2.5-D",
      title: "Practice set: C2.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863",
        "00000007-0000-4000-8000-000000001864",
        "00000007-0000-4000-8000-000000001865"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000188",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      inventoryCode: "C2.5-T",
      title: "Practice set: C2.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000189",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      inventoryCode: "C2.5-T",
      title: "Practice set: C2.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001884",
        "00000007-0000-4000-8000-000000001885"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000190",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      inventoryCode: "C2.5-T",
      title: "Practice set: C2.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893",
        "00000007-0000-4000-8000-000000001894",
        "00000007-0000-4000-8000-000000001895"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      inventoryCode: "C2.5-H",
      title: "Practice set: C2.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903",
        "00000007-0000-4000-8000-000000001904",
        "00000007-0000-4000-8000-000000001905"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      inventoryCode: "C2.5-C",
      title: "Practice set: C2.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001914",
        "00000007-0000-4000-8000-000000001915"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      inventoryCode: "C2.6-A",
      title: "Practice set: C2.6-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000009",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      inventoryCode: "C2.P-Q",
      title: "Practice set: C2.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-D: limit as x tends to infinity; large-x behaviour. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-D as a definition study unit: limit as x tends to infinity; large-x behaviour. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: ["C2", "C2.1", "definition", "C2.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.1-D: limit as x tends to infinity; large-x behaviour. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-D as a definition study unit: limit as x tends to infinity; large-x behaviour. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: ["C2", "C2.1", "definition", "C2.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.1-D: limit as x tends to infinity; large-x behaviour. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001723-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001723-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001723-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001723-3"]
      },
      hints: [
        "Use the definition role and the section C2.1 Limits at infinity.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.1-D as a definition study unit: limit as x tends to infinity; large-x behaviour. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: ["C2", "C2.1", "definition", "C2.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-D: limit as x tends to infinity; large-x behaviour. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-D as a definition study unit: limit as x tends to infinity; large-x behaviour. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: ["C2", "C2.1", "definition", "C2.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000173",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-D: limit as x tends to infinity; large-x behaviour. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-D as a definition study unit: limit as x tends to infinity; large-x behaviour. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ],
      tags: ["C2", "C2.1", "definition", "C2.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-T: basic rules for limits at infinity. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a theorem study unit: basic rules for limits at infinity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.1-T: basic rules for limits at infinity. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a theorem study unit: basic rules for limits at infinity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.1-T: basic rules for limits at infinity. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001733-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001733-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001733-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001733-3"]
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.1-T as a theorem study unit: basic rules for limits at infinity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.1-T: basic rules for limits at infinity. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a theorem study unit: basic rules for limits at infinity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000174",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.1-T: basic rules for limits at infinity. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a theorem study unit: basic rules for limits at infinity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-T: the pinching theorem at infinity. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a theorem study unit: the pinching theorem at infinity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.1-T: the pinching theorem at infinity. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a theorem study unit: the pinching theorem at infinity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.1-T: the pinching theorem at infinity. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001743-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001743-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001743-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001743-3"]
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.1-T as a theorem study unit: the pinching theorem at infinity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-T: the pinching theorem at infinity. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a theorem study unit: the pinching theorem at infinity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000175",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-T: the pinching theorem at infinity. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a theorem study unit: the pinching theorem at infinity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-T: limits of the form f(x)/g(x), especially rational-function growth comparisons. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a computation study unit: limits of the form f(x)/g(x), especially rational-function growth comparisons. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. C2.1-T: limits of the form f(x)/g(x), especially rational-function growth comparisons. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a computation study unit: limits of the form f(x)/g(x), especially rational-function growth comparisons. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.1-T: limits of the form f(x)/g(x), especially rational-function growth comparisons. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001753-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001753-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001753-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001753-3"]
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.1-T as a computation study unit: limits of the form f(x)/g(x), especially rational-function growth comparisons. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. C2.1-T: limits of the form f(x)/g(x), especially rational-function growth comparisons. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a computation study unit: limits of the form f(x)/g(x), especially rational-function growth comparisons. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000176",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. C2.1-T: limits of the form f(x)/g(x), especially rational-function growth comparisons. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a computation study unit: limits of the form f(x)/g(x), especially rational-function growth comparisons. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-T: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a computation study unit: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.1-T: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a computation study unit: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.1-T: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001763-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001763-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001763-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001763-3"]
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.1-T as a computation study unit: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.1-T: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a computation study unit: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000177",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.1-T: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a computation study unit: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-T: indeterminate forms and how to transform them before evaluation. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a definition study unit: indeterminate forms and how to transform them before evaluation. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "definition", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.1-T: indeterminate forms and how to transform them before evaluation. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a definition study unit: indeterminate forms and how to transform them before evaluation. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "definition", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.1-T: indeterminate forms and how to transform them before evaluation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001773-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001773-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001773-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001773-3"]
      },
      hints: [
        "Use the definition role and the section C2.1 Limits at infinity.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.1-T as a definition study unit: indeterminate forms and how to transform them before evaluation. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "definition", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-T: indeterminate forms and how to transform them before evaluation. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a definition study unit: indeterminate forms and how to transform them before evaluation. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "definition", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000178",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-T: indeterminate forms and how to transform them before evaluation. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-T as a definition study unit: indeterminate forms and how to transform them before evaluation. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ],
      tags: ["C2", "C2.1", "definition", "C2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-H: basic limit rules; pinching theorem; indeterminate-form handling. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-H as a theorem study unit: basic limit rules; pinching theorem; indeterminate-form handling. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.1-H: basic limit rules; pinching theorem; indeterminate-form handling. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-H as a theorem study unit: basic limit rules; pinching theorem; indeterminate-form handling. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.1-H: basic limit rules; pinching theorem; indeterminate-form handling. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001783-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001783-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001783-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001783-3"]
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.1-H as a theorem study unit: basic limit rules; pinching theorem; indeterminate-form handling. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.1-H: basic limit rules; pinching theorem; indeterminate-form handling. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-H as a theorem study unit: basic limit rules; pinching theorem; indeterminate-form handling. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000179",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.1-H: basic limit rules; pinching theorem; indeterminate-form handling. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-H as a theorem study unit: basic limit rules; pinching theorem; indeterminate-form handling. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ],
      tags: ["C2", "C2.1", "theorem", "C2.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-C: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-C as a computation study unit: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.1-C: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-C as a computation study unit: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.1-C: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001793-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001793-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001793-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001793-3"]
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.1-C as a computation study unit: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-C: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-C as a computation study unit: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000180",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.1-C: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.1 Limits at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.1-C as a computation study unit: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ],
      tags: ["C2", "C2.1", "computation", "C2.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.2-D: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.2 Definition of limit at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.2-D as a definition study unit: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: ["C2", "C2.2", "definition", "C2.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.2-D: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C2.2 Definition of limit at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.2-D as a definition study unit: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: ["C2", "C2.2", "definition", "C2.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.2-D: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001803-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001803-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001803-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001803-3"]
      },
      hints: [
        "Use the definition role and the section C2.2 Definition of limit at infinity.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.2-D as a definition study unit: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: ["C2", "C2.2", "definition", "C2.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.2-D: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the definition role and the section C2.2 Definition of limit at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.2-D as a definition study unit: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: ["C2", "C2.2", "definition", "C2.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000181",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.2-D: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the definition role and the section C2.2 Definition of limit at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.2-D as a definition study unit: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ],
      tags: ["C2", "C2.2", "definition", "C2.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.2-C: interpret epsilon/M bands geometrically. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.2 Definition of limit at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.2-C as a computation study unit: interpret epsilon/M bands geometrically. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: ["C2", "C2.2", "computation", "C2.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.2-C: interpret epsilon/M bands geometrically. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C2.2 Definition of limit at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.2-C as a computation study unit: interpret epsilon/M bands geometrically. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: ["C2", "C2.2", "computation", "C2.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.2-C: interpret epsilon/M bands geometrically. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001813-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001813-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001813-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001813-3"]
      },
      hints: [
        "Use the computation role and the section C2.2 Definition of limit at infinity.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.2-C as a computation study unit: interpret epsilon/M bands geometrically. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: ["C2", "C2.2", "computation", "C2.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.2-C: interpret epsilon/M bands geometrically. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C2.2 Definition of limit at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.2-C as a computation study unit: interpret epsilon/M bands geometrically. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: ["C2", "C2.2", "computation", "C2.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000182",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.2-C: interpret epsilon/M bands geometrically. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C2.2 Definition of limit at infinity.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.2-C as a computation study unit: interpret epsilon/M bands geometrically. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ],
      tags: ["C2", "C2.2", "computation", "C2.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C2.3-P: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "\\therefore Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the proof role and the section C2.3 Proving limits from the definition.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.3-P as a proof study unit: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      tags: ["C2", "C2.3", "proof", "C2.3-P", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C2.3-P: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the proof role and the section C2.3 Proving limits from the definition.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.3-P as a proof study unit: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      tags: ["C2", "C2.3", "proof", "C2.3-P", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000183",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C2.3-P: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon. Choose the statement that matches the notes and the exam move.",
      promptLatex: "\\therefore Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001823-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001823-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001823-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001823-3"]
      },
      hints: [
        "Use the proof role and the section C2.3 Proving limits from the definition.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.3-P as a proof study unit: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ],
      tags: ["C2", "C2.3", "proof", "C2.3-P", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.3-C: construct epsilon/M proofs for rational and reciprocal functions. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.3 Proving limits from the definition.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.3-C as a computation study unit: construct epsilon/M proofs for rational and reciprocal functions. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: ["C2", "C2.3", "computation", "C2.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.3-C: construct epsilon/M proofs for rational and reciprocal functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C2.3 Proving limits from the definition.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.3-C as a computation study unit: construct epsilon/M proofs for rational and reciprocal functions. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: ["C2", "C2.3", "computation", "C2.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.3-C: construct epsilon/M proofs for rational and reciprocal functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001833-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001833-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001833-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001833-3"]
      },
      hints: [
        "Use the computation role and the section C2.3 Proving limits from the definition.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.3-C as a computation study unit: construct epsilon/M proofs for rational and reciprocal functions. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: ["C2", "C2.3", "computation", "C2.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.3-C: construct epsilon/M proofs for rational and reciprocal functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C2.3 Proving limits from the definition.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.3-C as a computation study unit: construct epsilon/M proofs for rational and reciprocal functions. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: ["C2", "C2.3", "computation", "C2.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000184",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.3-C: construct epsilon/M proofs for rational and reciprocal functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C2.3 Proving limits from the definition.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.3-C as a computation study unit: construct epsilon/M proofs for rational and reciprocal functions. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ],
      tags: ["C2", "C2.3", "computation", "C2.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "Typed LaTeX answer. C2.4-P: MATH1141-only proofs of limit laws. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "\\therefore Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the proof role and the section C2.4 Proofs of basic limit results.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.4-P as a proof study unit: MATH1141-only proofs of limit laws. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      tags: ["C2", "C2.4", "proof", "C2.4-P", "exam-style"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000001842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000185",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown:
        "Exam-style computation. C2.4-P: MATH1141-only proofs of limit laws. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the proof role and the section C2.4 Proofs of basic limit results.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.4-P as a proof study unit: MATH1141-only proofs of limit laws. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ],
      tags: ["C2", "C2.4", "proof", "C2.4-P", "exam-style"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000001851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C2.4-H: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.4 Proofs of basic limit results.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.4-H as a theorem study unit: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      tags: ["C2", "C2.4", "theorem", "C2.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C2.4-H: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C2.4 Proofs of basic limit results.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.4-H as a theorem study unit: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      tags: ["C2", "C2.4", "theorem", "C2.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000186",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C2.4-H: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001853-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001853-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001853-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001853-3"]
      },
      hints: [
        "Use the theorem role and the section C2.4 Proofs of basic limit results.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.4-H as a theorem study unit: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ],
      tags: ["C2", "C2.4", "theorem", "C2.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-D: left-hand limit; right-hand limit; two-sided limit; continuity via limits. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-D as a definition study unit: left-hand limit; right-hand limit; two-sided limit; continuity via limits. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: ["C2", "C2.5", "definition", "C2.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.5-D: left-hand limit; right-hand limit; two-sided limit; continuity via limits. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-D as a definition study unit: left-hand limit; right-hand limit; two-sided limit; continuity via limits. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: ["C2", "C2.5", "definition", "C2.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.5-D: left-hand limit; right-hand limit; two-sided limit; continuity via limits. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001863-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001863-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001863-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001863-3"]
      },
      hints: [
        "Use the definition role and the section C2.5 Limits at a point.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.5-D as a definition study unit: left-hand limit; right-hand limit; two-sided limit; continuity via limits. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: ["C2", "C2.5", "definition", "C2.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-D: left-hand limit; right-hand limit; two-sided limit; continuity via limits. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-D as a definition study unit: left-hand limit; right-hand limit; two-sided limit; continuity via limits. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: ["C2", "C2.5", "definition", "C2.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000187",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-D: left-hand limit; right-hand limit; two-sided limit; continuity via limits. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-D as a definition study unit: left-hand limit; right-hand limit; two-sided limit; continuity via limits. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ],
      tags: ["C2", "C2.5", "definition", "C2.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-T: left-hand, right-hand and two-sided limits. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a definition study unit: left-hand, right-hand and two-sided limits. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "definition", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.5-T: left-hand, right-hand and two-sided limits. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a definition study unit: left-hand, right-hand and two-sided limits. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "definition", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.5-T: left-hand, right-hand and two-sided limits. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001873-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001873-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001873-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001873-3"]
      },
      hints: [
        "Use the definition role and the section C2.5 Limits at a point.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.5-T as a definition study unit: left-hand, right-hand and two-sided limits. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "definition", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-T: left-hand, right-hand and two-sided limits. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a definition study unit: left-hand, right-hand and two-sided limits. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "definition", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000188",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-T: left-hand, right-hand and two-sided limits. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a definition study unit: left-hand, right-hand and two-sided limits. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "definition", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-T: limits and continuous functions. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a theorem study unit: limits and continuous functions. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.5-T: limits and continuous functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a theorem study unit: limits and continuous functions. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.5-T: limits and continuous functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001883-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001883-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001883-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001883-3"]
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.5-T as a theorem study unit: limits and continuous functions. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-T: limits and continuous functions. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a theorem study unit: limits and continuous functions. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000189",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-T: limits and continuous functions. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a theorem study unit: limits and continuous functions. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-T: rules for limits at a point. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a theorem study unit: rules for limits at a point. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.5-T: rules for limits at a point. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a theorem study unit: rules for limits at a point. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.5-T: rules for limits at a point. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001893-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001893-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001893-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001893-3"]
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.5-T as a theorem study unit: rules for limits at a point. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.5-T: rules for limits at a point. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a theorem study unit: rules for limits at a point. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000190",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.5-T: rules for limits at a point. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-T as a theorem study unit: rules for limits at a point. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-H: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-H as a theorem study unit: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.5-H: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-H as a theorem study unit: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.5-H: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001903-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001903-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001903-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001903-3"]
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.5-H as a theorem study unit: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.5-H: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-H as a theorem study unit: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000191",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C2.5-H: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000009042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-H as a theorem study unit: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ],
      tags: ["C2", "C2.5", "theorem", "C2.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-C: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-C as a computation study unit: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: ["C2", "C2.5", "computation", "C2.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C2.5-C: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-C as a computation study unit: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: ["C2", "C2.5", "computation", "C2.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C2.5-C: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001913-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001913-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001913-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001913-3"]
      },
      hints: [
        "Use the computation role and the section C2.5 Limits at a point.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.5-C as a computation study unit: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: ["C2", "C2.5", "computation", "C2.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-C: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-C as a computation study unit: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: ["C2", "C2.5", "computation", "C2.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000192",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C2.5-C: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.5 Limits at a point.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.5-C as a computation study unit: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ],
      tags: ["C2", "C2.5", "computation", "C2.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C2.6-A: Maple limit syntax and graph-supported limit exploration. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C2.6 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.6-A as a application study unit: Maple limit syntax and graph-supported limit exploration. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      tags: ["C2", "C2.6", "application", "C2.6-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C2.6-A: Maple limit syntax and graph-supported limit exploration. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C2.6 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.6-A as a application study unit: Maple limit syntax and graph-supported limit exploration. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      tags: ["C2", "C2.6", "application", "C2.6-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000193",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C2.6-A: Maple limit syntax and graph-supported limit exploration. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001923-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001923-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001923-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001923-3"]
      },
      hints: [
        "Use the application role and the section C2.6 Maple notes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.6-A as a application study unit: Maple limit syntax and graph-supported limit exploration. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ],
      tags: ["C2", "C2.6", "application", "C2.6-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C2.P-Q: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple. State whether the limit is two-sided, one-sided, infinite, or does not exist.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C2.P Problems for Chapter 2.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.P-Q as a computation study unit: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      tags: ["C2", "C2.P", "computation", "C2.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C2.P-Q: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C2.P Problems for Chapter 2.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C2.P-Q as a computation study unit: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      tags: ["C2", "C2.P", "computation", "C2.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000009",
      subTopicId: "00000003-0000-4000-8000-000000000194",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C2.P-Q: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001933-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required."
        },
        {
          id: "00000007-0000-4000-8000-000000001933-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001933-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001933-3"]
      },
      hints: [
        "Use the computation role and the section C2.P Problems for Chapter 2.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C2.P-Q as a computation study unit: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple. Start from $\\lim_{x\\to a}f(x)=L$, apply the chapter method (Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.), and avoid the common trap: Substituting into a discontinuous expression without simplification.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ],
      tags: ["C2", "C2.P", "computation", "C2.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000009",
      title: "C2 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725",
        "00000007-0000-4000-8000-000000001731"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ],
      tags: ["C2", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "limit-explorer",
      title: "C2: Limit Explorer",
      promptMarkdown:
        "Use the limit explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "function-inequality-refresher",
      title: "C2: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C2",
      topicId: "00000002-0000-4000-8000-000000000009",
      widgetKey: "maple-sandbox",
      title: "C2: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2",
          note: "C2"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000001721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001721",
      title: "C2.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001722",
      title: "C2.1-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001723",
      title: "C2.1-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001724",
      title: "C2.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001725",
      title: "C2.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001731",
      title: "C2.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001732",
      title: "C2.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001733",
      title: "C2.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001734",
      title: "C2.1-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001735",
      title: "C2.1-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001741",
      title: "C2.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001742",
      title: "C2.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001743",
      title: "C2.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001744",
      title: "C2.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001745",
      title: "C2.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001751",
      title: "C2.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001752",
      title: "C2.1-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001753",
      title: "C2.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001754",
      title: "C2.1-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001755",
      title: "C2.1-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001761",
      title: "C2.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001762",
      title: "C2.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001763",
      title: "C2.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001764",
      title: "C2.1-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001765",
      title: "C2.1-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001771",
      title: "C2.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001772",
      title: "C2.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001773",
      title: "C2.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001774",
      title: "C2.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001775",
      title: "C2.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001781",
      title: "C2.1-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001782",
      title: "C2.1-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001783",
      title: "C2.1-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001784",
      title: "C2.1-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001785",
      title: "C2.1-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001791",
      title: "C2.1-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001792",
      title: "C2.1-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001793",
      title: "C2.1-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001794",
      title: "C2.1-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001795",
      title: "C2.1-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.1",
          note: "C2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001801",
      title: "C2.2-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001802",
      title: "C2.2-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001803",
      title: "C2.2-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001804",
      title: "C2.2-D answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001805",
      title: "C2.2-D answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001811",
      title: "C2.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001812",
      title: "C2.2-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001813",
      title: "C2.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001814",
      title: "C2.2-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001815",
      title: "C2.2-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.2",
          note: "C2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001821",
      title: "C2.3-P answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001822",
      title: "C2.3-P answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001823",
      title: "C2.3-P answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001831",
      title: "C2.3-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001832",
      title: "C2.3-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001833",
      title: "C2.3-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001834",
      title: "C2.3-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001835",
      title: "C2.3-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.3",
          note: "C2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001841",
      title: "C2.4-P answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001842",
      title: "C2.4-P answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001851",
      title: "C2.4-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001852",
      title: "C2.4-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001853",
      title: "C2.4-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.4",
          note: "C2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001861",
      title: "C2.5-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001862",
      title: "C2.5-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001863",
      title: "C2.5-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001864",
      title: "C2.5-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001865",
      title: "C2.5-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001871",
      title: "C2.5-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001872",
      title: "C2.5-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001873",
      title: "C2.5-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001874",
      title: "C2.5-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001875",
      title: "C2.5-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001881",
      title: "C2.5-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001882",
      title: "C2.5-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001883",
      title: "C2.5-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001884",
      title: "C2.5-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001885",
      title: "C2.5-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001891",
      title: "C2.5-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001892",
      title: "C2.5-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001893",
      title: "C2.5-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001894",
      title: "C2.5-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001895",
      title: "C2.5-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001901",
      title: "C2.5-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001902",
      title: "C2.5-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001903",
      title: "C2.5-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001904",
      title: "C2.5-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001905",
      title: "C2.5-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001911",
      title: "C2.5-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001912",
      title: "C2.5-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001913",
      title: "C2.5-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001914",
      title: "C2.5-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001915",
      title: "C2.5-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.5",
          note: "C2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001921",
      title: "C2.6-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001922",
      title: "C2.6-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001923",
      title: "C2.6-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.6",
          note: "C2.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001931",
      title: "C2.P-Q answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001932",
      title: "C2.P-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001933",
      title: "C2.P-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C2.P",
          note: "C2.P-Q"
        }
      ]
    }
  ],
  latexInputExamples: [
    {
      id: "00000015-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "fraction",
      label: "Fraction",
      latex: "\\frac{a}{b}",
      renderedHint: "Use braces around numerator and denominator."
    },
    {
      id: "00000015-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "root",
      label: "Square root",
      latex: "\\sqrt{x}",
      renderedHint: "Use \\sqrt{...} for radicals."
    },
    {
      id: "00000015-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "power",
      label: "Power",
      latex: "x^2",
      renderedHint: "Use ^ for exponents."
    },
    {
      id: "00000015-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "vector",
      label: "Vector",
      latex: "(1,-2,3)",
      renderedHint: "Separate vector components with commas."
    },
    {
      id: "00000015-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "matrix",
      label: "Matrix",
      latex: "1,0;0,1",
      renderedHint: "Separate rows with semicolons in answer fields."
    },
    {
      id: "00000015-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "trig",
      label: "Trigonometry",
      latex: "\\sin x",
      renderedHint: "Use backslash commands for trig functions."
    },
    {
      id: "00000015-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "limit",
      label: "Limit",
      latex: "\\lim_{x\\to a}f(x)",
      renderedHint: "Use subscript braces for the approach statement."
    },
    {
      id: "00000015-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "derivative",
      label: "Derivative",
      latex: "\\frac{d}{dx}x^2",
      renderedHint: "Use a fraction for Leibniz notation."
    },
    {
      id: "00000015-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "integral",
      label: "Integral",
      latex: "\\int x\\,dx",
      renderedHint: "Include dx and constants where required."
    },
    {
      id: "00000015-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "complex",
      label: "Complex",
      latex: "r(\\cos\\theta+i\\sin\\theta)",
      renderedHint: "Use i for the imaginary unit."
    }
  ],
  bossFight: {
    id: "00000008-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c2-boss",
    title: "C2 Boss Fight: Limits",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000009",
    questionIds: [
      "00000007-0000-4000-8000-000000001721",
      "00000007-0000-4000-8000-000000001722",
      "00000007-0000-4000-8000-000000001723",
      "00000007-0000-4000-8000-000000001724",
      "00000007-0000-4000-8000-000000001725",
      "00000007-0000-4000-8000-000000001731",
      "00000007-0000-4000-8000-000000001732",
      "00000007-0000-4000-8000-000000001733",
      "00000007-0000-4000-8000-000000001741",
      "00000007-0000-4000-8000-000000001742"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000010"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2",
        note: "C2"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C2.1-D#173",
      code: "C2.1-D",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001721",
        "00000007-0000-4000-8000-000000001722",
        "00000007-0000-4000-8000-000000001723",
        "00000007-0000-4000-8000-000000001724",
        "00000007-0000-4000-8000-000000001725"
      ]
    },
    {
      leafKey: "C2.1-T#174",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733",
        "00000007-0000-4000-8000-000000001734",
        "00000007-0000-4000-8000-000000001735"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001731",
        "00000007-0000-4000-8000-000000001732",
        "00000007-0000-4000-8000-000000001733"
      ]
    },
    {
      leafKey: "C2.1-T#175",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001741",
        "00000007-0000-4000-8000-000000001742",
        "00000007-0000-4000-8000-000000001743",
        "00000007-0000-4000-8000-000000001744",
        "00000007-0000-4000-8000-000000001745"
      ]
    },
    {
      leafKey: "C2.1-T#176",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753",
        "00000007-0000-4000-8000-000000001754",
        "00000007-0000-4000-8000-000000001755"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001751",
        "00000007-0000-4000-8000-000000001752",
        "00000007-0000-4000-8000-000000001753",
        "00000007-0000-4000-8000-000000001754",
        "00000007-0000-4000-8000-000000001755"
      ]
    },
    {
      leafKey: "C2.1-T#177",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763",
        "00000007-0000-4000-8000-000000001764",
        "00000007-0000-4000-8000-000000001765"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001761",
        "00000007-0000-4000-8000-000000001762",
        "00000007-0000-4000-8000-000000001763"
      ]
    },
    {
      leafKey: "C2.1-T#178",
      code: "C2.1-T",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772",
        "00000007-0000-4000-8000-000000001773",
        "00000007-0000-4000-8000-000000001774",
        "00000007-0000-4000-8000-000000001775"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001771",
        "00000007-0000-4000-8000-000000001772",
        "00000007-0000-4000-8000-000000001773",
        "00000007-0000-4000-8000-000000001774",
        "00000007-0000-4000-8000-000000001775"
      ]
    },
    {
      leafKey: "C2.1-H#179",
      code: "C2.1-H",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783",
        "00000007-0000-4000-8000-000000001784",
        "00000007-0000-4000-8000-000000001785"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001781",
        "00000007-0000-4000-8000-000000001782",
        "00000007-0000-4000-8000-000000001783"
      ]
    },
    {
      leafKey: "C2.1-C#180",
      code: "C2.1-C",
      chapterCode: "C2",
      sectionCode: "C2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001791",
        "00000007-0000-4000-8000-000000001792",
        "00000007-0000-4000-8000-000000001793",
        "00000007-0000-4000-8000-000000001794",
        "00000007-0000-4000-8000-000000001795"
      ]
    },
    {
      leafKey: "C2.2-D#181",
      code: "C2.2-D",
      chapterCode: "C2",
      sectionCode: "C2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803",
        "00000007-0000-4000-8000-000000001804",
        "00000007-0000-4000-8000-000000001805"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001801",
        "00000007-0000-4000-8000-000000001802",
        "00000007-0000-4000-8000-000000001803"
      ]
    },
    {
      leafKey: "C2.2-C#182",
      code: "C2.2-C",
      chapterCode: "C2",
      sectionCode: "C2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813",
        "00000007-0000-4000-8000-000000001814",
        "00000007-0000-4000-8000-000000001815"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001811",
        "00000007-0000-4000-8000-000000001812",
        "00000007-0000-4000-8000-000000001813"
      ]
    },
    {
      leafKey: "C2.3-P#183",
      code: "C2.3-P",
      chapterCode: "C2",
      sectionCode: "C2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001821",
        "00000007-0000-4000-8000-000000001822",
        "00000007-0000-4000-8000-000000001823"
      ]
    },
    {
      leafKey: "C2.3-C#184",
      code: "C2.3-C",
      chapterCode: "C2",
      sectionCode: "C2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833",
        "00000007-0000-4000-8000-000000001834",
        "00000007-0000-4000-8000-000000001835"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001831",
        "00000007-0000-4000-8000-000000001832",
        "00000007-0000-4000-8000-000000001833"
      ]
    },
    {
      leafKey: "C2.4-P#185",
      code: "C2.4-P",
      chapterCode: "C2",
      sectionCode: "C2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842"
      ],
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001841",
        "00000007-0000-4000-8000-000000001842"
      ]
    },
    {
      leafKey: "C2.4-H#186",
      code: "C2.4-H",
      chapterCode: "C2",
      sectionCode: "C2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001851",
        "00000007-0000-4000-8000-000000001852",
        "00000007-0000-4000-8000-000000001853"
      ]
    },
    {
      leafKey: "C2.5-D#187",
      code: "C2.5-D",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863",
        "00000007-0000-4000-8000-000000001864",
        "00000007-0000-4000-8000-000000001865"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001861",
        "00000007-0000-4000-8000-000000001862",
        "00000007-0000-4000-8000-000000001863",
        "00000007-0000-4000-8000-000000001864",
        "00000007-0000-4000-8000-000000001865"
      ]
    },
    {
      leafKey: "C2.5-T#188",
      code: "C2.5-T",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001871",
        "00000007-0000-4000-8000-000000001872",
        "00000007-0000-4000-8000-000000001873",
        "00000007-0000-4000-8000-000000001874",
        "00000007-0000-4000-8000-000000001875"
      ]
    },
    {
      leafKey: "C2.5-T#189",
      code: "C2.5-T",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001884",
        "00000007-0000-4000-8000-000000001885"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001881",
        "00000007-0000-4000-8000-000000001882",
        "00000007-0000-4000-8000-000000001883",
        "00000007-0000-4000-8000-000000001884",
        "00000007-0000-4000-8000-000000001885"
      ]
    },
    {
      leafKey: "C2.5-T#190",
      code: "C2.5-T",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893",
        "00000007-0000-4000-8000-000000001894",
        "00000007-0000-4000-8000-000000001895"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001891",
        "00000007-0000-4000-8000-000000001892",
        "00000007-0000-4000-8000-000000001893"
      ]
    },
    {
      leafKey: "C2.5-H#191",
      code: "C2.5-H",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903",
        "00000007-0000-4000-8000-000000001904",
        "00000007-0000-4000-8000-000000001905"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001901",
        "00000007-0000-4000-8000-000000001902",
        "00000007-0000-4000-8000-000000001903"
      ]
    },
    {
      leafKey: "C2.5-C#192",
      code: "C2.5-C",
      chapterCode: "C2",
      sectionCode: "C2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001914",
        "00000007-0000-4000-8000-000000001915"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001911",
        "00000007-0000-4000-8000-000000001912",
        "00000007-0000-4000-8000-000000001913",
        "00000007-0000-4000-8000-000000001914",
        "00000007-0000-4000-8000-000000001915"
      ]
    },
    {
      leafKey: "C2.6-A#193",
      code: "C2.6-A",
      chapterCode: "C2",
      sectionCode: "C2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001921",
        "00000007-0000-4000-8000-000000001922",
        "00000007-0000-4000-8000-000000001923"
      ]
    },
    {
      leafKey: "C2.P-Q#194",
      code: "C2.P-Q",
      chapterCode: "C2",
      sectionCode: "C2.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001931",
        "00000007-0000-4000-8000-000000001932",
        "00000007-0000-4000-8000-000000001933"
      ]
    }
  ]
};
