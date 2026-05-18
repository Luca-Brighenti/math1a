import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C9",
    strand: "calculus",
    title: "Logarithmic and Exponential Functions",
    order: 16,
    topicIds: ["00000002-0000-4000-8000-000000000016"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C9",
        note: "C9"
      }
    ],
    summary: "Full-course study track for Logarithmic and Exponential Functions."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C9",
    strand: "calculus",
    course: "shared",
    title: "Logarithmic and Exponential Functions",
    summary:
      "power laws and logarithm laws as calculus prerequisites. natural logarithm via integral/area viewpoint where introduced; domain/range. natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links.",
    order: 16,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000015"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000311",
      "00000003-0000-4000-8000-000000000312",
      "00000003-0000-4000-8000-000000000313",
      "00000003-0000-4000-8000-000000000314",
      "00000003-0000-4000-8000-000000000315",
      "00000003-0000-4000-8000-000000000316",
      "00000003-0000-4000-8000-000000000317",
      "00000003-0000-4000-8000-000000000318",
      "00000003-0000-4000-8000-000000000319",
      "00000003-0000-4000-8000-000000000320",
      "00000003-0000-4000-8000-000000000321",
      "00000003-0000-4000-8000-000000000322",
      "00000003-0000-4000-8000-000000000323",
      "00000003-0000-4000-8000-000000000324",
      "00000003-0000-4000-8000-000000000325"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C9",
        note: "C9"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.1-T",
      title: "Topic: power laws and logarithm laws as calculus prerequisites",
      order: 311,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. power laws and logarithm laws as calculus prerequisites. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.1 Powers and logarithms and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.2-D",
      title:
        "Definitions: natural logarithm via integral/area viewpoint where introduced",
      order: 312,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003114",
        "00000007-0000-4000-8000-000000003115"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. natural logarithm via integral/area viewpoint where introduced; domain/range. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.2 Natural logarithm and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.2-H",
      title:
        "Theorem/proposition family: natural logarithm function properties, logarithm laws, monotonicity, derivative, ...",
      order: 313,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123",
        "00000007-0000-4000-8000-000000003124",
        "00000007-0000-4000-8000-000000003125"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.2 Natural logarithm and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.2-C",
      title:
        "Worked examples: simplify logarithms and differentiate/integrate ln-related expressions",
      order: 314,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003134",
        "00000007-0000-4000-8000-000000003135"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. simplify logarithms and differentiate/integrate ln-related expressions. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.2 Natural logarithm and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.3-D",
      title: "Definitions: exponential as inverse of ln",
      order: 315,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003144",
        "00000007-0000-4000-8000-000000003145"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. exponential as inverse of ln; e^x. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.3 Exponential function and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.3-H",
      title:
        "Theorem/proposition family: exponential function properties, inverse relation with ln, derivative/integral, a...",
      order: 316,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153",
        "00000007-0000-4000-8000-000000003154",
        "00000007-0000-4000-8000-000000003155"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.3 Exponential function and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.3-C",
      title: "Worked examples: differentiate and integrate exponentials",
      order: 317,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003164",
        "00000007-0000-4000-8000-000000003165"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. differentiate and integrate exponentials. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.3 Exponential function and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.4-D",
      title:
        "Definitions: exponentials and logarithms with other bases, including irrational powers and log...",
      order: 318,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. exponentials and logarithms with other bases, including irrational powers and log_b(x). Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.4 Other bases and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.4-H",
      title:
        "Theorem/proposition family: a^x and log_a(x) definitions, laws, change of base, and differentiation rules",
      order: 319,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003184",
        "00000007-0000-4000-8000-000000003185"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.4 Other bases and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.4-C",
      title:
        "Worked examples: change base and differentiate other-base exponential/log functions",
      order: 320,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003194",
        "00000007-0000-4000-8000-000000003195"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. change base and differentiate other-base exponential/log functions. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.4 Other bases and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.5-C",
      title: "Worked examples: integrate forms leading to ln|u|",
      order: 321,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003204",
        "00000007-0000-4000-8000-000000003205"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. integrate forms leading to ln|u|. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.5 Integration and ln and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.6-C",
      title:
        "Worked examples: use logs to differentiate products, quotients, powers, and variable-base/variable...",
      order: 322,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003214",
        "00000007-0000-4000-8000-000000003215"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.6 Logarithmic differentiation and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.7-A",
      title: "Application: indeterminate forms with powers",
      order: 323,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003224",
        "00000007-0000-4000-8000-000000003225"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.7 Indeterminate powers and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.7-C",
      title: "Worked examples: evaluate indeterminate power limits",
      order: 324,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003234",
        "00000007-0000-4000-8000-000000003235"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate indeterminate power limits. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.7 Indeterminate powers and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "C9.P-Q",
      title:
        "Practice categories: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiat...",
      order: 325,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.P Problems for Chapter 9 and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      inventoryCode: "C9.1-T",
      kind: "definition",
      title: "C9.1-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. power laws and logarithm laws as calculus prerequisites. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.1 Powers and logarithms and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "log-exp",
      questionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      inventoryCode: "C9.2-D",
      kind: "definition",
      title: "C9.2-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. natural logarithm via integral/area viewpoint where introduced; domain/range. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.2 Natural logarithm and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003114",
        "00000007-0000-4000-8000-000000003115"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      inventoryCode: "C9.2-H",
      kind: "theorem",
      title: "C9.2-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.2 Natural logarithm and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123",
        "00000007-0000-4000-8000-000000003124",
        "00000007-0000-4000-8000-000000003125"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      inventoryCode: "C9.2-C",
      kind: "computation",
      title: "C9.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. simplify logarithms and differentiate/integrate ln-related expressions. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.2 Natural logarithm and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "log-exp",
      questionIds: [
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003134",
        "00000007-0000-4000-8000-000000003135"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      inventoryCode: "C9.3-D",
      kind: "definition",
      title: "C9.3-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. exponential as inverse of ln; e^x. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.3 Exponential function and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003144",
        "00000007-0000-4000-8000-000000003145"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      inventoryCode: "C9.3-H",
      kind: "theorem",
      title: "C9.3-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.3 Exponential function and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153",
        "00000007-0000-4000-8000-000000003154",
        "00000007-0000-4000-8000-000000003155"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      inventoryCode: "C9.3-C",
      kind: "computation",
      title: "C9.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. differentiate and integrate exponentials. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.3 Exponential function and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003164",
        "00000007-0000-4000-8000-000000003165"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      inventoryCode: "C9.4-D",
      kind: "definition",
      title: "C9.4-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. exponentials and logarithms with other bases, including irrational powers and log_b(x). Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.4 Other bases and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "log-exp",
      questionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      inventoryCode: "C9.4-H",
      kind: "theorem",
      title: "C9.4-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.4 Other bases and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003184",
        "00000007-0000-4000-8000-000000003185"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      inventoryCode: "C9.4-C",
      kind: "computation",
      title: "C9.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. change base and differentiate other-base exponential/log functions. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.4 Other bases and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003194",
        "00000007-0000-4000-8000-000000003195"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      inventoryCode: "C9.5-C",
      kind: "computation",
      title: "C9.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. integrate forms leading to ln|u|. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.5 Integration and ln and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003204",
        "00000007-0000-4000-8000-000000003205"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      inventoryCode: "C9.6-C",
      kind: "computation",
      title: "C9.6-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.6 Logarithmic differentiation and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "log-exp",
      questionIds: [
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003214",
        "00000007-0000-4000-8000-000000003215"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      inventoryCode: "C9.7-A",
      kind: "application",
      title: "C9.7-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.7 Indeterminate powers and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003224",
        "00000007-0000-4000-8000-000000003225"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      inventoryCode: "C9.7-C",
      kind: "computation",
      title: "C9.7-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate indeterminate power limits. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.7 Indeterminate powers and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003234",
        "00000007-0000-4000-8000-000000003235"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      inventoryCode: "C9.P-Q",
      kind: "computation",
      title: "C9.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Core method: Use log laws and inverse relationships before differentiating or solving. Formal anchor: $\\ln x\\text{ and }e^x\\text{ are inverses}$. Common trap: Applying log laws outside their domains. Exam move: Check positivity/domain before simplifying logarithms. This lesson is tied to C9.P Problems for Chapter 9 and is included as an exam-ready study unit for C9. Logarithmic and Exponential Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      inventoryCode: "C9.1-T",
      title: "Worked example for C9.1-T",
      promptMarkdown:
        "Use the notes' topic material to handle: power laws and logarithm laws as calculus prerequisites.",
      stepsMarkdown: [
        "Identify the item as a definition task from C9.1 Powers and logarithms.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      inventoryCode: "C9.2-D",
      title: "Worked example for C9.2-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: natural logarithm via integral/area viewpoint where introduced; domain/range.",
      stepsMarkdown: [
        "Identify the item as a definition task from C9.2 Natural logarithm.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      inventoryCode: "C9.2-H",
      title: "Worked example for C9.2-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C9.2 Natural logarithm.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      inventoryCode: "C9.2-C",
      title: "Worked example for C9.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: simplify logarithms and differentiate/integrate ln-related expressions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C9.2 Natural logarithm.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      inventoryCode: "C9.3-D",
      title: "Worked example for C9.3-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: exponential as inverse of ln; e^x.",
      stepsMarkdown: [
        "Identify the item as a definition task from C9.3 Exponential function.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      inventoryCode: "C9.3-H",
      title: "Worked example for C9.3-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C9.3 Exponential function.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      inventoryCode: "C9.3-C",
      title: "Worked example for C9.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: differentiate and integrate exponentials.",
      stepsMarkdown: [
        "Identify the item as a computation task from C9.3 Exponential function.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      inventoryCode: "C9.4-D",
      title: "Worked example for C9.4-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: exponentials and logarithms with other bases, including irrational powers and log_b(x).",
      stepsMarkdown: [
        "Identify the item as a definition task from C9.4 Other bases.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      inventoryCode: "C9.4-H",
      title: "Worked example for C9.4-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: a^x and log_a(x) definitions, laws, change of base, and differentiation rules.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C9.4 Other bases.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      inventoryCode: "C9.4-C",
      title: "Worked example for C9.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: change base and differentiate other-base exponential/log functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C9.4 Other bases.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      inventoryCode: "C9.5-C",
      title: "Worked example for C9.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: integrate forms leading to ln|u|.",
      stepsMarkdown: [
        "Identify the item as a computation task from C9.5 Integration and ln.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      inventoryCode: "C9.6-C",
      title: "Worked example for C9.6-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C9.6 Logarithmic differentiation.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      inventoryCode: "C9.7-A",
      title: "Worked example for C9.7-A",
      promptMarkdown:
        "Use the notes' application material to handle: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials.",
      stepsMarkdown: [
        "Identify the item as a application task from C9.7 Indeterminate powers.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      inventoryCode: "C9.7-C",
      title: "Worked example for C9.7-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: evaluate indeterminate power limits.",
      stepsMarkdown: [
        "Identify the item as a computation task from C9.7 Indeterminate powers.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      inventoryCode: "C9.P-Q",
      title: "Worked example for C9.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers.",
      stepsMarkdown: [
        "Identify the item as a computation task from C9.P Problems for Chapter 9.",
        "Write the formal anchor first: $\\ln x\\text{ and }e^x\\text{ are inverses}$.",
        "Use log laws and inverse relationships before differentiating or solving.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check positivity/domain before simplifying logarithms."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      inventoryCode: "C9.1-T",
      title: "Practice set: C9.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      inventoryCode: "C9.2-D",
      title: "Practice set: C9.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003114",
        "00000007-0000-4000-8000-000000003115"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      inventoryCode: "C9.2-H",
      title: "Practice set: C9.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123",
        "00000007-0000-4000-8000-000000003124",
        "00000007-0000-4000-8000-000000003125"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      inventoryCode: "C9.2-C",
      title: "Practice set: C9.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003134",
        "00000007-0000-4000-8000-000000003135"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      inventoryCode: "C9.3-D",
      title: "Practice set: C9.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003144",
        "00000007-0000-4000-8000-000000003145"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000316",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      inventoryCode: "C9.3-H",
      title: "Practice set: C9.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153",
        "00000007-0000-4000-8000-000000003154",
        "00000007-0000-4000-8000-000000003155"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000317",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      inventoryCode: "C9.3-C",
      title: "Practice set: C9.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003164",
        "00000007-0000-4000-8000-000000003165"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000318",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      inventoryCode: "C9.4-D",
      title: "Practice set: C9.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000319",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      inventoryCode: "C9.4-H",
      title: "Practice set: C9.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003184",
        "00000007-0000-4000-8000-000000003185"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000320",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      inventoryCode: "C9.4-C",
      title: "Practice set: C9.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003194",
        "00000007-0000-4000-8000-000000003195"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      inventoryCode: "C9.5-C",
      title: "Practice set: C9.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003204",
        "00000007-0000-4000-8000-000000003205"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      inventoryCode: "C9.6-C",
      title: "Practice set: C9.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003214",
        "00000007-0000-4000-8000-000000003215"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      inventoryCode: "C9.7-A",
      title: "Practice set: C9.7-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003224",
        "00000007-0000-4000-8000-000000003225"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      inventoryCode: "C9.7-C",
      title: "Practice set: C9.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003234",
        "00000007-0000-4000-8000-000000003235"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      inventoryCode: "C9.P-Q",
      title: "Practice set: C9.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000003101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.1-T: power laws and logarithm laws as calculus prerequisites. Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.1 Powers and logarithms.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.1-T as a definition study unit: power laws and logarithm laws as calculus prerequisites. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      tags: ["C9", "C9.1", "definition", "C9.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.1-T: power laws and logarithm laws as calculus prerequisites. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C9.1 Powers and logarithms.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.1-T as a definition study unit: power laws and logarithm laws as calculus prerequisites. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      tags: ["C9", "C9.1", "definition", "C9.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.1-T: power laws and logarithm laws as calculus prerequisites. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003103-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003103-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003103-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003103-3"]
      },
      hints: [
        "Use the definition role and the section C9.1 Powers and logarithms.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.1-T as a definition study unit: power laws and logarithm laws as calculus prerequisites. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      tags: ["C9", "C9.1", "definition", "C9.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.1-T: power laws and logarithm laws as calculus prerequisites. Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.1 Powers and logarithms.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.1-T as a definition study unit: power laws and logarithm laws as calculus prerequisites. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      tags: ["C9", "C9.1", "definition", "C9.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000311",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.1-T: power laws and logarithm laws as calculus prerequisites. Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.1 Powers and logarithms.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.1-T as a definition study unit: power laws and logarithm laws as calculus prerequisites. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ],
      tags: ["C9", "C9.1", "definition", "C9.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.2-D: natural logarithm via integral/area viewpoint where introduced; domain/range. Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-D as a definition study unit: natural logarithm via integral/area viewpoint where introduced; domain/range. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      tags: ["C9", "C9.2", "definition", "C9.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.2-D: natural logarithm via integral/area viewpoint where introduced; domain/range. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-D as a definition study unit: natural logarithm via integral/area viewpoint where introduced; domain/range. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      tags: ["C9", "C9.2", "definition", "C9.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.2-D: natural logarithm via integral/area viewpoint where introduced; domain/range. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003113-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003113-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003113-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003113-3"]
      },
      hints: [
        "Use the definition role and the section C9.2 Natural logarithm.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.2-D as a definition study unit: natural logarithm via integral/area viewpoint where introduced; domain/range. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      tags: ["C9", "C9.2", "definition", "C9.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.2-D: natural logarithm via integral/area viewpoint where introduced; domain/range. Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-D as a definition study unit: natural logarithm via integral/area viewpoint where introduced; domain/range. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      tags: ["C9", "C9.2", "definition", "C9.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000312",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.2-D: natural logarithm via integral/area viewpoint where introduced; domain/range. Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-D as a definition study unit: natural logarithm via integral/area viewpoint where introduced; domain/range. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ],
      tags: ["C9", "C9.2", "definition", "C9.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.2-H: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Check positivity/domain before simplifying logarithms.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-H as a theorem study unit: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      tags: ["C9", "C9.2", "theorem", "C9.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.2-H: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-H as a theorem study unit: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      tags: ["C9", "C9.2", "theorem", "C9.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.2-H: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003123-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003123-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003123-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003123-3"]
      },
      hints: [
        "Use the theorem role and the section C9.2 Natural logarithm.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.2-H as a theorem study unit: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      tags: ["C9", "C9.2", "theorem", "C9.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C9.2-H: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000016032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-H as a theorem study unit: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      tags: ["C9", "C9.2", "theorem", "C9.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000313",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C9.2-H: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000016042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-H as a theorem study unit: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ],
      tags: ["C9", "C9.2", "theorem", "C9.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.2-C: simplify logarithms and differentiate/integrate ln-related expressions. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-C as a computation study unit: simplify logarithms and differentiate/integrate ln-related expressions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      tags: ["C9", "C9.2", "computation", "C9.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.2-C: simplify logarithms and differentiate/integrate ln-related expressions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-C as a computation study unit: simplify logarithms and differentiate/integrate ln-related expressions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      tags: ["C9", "C9.2", "computation", "C9.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.2-C: simplify logarithms and differentiate/integrate ln-related expressions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003133-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003133-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003133-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003133-3"]
      },
      hints: [
        "Use the computation role and the section C9.2 Natural logarithm.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.2-C as a computation study unit: simplify logarithms and differentiate/integrate ln-related expressions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      tags: ["C9", "C9.2", "computation", "C9.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.2-C: simplify logarithms and differentiate/integrate ln-related expressions. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-C as a computation study unit: simplify logarithms and differentiate/integrate ln-related expressions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      tags: ["C9", "C9.2", "computation", "C9.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000314",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.2-C: simplify logarithms and differentiate/integrate ln-related expressions. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.2 Natural logarithm.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.2-C as a computation study unit: simplify logarithms and differentiate/integrate ln-related expressions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ],
      tags: ["C9", "C9.2", "computation", "C9.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.3-D: exponential as inverse of ln; e^x. Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-D as a definition study unit: exponential as inverse of ln; e^x. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      tags: ["C9", "C9.3", "definition", "C9.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.3-D: exponential as inverse of ln; e^x. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-D as a definition study unit: exponential as inverse of ln; e^x. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      tags: ["C9", "C9.3", "definition", "C9.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.3-D: exponential as inverse of ln; e^x. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003143-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003143-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003143-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003143-3"]
      },
      hints: [
        "Use the definition role and the section C9.3 Exponential function.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.3-D as a definition study unit: exponential as inverse of ln; e^x. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      tags: ["C9", "C9.3", "definition", "C9.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.3-D: exponential as inverse of ln; e^x. Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-D as a definition study unit: exponential as inverse of ln; e^x. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      tags: ["C9", "C9.3", "definition", "C9.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000315",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.3-D: exponential as inverse of ln; e^x. Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-D as a definition study unit: exponential as inverse of ln; e^x. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ],
      tags: ["C9", "C9.3", "definition", "C9.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.3-H: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Check positivity/domain before simplifying logarithms.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-H as a theorem study unit: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      tags: ["C9", "C9.3", "theorem", "C9.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.3-H: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-H as a theorem study unit: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      tags: ["C9", "C9.3", "theorem", "C9.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.3-H: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003153-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003153-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003153-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003153-3"]
      },
      hints: [
        "Use the theorem role and the section C9.3 Exponential function.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.3-H as a theorem study unit: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      tags: ["C9", "C9.3", "theorem", "C9.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C9.3-H: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000016032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-H as a theorem study unit: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      tags: ["C9", "C9.3", "theorem", "C9.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000316",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C9.3-H: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000016042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-H as a theorem study unit: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ],
      tags: ["C9", "C9.3", "theorem", "C9.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.3-C: differentiate and integrate exponentials. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-C as a computation study unit: differentiate and integrate exponentials. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      tags: ["C9", "C9.3", "computation", "C9.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.3-C: differentiate and integrate exponentials. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-C as a computation study unit: differentiate and integrate exponentials. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      tags: ["C9", "C9.3", "computation", "C9.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.3-C: differentiate and integrate exponentials. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003163-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003163-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003163-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003163-3"]
      },
      hints: [
        "Use the computation role and the section C9.3 Exponential function.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.3-C as a computation study unit: differentiate and integrate exponentials. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      tags: ["C9", "C9.3", "computation", "C9.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.3-C: differentiate and integrate exponentials. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-C as a computation study unit: differentiate and integrate exponentials. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      tags: ["C9", "C9.3", "computation", "C9.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000317",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.3-C: differentiate and integrate exponentials. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.3 Exponential function.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.3-C as a computation study unit: differentiate and integrate exponentials. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ],
      tags: ["C9", "C9.3", "computation", "C9.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.4-D: exponentials and logarithms with other bases, including irrational powers and log_b(x). Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-D as a definition study unit: exponentials and logarithms with other bases, including irrational powers and log_b(x). Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      tags: ["C9", "C9.4", "definition", "C9.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.4-D: exponentials and logarithms with other bases, including irrational powers and log_b(x). Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-D as a definition study unit: exponentials and logarithms with other bases, including irrational powers and log_b(x). Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      tags: ["C9", "C9.4", "definition", "C9.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.4-D: exponentials and logarithms with other bases, including irrational powers and log_b(x). Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003173-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003173-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003173-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003173-3"]
      },
      hints: [
        "Use the definition role and the section C9.4 Other bases.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.4-D as a definition study unit: exponentials and logarithms with other bases, including irrational powers and log_b(x). Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      tags: ["C9", "C9.4", "definition", "C9.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.4-D: exponentials and logarithms with other bases, including irrational powers and log_b(x). Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-D as a definition study unit: exponentials and logarithms with other bases, including irrational powers and log_b(x). Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      tags: ["C9", "C9.4", "definition", "C9.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000318",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.4-D: exponentials and logarithms with other bases, including irrational powers and log_b(x). Check positivity/domain before simplifying logarithms.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-D as a definition study unit: exponentials and logarithms with other bases, including irrational powers and log_b(x). Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ],
      tags: ["C9", "C9.4", "definition", "C9.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.4-H: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Check positivity/domain before simplifying logarithms.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-H as a theorem study unit: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      tags: ["C9", "C9.4", "theorem", "C9.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.4-H: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-H as a theorem study unit: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      tags: ["C9", "C9.4", "theorem", "C9.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.4-H: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003183-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003183-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003183-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003183-3"]
      },
      hints: [
        "Use the theorem role and the section C9.4 Other bases.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.4-H as a theorem study unit: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      tags: ["C9", "C9.4", "theorem", "C9.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C9.4-H: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000016032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-H as a theorem study unit: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      tags: ["C9", "C9.4", "theorem", "C9.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000319",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C9.4-H: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000016041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000016042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-H as a theorem study unit: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ],
      tags: ["C9", "C9.4", "theorem", "C9.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.4-C: change base and differentiate other-base exponential/log functions. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-C as a computation study unit: change base and differentiate other-base exponential/log functions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      tags: ["C9", "C9.4", "computation", "C9.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.4-C: change base and differentiate other-base exponential/log functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-C as a computation study unit: change base and differentiate other-base exponential/log functions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      tags: ["C9", "C9.4", "computation", "C9.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.4-C: change base and differentiate other-base exponential/log functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003193-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003193-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003193-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003193-3"]
      },
      hints: [
        "Use the computation role and the section C9.4 Other bases.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.4-C as a computation study unit: change base and differentiate other-base exponential/log functions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      tags: ["C9", "C9.4", "computation", "C9.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.4-C: change base and differentiate other-base exponential/log functions. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-C as a computation study unit: change base and differentiate other-base exponential/log functions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      tags: ["C9", "C9.4", "computation", "C9.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000320",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.4-C: change base and differentiate other-base exponential/log functions. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.4 Other bases.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.4-C as a computation study unit: change base and differentiate other-base exponential/log functions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ],
      tags: ["C9", "C9.4", "computation", "C9.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.5-C: integrate forms leading to ln|u|. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.5 Integration and ln.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.5-C as a computation study unit: integrate forms leading to ln|u|. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      tags: ["C9", "C9.5", "computation", "C9.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.5-C: integrate forms leading to ln|u|. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C9.5 Integration and ln.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.5-C as a computation study unit: integrate forms leading to ln|u|. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      tags: ["C9", "C9.5", "computation", "C9.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.5-C: integrate forms leading to ln|u|. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003203-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003203-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003203-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003203-3"]
      },
      hints: [
        "Use the computation role and the section C9.5 Integration and ln.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.5-C as a computation study unit: integrate forms leading to ln|u|. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      tags: ["C9", "C9.5", "computation", "C9.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.5-C: integrate forms leading to ln|u|. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.5 Integration and ln.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.5-C as a computation study unit: integrate forms leading to ln|u|. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      tags: ["C9", "C9.5", "computation", "C9.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000321",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.5-C: integrate forms leading to ln|u|. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.5 Integration and ln.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.5-C as a computation study unit: integrate forms leading to ln|u|. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ],
      tags: ["C9", "C9.5", "computation", "C9.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.6-C: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.6 Logarithmic differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.6-C as a computation study unit: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      tags: ["C9", "C9.6", "computation", "C9.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.6-C: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C9.6 Logarithmic differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.6-C as a computation study unit: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      tags: ["C9", "C9.6", "computation", "C9.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.6-C: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003213-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003213-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003213-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003213-3"]
      },
      hints: [
        "Use the computation role and the section C9.6 Logarithmic differentiation.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.6-C as a computation study unit: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      tags: ["C9", "C9.6", "computation", "C9.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.6-C: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.6 Logarithmic differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.6-C as a computation study unit: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      tags: ["C9", "C9.6", "computation", "C9.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000322",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.6-C: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.6 Logarithmic differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.6-C as a computation study unit: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ],
      tags: ["C9", "C9.6", "computation", "C9.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.7-A: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Check positivity/domain before simplifying logarithms.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C9.7 Indeterminate powers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.7-A as a application study unit: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      tags: ["C9", "C9.7", "application", "C9.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.7-A: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C9.7 Indeterminate powers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.7-A as a application study unit: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      tags: ["C9", "C9.7", "application", "C9.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.7-A: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003223-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003223-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003223-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003223-3"]
      },
      hints: [
        "Use the application role and the section C9.7 Indeterminate powers.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.7-A as a application study unit: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      tags: ["C9", "C9.7", "application", "C9.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.7-A: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Check positivity/domain before simplifying logarithms.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C9.7 Indeterminate powers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.7-A as a application study unit: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      tags: ["C9", "C9.7", "application", "C9.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000323",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.7-A: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Check positivity/domain before simplifying logarithms.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C9.7 Indeterminate powers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.7-A as a application study unit: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ],
      tags: ["C9", "C9.7", "application", "C9.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.7-C: evaluate indeterminate power limits. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.7 Indeterminate powers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.7-C as a computation study unit: evaluate indeterminate power limits. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      tags: ["C9", "C9.7", "computation", "C9.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.7-C: evaluate indeterminate power limits. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C9.7 Indeterminate powers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.7-C as a computation study unit: evaluate indeterminate power limits. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      tags: ["C9", "C9.7", "computation", "C9.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.7-C: evaluate indeterminate power limits. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003233-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003233-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003233-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003233-3"]
      },
      hints: [
        "Use the computation role and the section C9.7 Indeterminate powers.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.7-C as a computation study unit: evaluate indeterminate power limits. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      tags: ["C9", "C9.7", "computation", "C9.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.7-C: evaluate indeterminate power limits. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.7 Indeterminate powers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.7-C as a computation study unit: evaluate indeterminate power limits. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      tags: ["C9", "C9.7", "computation", "C9.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000324",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.7-C: evaluate indeterminate power limits. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.7 Indeterminate powers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.7-C as a computation study unit: evaluate indeterminate power limits. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ],
      tags: ["C9", "C9.7", "computation", "C9.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.P-Q: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.P Problems for Chapter 9.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.P-Q as a computation study unit: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      tags: ["C9", "C9.P", "computation", "C9.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C9.P-Q: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C9.P Problems for Chapter 9.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.P-Q as a computation study unit: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      tags: ["C9", "C9.P", "computation", "C9.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C9.P-Q: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003243-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use log laws and inverse relationships before differentiating or solving."
        },
        {
          id: "00000007-0000-4000-8000-000000003243-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003243-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003243-3"]
      },
      hints: [
        "Use the computation role and the section C9.P Problems for Chapter 9.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C9.P-Q as a computation study unit: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      tags: ["C9", "C9.P", "computation", "C9.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.P-Q: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.P Problems for Chapter 9.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.P-Q as a computation study unit: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      tags: ["C9", "C9.P", "computation", "C9.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000325",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C9.P-Q: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Check positivity/domain before simplifying logarithms.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["e^x", "\\ln x"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C9.P Problems for Chapter 9.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C9.P-Q as a computation study unit: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. Start from $\\ln x\\text{ and }e^x\\text{ are inverses}$, apply the chapter method (Use log laws and inverse relationships before differentiating or solving.), and avoid the common trap: Applying log laws outside their domains.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "e^x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ],
      tags: ["C9", "C9.P", "computation", "C9.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      title: "C9 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105",
        "00000007-0000-4000-8000-000000003111"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ],
      tags: ["C9", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "log-exp",
      title: "C9: Log and Exponential Visualiser",
      promptMarkdown:
        "Use the log and exponential visualiser to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "integration-technique",
      title: "C9: Integration Technique Trainer",
      promptMarkdown:
        "Use the integration technique trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "function-inequality-refresher",
      title: "C9: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "proof-step-fill",
      title: "C9: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "limit-explorer",
      title: "C9: Limit Explorer",
      promptMarkdown:
        "Use the limit explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C9",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "secant-tangent",
      title: "C9: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9",
          note: "C9"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000003101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003101",
      title: "C9.1-T answer help",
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
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003102",
      title: "C9.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003103",
      title: "C9.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003104",
      title: "C9.1-T answer help",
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
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003105",
      title: "C9.1-T answer help",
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
          sectionCode: "C9.1",
          note: "C9.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003111",
      title: "C9.2-D answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003112",
      title: "C9.2-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003113",
      title: "C9.2-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003114",
      title: "C9.2-D answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003115",
      title: "C9.2-D answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003121",
      title: "C9.2-H answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003122",
      title: "C9.2-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003123",
      title: "C9.2-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003124",
      title: "C9.2-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003125",
      title: "C9.2-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003131",
      title: "C9.2-C answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003132",
      title: "C9.2-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003133",
      title: "C9.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003134",
      title: "C9.2-C answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003135",
      title: "C9.2-C answer help",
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
          sectionCode: "C9.2",
          note: "C9.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003141",
      title: "C9.3-D answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003142",
      title: "C9.3-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003143",
      title: "C9.3-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003144",
      title: "C9.3-D answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003145",
      title: "C9.3-D answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003151",
      title: "C9.3-H answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003152",
      title: "C9.3-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003153",
      title: "C9.3-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003154",
      title: "C9.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003155",
      title: "C9.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003161",
      title: "C9.3-C answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003162",
      title: "C9.3-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003163",
      title: "C9.3-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003164",
      title: "C9.3-C answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003165",
      title: "C9.3-C answer help",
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
          sectionCode: "C9.3",
          note: "C9.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003171",
      title: "C9.4-D answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003172",
      title: "C9.4-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003173",
      title: "C9.4-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003174",
      title: "C9.4-D answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003175",
      title: "C9.4-D answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003181",
      title: "C9.4-H answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003182",
      title: "C9.4-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003183",
      title: "C9.4-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003184",
      title: "C9.4-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003185",
      title: "C9.4-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003191",
      title: "C9.4-C answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003192",
      title: "C9.4-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003193",
      title: "C9.4-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003194",
      title: "C9.4-C answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003195",
      title: "C9.4-C answer help",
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
          sectionCode: "C9.4",
          note: "C9.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003201",
      title: "C9.5-C answer help",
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
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003202",
      title: "C9.5-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003203",
      title: "C9.5-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003204",
      title: "C9.5-C answer help",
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
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003205",
      title: "C9.5-C answer help",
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
          sectionCode: "C9.5",
          note: "C9.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003211",
      title: "C9.6-C answer help",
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
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003212",
      title: "C9.6-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003213",
      title: "C9.6-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003214",
      title: "C9.6-C answer help",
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
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003215",
      title: "C9.6-C answer help",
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
          sectionCode: "C9.6",
          note: "C9.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003221",
      title: "C9.7-A answer help",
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
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003222",
      title: "C9.7-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003223",
      title: "C9.7-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003224",
      title: "C9.7-A answer help",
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
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003225",
      title: "C9.7-A answer help",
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
          sectionCode: "C9.7",
          note: "C9.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003231",
      title: "C9.7-C answer help",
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
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003232",
      title: "C9.7-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003233",
      title: "C9.7-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003234",
      title: "C9.7-C answer help",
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
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003235",
      title: "C9.7-C answer help",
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
          sectionCode: "C9.7",
          note: "C9.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003241",
      title: "C9.P-Q answer help",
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
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003242",
      title: "C9.P-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003243",
      title: "C9.P-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003244",
      title: "C9.P-Q answer help",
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
          sectionCode: "C9.P",
          note: "C9.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003245",
      title: "C9.P-Q answer help",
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
          sectionCode: "C9.P",
          note: "C9.P-Q"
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
    id: "00000008-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c9-boss",
    title: "C9 Boss Fight: Logarithmic and Exponential Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000016",
    questionIds: [
      "00000007-0000-4000-8000-000000003101",
      "00000007-0000-4000-8000-000000003102",
      "00000007-0000-4000-8000-000000003103",
      "00000007-0000-4000-8000-000000003104",
      "00000007-0000-4000-8000-000000003105",
      "00000007-0000-4000-8000-000000003111",
      "00000007-0000-4000-8000-000000003112",
      "00000007-0000-4000-8000-000000003113",
      "00000007-0000-4000-8000-000000003114",
      "00000007-0000-4000-8000-000000003115"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000017"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C9",
        note: "C9"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C9.1-T#311",
      code: "C9.1-T",
      chapterCode: "C9",
      sectionCode: "C9.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "log-exp",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003101",
        "00000007-0000-4000-8000-000000003102",
        "00000007-0000-4000-8000-000000003103",
        "00000007-0000-4000-8000-000000003104",
        "00000007-0000-4000-8000-000000003105"
      ]
    },
    {
      leafKey: "C9.2-D#312",
      code: "C9.2-D",
      chapterCode: "C9",
      sectionCode: "C9.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003114",
        "00000007-0000-4000-8000-000000003115"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "integration-technique",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003111",
        "00000007-0000-4000-8000-000000003112",
        "00000007-0000-4000-8000-000000003113",
        "00000007-0000-4000-8000-000000003114",
        "00000007-0000-4000-8000-000000003115"
      ]
    },
    {
      leafKey: "C9.2-H#313",
      code: "C9.2-H",
      chapterCode: "C9",
      sectionCode: "C9.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123",
        "00000007-0000-4000-8000-000000003124",
        "00000007-0000-4000-8000-000000003125"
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
        "00000007-0000-4000-8000-000000003121",
        "00000007-0000-4000-8000-000000003122",
        "00000007-0000-4000-8000-000000003123"
      ]
    },
    {
      leafKey: "C9.2-C#314",
      code: "C9.2-C",
      chapterCode: "C9",
      sectionCode: "C9.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003134",
        "00000007-0000-4000-8000-000000003135"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "log-exp",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003131",
        "00000007-0000-4000-8000-000000003132",
        "00000007-0000-4000-8000-000000003133",
        "00000007-0000-4000-8000-000000003134",
        "00000007-0000-4000-8000-000000003135"
      ]
    },
    {
      leafKey: "C9.3-D#315",
      code: "C9.3-D",
      chapterCode: "C9",
      sectionCode: "C9.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003144",
        "00000007-0000-4000-8000-000000003145"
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
        "00000007-0000-4000-8000-000000003141",
        "00000007-0000-4000-8000-000000003142",
        "00000007-0000-4000-8000-000000003143",
        "00000007-0000-4000-8000-000000003144",
        "00000007-0000-4000-8000-000000003145"
      ]
    },
    {
      leafKey: "C9.3-H#316",
      code: "C9.3-H",
      chapterCode: "C9",
      sectionCode: "C9.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153",
        "00000007-0000-4000-8000-000000003154",
        "00000007-0000-4000-8000-000000003155"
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
        "00000007-0000-4000-8000-000000003151",
        "00000007-0000-4000-8000-000000003152",
        "00000007-0000-4000-8000-000000003153"
      ]
    },
    {
      leafKey: "C9.3-C#317",
      code: "C9.3-C",
      chapterCode: "C9",
      sectionCode: "C9.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003164",
        "00000007-0000-4000-8000-000000003165"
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
        "00000007-0000-4000-8000-000000003161",
        "00000007-0000-4000-8000-000000003162",
        "00000007-0000-4000-8000-000000003163",
        "00000007-0000-4000-8000-000000003164",
        "00000007-0000-4000-8000-000000003165"
      ]
    },
    {
      leafKey: "C9.4-D#318",
      code: "C9.4-D",
      chapterCode: "C9",
      sectionCode: "C9.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "log-exp",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003171",
        "00000007-0000-4000-8000-000000003172",
        "00000007-0000-4000-8000-000000003173",
        "00000007-0000-4000-8000-000000003174",
        "00000007-0000-4000-8000-000000003175"
      ]
    },
    {
      leafKey: "C9.4-H#319",
      code: "C9.4-H",
      chapterCode: "C9",
      sectionCode: "C9.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183",
        "00000007-0000-4000-8000-000000003184",
        "00000007-0000-4000-8000-000000003185"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "proof-step-fill",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003181",
        "00000007-0000-4000-8000-000000003182",
        "00000007-0000-4000-8000-000000003183"
      ]
    },
    {
      leafKey: "C9.4-C#320",
      code: "C9.4-C",
      chapterCode: "C9",
      sectionCode: "C9.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003194",
        "00000007-0000-4000-8000-000000003195"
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
        "00000007-0000-4000-8000-000000003191",
        "00000007-0000-4000-8000-000000003192",
        "00000007-0000-4000-8000-000000003193",
        "00000007-0000-4000-8000-000000003194",
        "00000007-0000-4000-8000-000000003195"
      ]
    },
    {
      leafKey: "C9.5-C#321",
      code: "C9.5-C",
      chapterCode: "C9",
      sectionCode: "C9.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003204",
        "00000007-0000-4000-8000-000000003205"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "integration-technique",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003201",
        "00000007-0000-4000-8000-000000003202",
        "00000007-0000-4000-8000-000000003203",
        "00000007-0000-4000-8000-000000003204",
        "00000007-0000-4000-8000-000000003205"
      ]
    },
    {
      leafKey: "C9.6-C#322",
      code: "C9.6-C",
      chapterCode: "C9",
      sectionCode: "C9.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003214",
        "00000007-0000-4000-8000-000000003215"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "log-exp",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003211",
        "00000007-0000-4000-8000-000000003212",
        "00000007-0000-4000-8000-000000003213",
        "00000007-0000-4000-8000-000000003214",
        "00000007-0000-4000-8000-000000003215"
      ]
    },
    {
      leafKey: "C9.7-A#323",
      code: "C9.7-A",
      chapterCode: "C9",
      sectionCode: "C9.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003224",
        "00000007-0000-4000-8000-000000003225"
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
        "00000007-0000-4000-8000-000000003221",
        "00000007-0000-4000-8000-000000003222",
        "00000007-0000-4000-8000-000000003223",
        "00000007-0000-4000-8000-000000003224",
        "00000007-0000-4000-8000-000000003225"
      ]
    },
    {
      leafKey: "C9.7-C#324",
      code: "C9.7-C",
      chapterCode: "C9",
      sectionCode: "C9.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003234",
        "00000007-0000-4000-8000-000000003235"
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
        "00000007-0000-4000-8000-000000003231",
        "00000007-0000-4000-8000-000000003232",
        "00000007-0000-4000-8000-000000003233",
        "00000007-0000-4000-8000-000000003234",
        "00000007-0000-4000-8000-000000003235"
      ]
    },
    {
      leafKey: "C9.P-Q#325",
      code: "C9.P-Q",
      chapterCode: "C9",
      sectionCode: "C9.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003241",
        "00000007-0000-4000-8000-000000003242",
        "00000007-0000-4000-8000-000000003243",
        "00000007-0000-4000-8000-000000003244",
        "00000007-0000-4000-8000-000000003245"
      ]
    }
  ]
};
