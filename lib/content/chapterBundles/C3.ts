import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000010",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C3",
    strand: "calculus",
    title: "Properties of Continuous Functions",
    order: 10,
    topicIds: ["00000002-0000-4000-8000-000000000010"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C3",
        note: "C3"
      }
    ],
    summary: "Full-course study track for Properties of Continuous Functions."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000010",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C3",
    strand: "calculus",
    course: "shared",
    title: "Properties of Continuous Functions",
    summary:
      "sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. prove or classify continuity of combined functions. continuity on open, closed, and half-open intervals.",
    order: 10,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000009"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000195",
      "00000003-0000-4000-8000-000000000196",
      "00000003-0000-4000-8000-000000000197",
      "00000003-0000-4000-8000-000000000198",
      "00000003-0000-4000-8000-000000000199",
      "00000003-0000-4000-8000-000000000200",
      "00000003-0000-4000-8000-000000000201",
      "00000003-0000-4000-8000-000000000202",
      "00000003-0000-4000-8000-000000000203"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C3",
        note: "C3"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.1-H",
      title:
        "Theorem/proposition family: sums, products, quotients, scalar multiples, and compositions of continuous funct...",
      order: 195,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.1 Combining continuous functions and is included as an exam-ready study unit for C3. Properties of Continuous Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.1-C",
      title: "Worked examples: prove or classify continuity of combined functions",
      order: 196,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove or classify continuity of combined functions. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.1 Combining continuous functions and is included as an exam-ready study unit for C3. Properties of Continuous Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.2-D",
      title: "Definitions: continuity on open, closed, and half-open intervals",
      order: 197,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. continuity on open, closed, and half-open intervals. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.2 Continuity on intervals and is included as an exam-ready study unit for C3. Properties of Continuous Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.2-C",
      title:
        "Worked examples: determine interval continuity for piecewise and restricted-domain functions",
      order: 198,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. determine interval continuity for piecewise and restricted-domain functions. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.2 Continuity on intervals and is included as an exam-ready study unit for C3. Properties of Continuous Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.3-H",
      title: "Theorem: intermediate value theorem and existence of roots/solutions",
      order: 199,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001984",
        "00000007-0000-4000-8000-000000001985"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. intermediate value theorem and existence of roots/solutions. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.3 Intermediate value theorem and is included as an exam-ready study unit for C3. Properties of Continuous Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.3-C",
      title: "Worked examples: prove existence of solutions",
      order: 200,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001994",
        "00000007-0000-4000-8000-000000001995"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove existence of solutions; locate roots using sign changes and continuity. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.3 Intermediate value theorem and is included as an exam-ready study unit for C3. Properties of Continuous Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.4-H",
      title: "Theorem/corollary family: maximum-minimum theorem",
      order: 201,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003",
        "00000007-0000-4000-8000-000000002004",
        "00000007-0000-4000-8000-000000002005"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.4 Maximum-minimum theorem and is included as an exam-ready study unit for C3. Properties of Continuous Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.4-C",
      title: "Worked examples: identify why hypotheses matter",
      order: 202,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013",
        "00000007-0000-4000-8000-000000002014",
        "00000007-0000-4000-8000-000000002015"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. identify why hypotheses matter; find guaranteed extrema. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.4 Maximum-minimum theorem and is included as an exam-ready study unit for C3. Properties of Continuous Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      code: "C3.P-Q",
      title:
        "Practice categories: continuity combinations, interval continuity, IVT, maximum-minimum theorem",
      order: 203,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. continuity combinations, interval continuity, IVT, maximum-minimum theorem. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.P Problems for Chapter 3 and is included as an exam-ready study unit for C3. Properties of Continuous Functions."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      inventoryCode: "C3.1-H",
      kind: "theorem",
      title: "C3.1-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.1 Combining continuous functions and is included as an exam-ready study unit for C3. Properties of Continuous Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      inventoryCode: "C3.1-C",
      kind: "computation",
      title: "C3.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove or classify continuity of combined functions. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.1 Combining continuous functions and is included as an exam-ready study unit for C3. Properties of Continuous Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      inventoryCode: "C3.2-D",
      kind: "definition",
      title: "C3.2-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. continuity on open, closed, and half-open intervals. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.2 Continuity on intervals and is included as an exam-ready study unit for C3. Properties of Continuous Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      inventoryCode: "C3.2-C",
      kind: "computation",
      title: "C3.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. determine interval continuity for piecewise and restricted-domain functions. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.2 Continuity on intervals and is included as an exam-ready study unit for C3. Properties of Continuous Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      inventoryCode: "C3.3-H",
      kind: "theorem",
      title: "C3.3-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. intermediate value theorem and existence of roots/solutions. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.3 Intermediate value theorem and is included as an exam-ready study unit for C3. Properties of Continuous Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "continuity-ivt",
      questionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001984",
        "00000007-0000-4000-8000-000000001985"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      inventoryCode: "C3.3-C",
      kind: "computation",
      title: "C3.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove existence of solutions; locate roots using sign changes and continuity. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.3 Intermediate value theorem and is included as an exam-ready study unit for C3. Properties of Continuous Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "continuity-ivt",
      questionIds: [
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001994",
        "00000007-0000-4000-8000-000000001995"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      inventoryCode: "C3.4-H",
      kind: "theorem",
      title: "C3.4-H Theorem/corollary family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.4 Maximum-minimum theorem and is included as an exam-ready study unit for C3. Properties of Continuous Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003",
        "00000007-0000-4000-8000-000000002004",
        "00000007-0000-4000-8000-000000002005"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      inventoryCode: "C3.4-C",
      kind: "computation",
      title: "C3.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. identify why hypotheses matter; find guaranteed extrema. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.4 Maximum-minimum theorem and is included as an exam-ready study unit for C3. Properties of Continuous Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "continuity-ivt",
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013",
        "00000007-0000-4000-8000-000000002014",
        "00000007-0000-4000-8000-000000002015"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      inventoryCode: "C3.P-Q",
      kind: "computation",
      title: "C3.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. continuity combinations, interval continuity, IVT, maximum-minimum theorem. Core method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval. Formal anchor: $f\\text{ continuous at }a$. Common trap: Applying IVT without continuity on a closed interval. Exam move: Name the theorem and verify its hypotheses before using it. This lesson is tied to C3.P Problems for Chapter 3 and is included as an exam-ready study unit for C3. Properties of Continuous Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "continuity-ivt",
      questionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      inventoryCode: "C3.1-H",
      title: "Worked example for C3.1-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C3.1 Combining continuous functions.",
        "Write the formal anchor first: $f\\text{ continuous at }a$.",
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the theorem and verify its hypotheses before using it."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      inventoryCode: "C3.1-C",
      title: "Worked example for C3.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: prove or classify continuity of combined functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C3.1 Combining continuous functions.",
        "Write the formal anchor first: $f\\text{ continuous at }a$.",
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the theorem and verify its hypotheses before using it."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      inventoryCode: "C3.2-D",
      title: "Worked example for C3.2-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: continuity on open, closed, and half-open intervals.",
      stepsMarkdown: [
        "Identify the item as a definition task from C3.2 Continuity on intervals.",
        "Write the formal anchor first: $f\\text{ continuous at }a$.",
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the theorem and verify its hypotheses before using it."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      inventoryCode: "C3.2-C",
      title: "Worked example for C3.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: determine interval continuity for piecewise and restricted-domain functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C3.2 Continuity on intervals.",
        "Write the formal anchor first: $f\\text{ continuous at }a$.",
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the theorem and verify its hypotheses before using it."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      inventoryCode: "C3.3-H",
      title: "Worked example for C3.3-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: intermediate value theorem and existence of roots/solutions.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C3.3 Intermediate value theorem.",
        "Write the formal anchor first: $f\\text{ continuous at }a$.",
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the theorem and verify its hypotheses before using it."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      inventoryCode: "C3.3-C",
      title: "Worked example for C3.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: prove existence of solutions; locate roots using sign changes and continuity.",
      stepsMarkdown: [
        "Identify the item as a computation task from C3.3 Intermediate value theorem.",
        "Write the formal anchor first: $f\\text{ continuous at }a$.",
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the theorem and verify its hypotheses before using it."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      inventoryCode: "C3.4-H",
      title: "Worked example for C3.4-H",
      promptMarkdown:
        "Use the notes' theorem/corollary family material to handle: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C3.4 Maximum-minimum theorem.",
        "Write the formal anchor first: $f\\text{ continuous at }a$.",
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the theorem and verify its hypotheses before using it."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      inventoryCode: "C3.4-C",
      title: "Worked example for C3.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: identify why hypotheses matter; find guaranteed extrema.",
      stepsMarkdown: [
        "Identify the item as a computation task from C3.4 Maximum-minimum theorem.",
        "Write the formal anchor first: $f\\text{ continuous at }a$.",
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the theorem and verify its hypotheses before using it."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      inventoryCode: "C3.P-Q",
      title: "Worked example for C3.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: continuity combinations, interval continuity, IVT, maximum-minimum theorem.",
      stepsMarkdown: [
        "Identify the item as a computation task from C3.P Problems for Chapter 3.",
        "Write the formal anchor first: $f\\text{ continuous at }a$.",
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the theorem and verify its hypotheses before using it."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      inventoryCode: "C3.1-H",
      title: "Practice set: C3.1-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000196",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      inventoryCode: "C3.1-C",
      title: "Practice set: C3.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000197",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      inventoryCode: "C3.2-D",
      title: "Practice set: C3.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000198",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      inventoryCode: "C3.2-C",
      title: "Practice set: C3.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000199",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      inventoryCode: "C3.3-H",
      title: "Practice set: C3.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001984",
        "00000007-0000-4000-8000-000000001985"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000200",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      inventoryCode: "C3.3-C",
      title: "Practice set: C3.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001994",
        "00000007-0000-4000-8000-000000001995"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      inventoryCode: "C3.4-H",
      title: "Practice set: C3.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003",
        "00000007-0000-4000-8000-000000002004",
        "00000007-0000-4000-8000-000000002005"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      inventoryCode: "C3.4-C",
      title: "Practice set: C3.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013",
        "00000007-0000-4000-8000-000000002014",
        "00000007-0000-4000-8000-000000002015"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000010",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      inventoryCode: "C3.P-Q",
      title: "Practice set: C3.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.1-H: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C3.1 Combining continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.1-H as a theorem study unit: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      tags: ["C3", "C3.1", "theorem", "C3.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C3.1-H: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C3.1 Combining continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.1-H as a theorem study unit: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      tags: ["C3", "C3.1", "theorem", "C3.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C3.1-H: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001943-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval."
        },
        {
          id: "00000007-0000-4000-8000-000000001943-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001943-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001943-3"]
      },
      hints: [
        "Use the theorem role and the section C3.1 Combining continuous functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C3.1-H as a theorem study unit: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      tags: ["C3", "C3.1", "theorem", "C3.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.1-H: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C3.1 Combining continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.1-H as a theorem study unit: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      tags: ["C3", "C3.1", "theorem", "C3.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000195",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.1-H: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C3.1 Combining continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.1-H as a theorem study unit: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ],
      tags: ["C3", "C3.1", "theorem", "C3.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.1-C: prove or classify continuity of combined functions. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C3.1 Combining continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.1-C as a computation study unit: prove or classify continuity of combined functions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      tags: ["C3", "C3.1", "computation", "C3.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C3.1-C: prove or classify continuity of combined functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C3.1 Combining continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.1-C as a computation study unit: prove or classify continuity of combined functions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      tags: ["C3", "C3.1", "computation", "C3.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C3.1-C: prove or classify continuity of combined functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001953-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval."
        },
        {
          id: "00000007-0000-4000-8000-000000001953-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001953-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001953-3"]
      },
      hints: [
        "Use the computation role and the section C3.1 Combining continuous functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C3.1-C as a computation study unit: prove or classify continuity of combined functions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      tags: ["C3", "C3.1", "computation", "C3.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.1-C: prove or classify continuity of combined functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C3.1 Combining continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.1-C as a computation study unit: prove or classify continuity of combined functions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      tags: ["C3", "C3.1", "computation", "C3.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000196",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.1-C: prove or classify continuity of combined functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C3.1 Combining continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.1-C as a computation study unit: prove or classify continuity of combined functions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ],
      tags: ["C3", "C3.1", "computation", "C3.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.2-D: continuity on open, closed, and half-open intervals. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C3.2 Continuity on intervals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.2-D as a definition study unit: continuity on open, closed, and half-open intervals. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      tags: ["C3", "C3.2", "definition", "C3.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C3.2-D: continuity on open, closed, and half-open intervals. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C3.2 Continuity on intervals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.2-D as a definition study unit: continuity on open, closed, and half-open intervals. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      tags: ["C3", "C3.2", "definition", "C3.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C3.2-D: continuity on open, closed, and half-open intervals. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001963-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval."
        },
        {
          id: "00000007-0000-4000-8000-000000001963-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001963-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001963-3"]
      },
      hints: [
        "Use the definition role and the section C3.2 Continuity on intervals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C3.2-D as a definition study unit: continuity on open, closed, and half-open intervals. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      tags: ["C3", "C3.2", "definition", "C3.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.2-D: continuity on open, closed, and half-open intervals. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C3.2 Continuity on intervals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.2-D as a definition study unit: continuity on open, closed, and half-open intervals. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      tags: ["C3", "C3.2", "definition", "C3.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000197",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.2-D: continuity on open, closed, and half-open intervals. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C3.2 Continuity on intervals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.2-D as a definition study unit: continuity on open, closed, and half-open intervals. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ],
      tags: ["C3", "C3.2", "definition", "C3.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.2-C: determine interval continuity for piecewise and restricted-domain functions. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C3.2 Continuity on intervals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.2-C as a computation study unit: determine interval continuity for piecewise and restricted-domain functions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      tags: ["C3", "C3.2", "computation", "C3.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C3.2-C: determine interval continuity for piecewise and restricted-domain functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C3.2 Continuity on intervals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.2-C as a computation study unit: determine interval continuity for piecewise and restricted-domain functions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      tags: ["C3", "C3.2", "computation", "C3.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C3.2-C: determine interval continuity for piecewise and restricted-domain functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001973-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval."
        },
        {
          id: "00000007-0000-4000-8000-000000001973-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001973-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001973-3"]
      },
      hints: [
        "Use the computation role and the section C3.2 Continuity on intervals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C3.2-C as a computation study unit: determine interval continuity for piecewise and restricted-domain functions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      tags: ["C3", "C3.2", "computation", "C3.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.2-C: determine interval continuity for piecewise and restricted-domain functions. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C3.2 Continuity on intervals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.2-C as a computation study unit: determine interval continuity for piecewise and restricted-domain functions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      tags: ["C3", "C3.2", "computation", "C3.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000198",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.2-C: determine interval continuity for piecewise and restricted-domain functions. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C3.2 Continuity on intervals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.2-C as a computation study unit: determine interval continuity for piecewise and restricted-domain functions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ],
      tags: ["C3", "C3.2", "computation", "C3.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.3-H: intermediate value theorem and existence of roots/solutions. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C3.3 Intermediate value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.3-H as a theorem study unit: intermediate value theorem and existence of roots/solutions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      tags: ["C3", "C3.3", "theorem", "C3.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C3.3-H: intermediate value theorem and existence of roots/solutions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C3.3 Intermediate value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.3-H as a theorem study unit: intermediate value theorem and existence of roots/solutions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      tags: ["C3", "C3.3", "theorem", "C3.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C3.3-H: intermediate value theorem and existence of roots/solutions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001983-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval."
        },
        {
          id: "00000007-0000-4000-8000-000000001983-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001983-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001983-3"]
      },
      hints: [
        "Use the theorem role and the section C3.3 Intermediate value theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C3.3-H as a theorem study unit: intermediate value theorem and existence of roots/solutions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      tags: ["C3", "C3.3", "theorem", "C3.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.3-H: intermediate value theorem and existence of roots/solutions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C3.3 Intermediate value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.3-H as a theorem study unit: intermediate value theorem and existence of roots/solutions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      tags: ["C3", "C3.3", "theorem", "C3.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000199",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.3-H: intermediate value theorem and existence of roots/solutions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C3.3 Intermediate value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.3-H as a theorem study unit: intermediate value theorem and existence of roots/solutions. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ],
      tags: ["C3", "C3.3", "theorem", "C3.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.3-C: prove existence of solutions; locate roots using sign changes and continuity. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C3.3 Intermediate value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.3-C as a computation study unit: prove existence of solutions; locate roots using sign changes and continuity. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      tags: ["C3", "C3.3", "computation", "C3.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C3.3-C: prove existence of solutions; locate roots using sign changes and continuity. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C3.3 Intermediate value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.3-C as a computation study unit: prove existence of solutions; locate roots using sign changes and continuity. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      tags: ["C3", "C3.3", "computation", "C3.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C3.3-C: prove existence of solutions; locate roots using sign changes and continuity. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001993-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval."
        },
        {
          id: "00000007-0000-4000-8000-000000001993-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001993-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001993-3"]
      },
      hints: [
        "Use the computation role and the section C3.3 Intermediate value theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C3.3-C as a computation study unit: prove existence of solutions; locate roots using sign changes and continuity. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      tags: ["C3", "C3.3", "computation", "C3.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001994",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.3-C: prove existence of solutions; locate roots using sign changes and continuity. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C3.3 Intermediate value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.3-C as a computation study unit: prove existence of solutions; locate roots using sign changes and continuity. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      tags: ["C3", "C3.3", "computation", "C3.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001995",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000200",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.3-C: prove existence of solutions; locate roots using sign changes and continuity. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C3.3 Intermediate value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.3-C as a computation study unit: prove existence of solutions; locate roots using sign changes and continuity. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ],
      tags: ["C3", "C3.3", "computation", "C3.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.4-H: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C3.4 Maximum-minimum theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.4-H as a theorem study unit: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      tags: ["C3", "C3.4", "theorem", "C3.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C3.4-H: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C3.4 Maximum-minimum theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.4-H as a theorem study unit: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      tags: ["C3", "C3.4", "theorem", "C3.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C3.4-H: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002003-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval."
        },
        {
          id: "00000007-0000-4000-8000-000000002003-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002003-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002003-3"]
      },
      hints: [
        "Use the theorem role and the section C3.4 Maximum-minimum theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C3.4-H as a theorem study unit: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      tags: ["C3", "C3.4", "theorem", "C3.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.4-H: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C3.4 Maximum-minimum theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.4-H as a theorem study unit: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      tags: ["C3", "C3.4", "theorem", "C3.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000201",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.4-H: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C3.4 Maximum-minimum theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.4-H as a theorem study unit: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ],
      tags: ["C3", "C3.4", "theorem", "C3.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.4-C: identify why hypotheses matter; find guaranteed extrema. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C3.4 Maximum-minimum theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.4-C as a computation study unit: identify why hypotheses matter; find guaranteed extrema. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      tags: ["C3", "C3.4", "computation", "C3.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C3.4-C: identify why hypotheses matter; find guaranteed extrema. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C3.4 Maximum-minimum theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.4-C as a computation study unit: identify why hypotheses matter; find guaranteed extrema. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      tags: ["C3", "C3.4", "computation", "C3.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C3.4-C: identify why hypotheses matter; find guaranteed extrema. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002013-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval."
        },
        {
          id: "00000007-0000-4000-8000-000000002013-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002013-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002013-3"]
      },
      hints: [
        "Use the computation role and the section C3.4 Maximum-minimum theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C3.4-C as a computation study unit: identify why hypotheses matter; find guaranteed extrema. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      tags: ["C3", "C3.4", "computation", "C3.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.4-C: identify why hypotheses matter; find guaranteed extrema. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C3.4 Maximum-minimum theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.4-C as a computation study unit: identify why hypotheses matter; find guaranteed extrema. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      tags: ["C3", "C3.4", "computation", "C3.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000202",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.4-C: identify why hypotheses matter; find guaranteed extrema. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C3.4 Maximum-minimum theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.4-C as a computation study unit: identify why hypotheses matter; find guaranteed extrema. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ],
      tags: ["C3", "C3.4", "computation", "C3.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C3.P-Q: continuity combinations, interval continuity, IVT, maximum-minimum theorem. Name the theorem and verify its hypotheses before using it.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["L", "\\lim_{x\\to a}f(x)"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C3.P Problems for Chapter 3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.P-Q as a computation study unit: continuity combinations, interval continuity, IVT, maximum-minimum theorem. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      tags: ["C3", "C3.P", "computation", "C3.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C3.P-Q: continuity combinations, interval continuity, IVT, maximum-minimum theorem. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "12",
      validation: {
        kind: "numeric",
        expected: 12,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C3.P Problems for Chapter 3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.P-Q as a computation study unit: continuity combinations, interval continuity, IVT, maximum-minimum theorem. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      tags: ["C3", "C3.P", "computation", "C3.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C3.P-Q: continuity combinations, interval continuity, IVT, maximum-minimum theorem. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002023-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval."
        },
        {
          id: "00000007-0000-4000-8000-000000002023-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002023-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002023-3"]
      },
      hints: [
        "Use the computation role and the section C3.P Problems for Chapter 3.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C3.P-Q as a computation study unit: continuity combinations, interval continuity, IVT, maximum-minimum theorem. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "L",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      tags: ["C3", "C3.P", "computation", "C3.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.P-Q: continuity combinations, interval continuity, IVT, maximum-minimum theorem. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C3.P Problems for Chapter 3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.P-Q as a computation study unit: continuity combinations, interval continuity, IVT, maximum-minimum theorem. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      tags: ["C3", "C3.P", "computation", "C3.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000010",
      subTopicId: "00000003-0000-4000-8000-000000000203",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C3.P-Q: continuity combinations, interval continuity, IVT, maximum-minimum theorem. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000010042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C3.P Problems for Chapter 3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C3.P-Q as a computation study unit: continuity combinations, interval continuity, IVT, maximum-minimum theorem. Start from $f\\text{ continuous at }a$, apply the chapter method (Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.), and avoid the common trap: Applying IVT without continuity on a closed interval.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ],
      tags: ["C3", "C3.P", "computation", "C3.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000010",
      title: "C3 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945",
        "00000007-0000-4000-8000-000000001951"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3",
          note: "C3"
        }
      ],
      tags: ["C3", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000010",
      widgetKey: "continuity-ivt",
      title: "C3: Continuity Classifier and IVT Visualiser",
      promptMarkdown:
        "Use the continuity classifier and ivt visualiser to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3",
          note: "C3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C3",
      topicId: "00000002-0000-4000-8000-000000000010",
      widgetKey: "function-inequality-refresher",
      title: "C3: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3",
          note: "C3"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000001941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001941",
      title: "C3.1-H answer help",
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
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001942",
      title: "C3.1-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001943",
      title: "C3.1-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001944",
      title: "C3.1-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001945",
      title: "C3.1-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001951",
      title: "C3.1-C answer help",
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
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001952",
      title: "C3.1-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001953",
      title: "C3.1-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001954",
      title: "C3.1-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001955",
      title: "C3.1-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.1",
          note: "C3.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001961",
      title: "C3.2-D answer help",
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
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001962",
      title: "C3.2-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001963",
      title: "C3.2-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001964",
      title: "C3.2-D answer help",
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
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001965",
      title: "C3.2-D answer help",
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
          sectionCode: "C3.2",
          note: "C3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001971",
      title: "C3.2-C answer help",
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
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001972",
      title: "C3.2-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001973",
      title: "C3.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001974",
      title: "C3.2-C answer help",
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
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001975",
      title: "C3.2-C answer help",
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
          sectionCode: "C3.2",
          note: "C3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001981",
      title: "C3.3-H answer help",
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
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001982",
      title: "C3.3-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001983",
      title: "C3.3-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001984",
      title: "C3.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001985",
      title: "C3.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001991",
      title: "C3.3-C answer help",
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
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001992",
      title: "C3.3-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001993",
      title: "C3.3-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001994",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001994",
      title: "C3.3-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001995",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001995",
      title: "C3.3-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.3",
          note: "C3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002001",
      title: "C3.4-H answer help",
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
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002002",
      title: "C3.4-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002003",
      title: "C3.4-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002004",
      title: "C3.4-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002005",
      title: "C3.4-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002011",
      title: "C3.4-C answer help",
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
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002012",
      title: "C3.4-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002013",
      title: "C3.4-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002014",
      title: "C3.4-C answer help",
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
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002015",
      title: "C3.4-C answer help",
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
          sectionCode: "C3.4",
          note: "C3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002021",
      title: "C3.P-Q answer help",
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
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002022",
      title: "C3.P-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002023",
      title: "C3.P-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002024",
      title: "C3.P-Q answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002025",
      title: "C3.P-Q answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C3.P",
          note: "C3.P-Q"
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
    id: "00000008-0000-4000-8000-000000000010",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c3-boss",
    title: "C3 Boss Fight: Properties of Continuous Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000010",
    questionIds: [
      "00000007-0000-4000-8000-000000001941",
      "00000007-0000-4000-8000-000000001942",
      "00000007-0000-4000-8000-000000001943",
      "00000007-0000-4000-8000-000000001951",
      "00000007-0000-4000-8000-000000001952",
      "00000007-0000-4000-8000-000000001953",
      "00000007-0000-4000-8000-000000001961",
      "00000007-0000-4000-8000-000000001962",
      "00000007-0000-4000-8000-000000001963",
      "00000007-0000-4000-8000-000000001964"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000011"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C3",
        note: "C3"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C3.1-H#195",
      code: "C3.1-H",
      chapterCode: "C3",
      sectionCode: "C3.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943",
        "00000007-0000-4000-8000-000000001944",
        "00000007-0000-4000-8000-000000001945"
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
        "00000007-0000-4000-8000-000000001941",
        "00000007-0000-4000-8000-000000001942",
        "00000007-0000-4000-8000-000000001943"
      ]
    },
    {
      leafKey: "C3.1-C#196",
      code: "C3.1-C",
      chapterCode: "C3",
      sectionCode: "C3.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953",
        "00000007-0000-4000-8000-000000001954",
        "00000007-0000-4000-8000-000000001955"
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
        "00000007-0000-4000-8000-000000001951",
        "00000007-0000-4000-8000-000000001952",
        "00000007-0000-4000-8000-000000001953"
      ]
    },
    {
      leafKey: "C3.2-D#197",
      code: "C3.2-D",
      chapterCode: "C3",
      sectionCode: "C3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001961",
        "00000007-0000-4000-8000-000000001962",
        "00000007-0000-4000-8000-000000001963",
        "00000007-0000-4000-8000-000000001964",
        "00000007-0000-4000-8000-000000001965"
      ]
    },
    {
      leafKey: "C3.2-C#198",
      code: "C3.2-C",
      chapterCode: "C3",
      sectionCode: "C3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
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
        "00000007-0000-4000-8000-000000001971",
        "00000007-0000-4000-8000-000000001972",
        "00000007-0000-4000-8000-000000001973",
        "00000007-0000-4000-8000-000000001974",
        "00000007-0000-4000-8000-000000001975"
      ]
    },
    {
      leafKey: "C3.3-H#199",
      code: "C3.3-H",
      chapterCode: "C3",
      sectionCode: "C3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983",
        "00000007-0000-4000-8000-000000001984",
        "00000007-0000-4000-8000-000000001985"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "continuity-ivt",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001981",
        "00000007-0000-4000-8000-000000001982",
        "00000007-0000-4000-8000-000000001983"
      ]
    },
    {
      leafKey: "C3.3-C#200",
      code: "C3.3-C",
      chapterCode: "C3",
      sectionCode: "C3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993",
        "00000007-0000-4000-8000-000000001994",
        "00000007-0000-4000-8000-000000001995"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "continuity-ivt",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001991",
        "00000007-0000-4000-8000-000000001992",
        "00000007-0000-4000-8000-000000001993"
      ]
    },
    {
      leafKey: "C3.4-H#201",
      code: "C3.4-H",
      chapterCode: "C3",
      sectionCode: "C3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003",
        "00000007-0000-4000-8000-000000002004",
        "00000007-0000-4000-8000-000000002005"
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
        "00000007-0000-4000-8000-000000002001",
        "00000007-0000-4000-8000-000000002002",
        "00000007-0000-4000-8000-000000002003"
      ]
    },
    {
      leafKey: "C3.4-C#202",
      code: "C3.4-C",
      chapterCode: "C3",
      sectionCode: "C3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013",
        "00000007-0000-4000-8000-000000002014",
        "00000007-0000-4000-8000-000000002015"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "continuity-ivt",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002011",
        "00000007-0000-4000-8000-000000002012",
        "00000007-0000-4000-8000-000000002013",
        "00000007-0000-4000-8000-000000002014",
        "00000007-0000-4000-8000-000000002015"
      ]
    },
    {
      leafKey: "C3.P-Q#203",
      code: "C3.P-Q",
      chapterCode: "C3",
      sectionCode: "C3.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023",
        "00000007-0000-4000-8000-000000002024",
        "00000007-0000-4000-8000-000000002025"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "continuity-ivt",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002021",
        "00000007-0000-4000-8000-000000002022",
        "00000007-0000-4000-8000-000000002023"
      ]
    }
  ]
};
