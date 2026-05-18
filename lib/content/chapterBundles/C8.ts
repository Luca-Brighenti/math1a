import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000015",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C8",
    strand: "calculus",
    title: "Integration",
    order: 15,
    topicIds: ["00000002-0000-4000-8000-000000000015"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C8",
        note: "C8"
      }
    ],
    summary: "Full-course study track for Integration."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000015",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C8",
    strand: "calculus",
    course: "shared",
    title: "Integration",
    summary:
      "area under a curve; partition; Riemann sum; Riemann integral; integrability. area of regions with curved boundaries. approximations of area using Riemann sums.",
    order: 15,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000014"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000279",
      "00000003-0000-4000-8000-000000000280",
      "00000003-0000-4000-8000-000000000281",
      "00000003-0000-4000-8000-000000000282",
      "00000003-0000-4000-8000-000000000283",
      "00000003-0000-4000-8000-000000000284",
      "00000003-0000-4000-8000-000000000285",
      "00000003-0000-4000-8000-000000000286",
      "00000003-0000-4000-8000-000000000287",
      "00000003-0000-4000-8000-000000000288",
      "00000003-0000-4000-8000-000000000289",
      "00000003-0000-4000-8000-000000000290",
      "00000003-0000-4000-8000-000000000291",
      "00000003-0000-4000-8000-000000000292",
      "00000003-0000-4000-8000-000000000293",
      "00000003-0000-4000-8000-000000000294",
      "00000003-0000-4000-8000-000000000295",
      "00000003-0000-4000-8000-000000000296",
      "00000003-0000-4000-8000-000000000297",
      "00000003-0000-4000-8000-000000000298",
      "00000003-0000-4000-8000-000000000299",
      "00000003-0000-4000-8000-000000000300",
      "00000003-0000-4000-8000-000000000301",
      "00000003-0000-4000-8000-000000000302",
      "00000003-0000-4000-8000-000000000303",
      "00000003-0000-4000-8000-000000000304",
      "00000003-0000-4000-8000-000000000305",
      "00000003-0000-4000-8000-000000000306",
      "00000003-0000-4000-8000-000000000307",
      "00000003-0000-4000-8000-000000000308",
      "00000003-0000-4000-8000-000000000309",
      "00000003-0000-4000-8000-000000000310"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C8",
        note: "C8"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.1-D",
      title: "Definitions: area under a curve",
      order: 279,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. area under a curve; partition; Riemann sum; Riemann integral; integrability. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.1 Area and Riemann integral and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.1-T",
      title: "Subtopic: area of regions with curved boundaries",
      order: 280,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. area of regions with curved boundaries. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.1 Area and Riemann integral and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.1-T",
      title: "Subtopic: approximations of area using Riemann sums",
      order: 281,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. approximations of area using Riemann sums. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.1 Area and Riemann integral and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.1-T",
      title:
        "Subtopic: definition of area under the graph of a function and the Riemann integral",
      order: 282,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. definition of area under the graph of a function and the Riemann integral. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.1 Area and Riemann integral and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.1-C",
      title: "Worked examples: approximate area with rectangles",
      order: 283,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.1 Area and Riemann integral and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.2-H",
      title:
        "Theorem: bounded piecewise continuous functions on a closed interval are Riemann integrable",
      order: 284,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. bounded piecewise continuous functions on a closed interval are Riemann integrable. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.2 Integration using Riemann sums and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.2-C",
      title: "Worked examples: evaluate definite integrals as limits of Riemann sums",
      order: 285,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate definite integrals as limits of Riemann sums. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.2 Integration using Riemann sums and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.3-D",
      title: "Definitions: signed area and orientation relative to the x-axis",
      order: 286,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. signed area and orientation relative to the x-axis. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.3 Signed area and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.3-C",
      title:
        "Worked examples: compute net signed area and separate positive/negative contributions",
      order: 287,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute net signed area and separate positive/negative contributions. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.3 Signed area and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.4-H",
      title: "Theorem/proposition family: basic properties of the Riemann integral",
      order: 288,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.4 Basic properties and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.4-C",
      title: "Worked examples: simplify integrals using properties",
      order: 289,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. simplify integrals using properties. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.4 Basic properties and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.5-H",
      title:
        "Theorem: first fundamental theorem of calculus for accumulation functions",
      order: 290,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. first fundamental theorem of calculus for accumulation functions. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.5 First fundamental theorem and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.5-C",
      title: "Worked examples: differentiate functions defined by integrals",
      order: 291,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. differentiate functions defined by integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.5 First fundamental theorem and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.6-H",
      title: "Theorem: second fundamental theorem of calculus/evaluation theorem",
      order: 292,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. second fundamental theorem of calculus/evaluation theorem. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.6 Second fundamental theorem and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.6-H",
      title:
        "Corollary: integrating a derivative recovers f(x)-f(a), linking differentiation, integration...",
      order: 293,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923",
        "00000007-0000-4000-8000-000000002924",
        "00000007-0000-4000-8000-000000002925"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.6 Second fundamental theorem and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.6-C",
      title: "Worked examples: evaluate definite integrals using antiderivatives",
      order: 294,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate definite integrals using antiderivatives. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.6 Second fundamental theorem and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.7-D",
      title: "Definitions: indefinite integral and constant of integration",
      order: 295,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. indefinite integral and constant of integration. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.7 Indefinite integrals and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.7-H",
      title: "Theorem/proposition family: linearity rules for indefinite integrals",
      order: 296,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. linearity rules for indefinite integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.7 Indefinite integrals and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.7-C",
      title: "Worked examples: use basic antiderivative rules",
      order: 297,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. use basic antiderivative rules. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.7 Indefinite integrals and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.8-H",
      title: "Theorem/proposition family: substitution rule for indefinite integrals",
      order: 298,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973",
        "00000007-0000-4000-8000-000000002974",
        "00000007-0000-4000-8000-000000002975"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.8 Substitution and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.8-C",
      title: "Worked examples: choose substitutions",
      order: 299,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. choose substitutions; change limits; evaluate substituted integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.8 Substitution and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.9-H",
      title: "Theorem/formula family: integration by parts formula",
      order: 300,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. integration by parts formula. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.9 Integration by parts and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.9-C",
      title: "Worked examples: choose u and dv",
      order: 301,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. choose u and dv; repeated parts. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.9 Integration by parts and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.10-D",
      title:
        "Definitions: improper integral over infinite intervals and with infinite discontinuities",
      order: 302,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013",
        "00000007-0000-4000-8000-000000003014",
        "00000007-0000-4000-8000-000000003015"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. improper integral over infinite intervals and with infinite discontinuities. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.10 Improper integrals and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.10-H",
      title: "Theorem/proposition family: convergence and divergence of p-integrals",
      order: 303,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023",
        "00000007-0000-4000-8000-000000003024",
        "00000007-0000-4000-8000-000000003025"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. convergence and divergence of p-integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.10 Improper integrals and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.10-C",
      title: "Worked examples: determine convergence/divergence by limits",
      order: 304,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003034",
        "00000007-0000-4000-8000-000000003035"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. determine convergence/divergence by limits. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.10 Improper integrals and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.11-H",
      title: "Theorems: comparison and limit-comparison tests for improper integrals",
      order: 305,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. comparison and limit-comparison tests for improper integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.11 Comparison tests and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.11-C",
      title: "Worked examples: prove convergence/divergence using comparison",
      order: 306,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003051",
        "00000007-0000-4000-8000-000000003052",
        "00000007-0000-4000-8000-000000003053",
        "00000007-0000-4000-8000-000000003054",
        "00000007-0000-4000-8000-000000003055"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove convergence/divergence using comparison. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.11 Comparison tests and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.12-A",
      title:
        "Application: functions defined by variable-limit integrals and their derivatives/properties",
      order: 307,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. functions defined by variable-limit integrals and their derivatives/properties. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.12 Functions defined by integrals and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.12-C",
      title: "Worked examples: analyze accumulation functions",
      order: 308,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003071",
        "00000007-0000-4000-8000-000000003072",
        "00000007-0000-4000-8000-000000003073",
        "00000007-0000-4000-8000-000000003074",
        "00000007-0000-4000-8000-000000003075"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. analyze accumulation functions. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.12 Functions defined by integrals and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.13-A",
      title:
        "Application: Maple definite/indefinite integration and plotting integral functions",
      order: 309,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple definite/indefinite integration and plotting integral functions. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.13 Maple notes and is included as an exam-ready study unit for C8. Integration."
    },
    {
      id: "00000003-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      code: "C8.P-Q",
      title:
        "Practice categories: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substi...",
      order: 310,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.P Problems for Chapter 8 and is included as an exam-ready study unit for C8. Integration."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      inventoryCode: "C8.1-D",
      kind: "definition",
      title: "C8.1-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. area under a curve; partition; Riemann sum; Riemann integral; integrability. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.1 Area and Riemann integral and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      inventoryCode: "C8.1-T",
      kind: "application",
      title: "C8.1-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. area of regions with curved boundaries. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.1 Area and Riemann integral and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      inventoryCode: "C8.1-T",
      kind: "computation",
      title: "C8.1-T Subtopic",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. approximations of area using Riemann sums. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.1 Area and Riemann integral and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "riemann-sum",
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      inventoryCode: "C8.1-T",
      kind: "definition",
      title: "C8.1-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. definition of area under the graph of a function and the Riemann integral. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.1 Area and Riemann integral and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      inventoryCode: "C8.1-C",
      kind: "computation",
      title: "C8.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.1 Area and Riemann integral and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "riemann-sum",
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      inventoryCode: "C8.2-H",
      kind: "theorem",
      title: "C8.2-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. bounded piecewise continuous functions on a closed interval are Riemann integrable. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.2 Integration using Riemann sums and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      inventoryCode: "C8.2-C",
      kind: "computation",
      title: "C8.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate definite integrals as limits of Riemann sums. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.2 Integration using Riemann sums and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      inventoryCode: "C8.3-D",
      kind: "definition",
      title: "C8.3-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. signed area and orientation relative to the x-axis. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.3 Signed area and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      inventoryCode: "C8.3-C",
      kind: "computation",
      title: "C8.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute net signed area and separate positive/negative contributions. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.3 Signed area and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      inventoryCode: "C8.4-H",
      kind: "theorem",
      title: "C8.4-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.4 Basic properties and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      inventoryCode: "C8.4-C",
      kind: "computation",
      title: "C8.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. simplify integrals using properties. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.4 Basic properties and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      inventoryCode: "C8.5-H",
      kind: "theorem",
      title: "C8.5-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. first fundamental theorem of calculus for accumulation functions. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.5 First fundamental theorem and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      inventoryCode: "C8.5-C",
      kind: "computation",
      title: "C8.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. differentiate functions defined by integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.5 First fundamental theorem and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      inventoryCode: "C8.6-H",
      kind: "theorem",
      title: "C8.6-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. second fundamental theorem of calculus/evaluation theorem. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.6 Second fundamental theorem and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      inventoryCode: "C8.6-H",
      kind: "theorem",
      title: "C8.6-H Corollary",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.6 Second fundamental theorem and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923",
        "00000007-0000-4000-8000-000000002924",
        "00000007-0000-4000-8000-000000002925"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      inventoryCode: "C8.6-C",
      kind: "computation",
      title: "C8.6-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate definite integrals using antiderivatives. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.6 Second fundamental theorem and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      inventoryCode: "C8.7-D",
      kind: "definition",
      title: "C8.7-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. indefinite integral and constant of integration. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.7 Indefinite integrals and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      inventoryCode: "C8.7-H",
      kind: "theorem",
      title: "C8.7-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. linearity rules for indefinite integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.7 Indefinite integrals and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      inventoryCode: "C8.7-C",
      kind: "computation",
      title: "C8.7-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. use basic antiderivative rules. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.7 Indefinite integrals and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      inventoryCode: "C8.8-H",
      kind: "theorem",
      title: "C8.8-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.8 Substitution and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973",
        "00000007-0000-4000-8000-000000002974",
        "00000007-0000-4000-8000-000000002975"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      inventoryCode: "C8.8-C",
      kind: "computation",
      title: "C8.8-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. choose substitutions; change limits; evaluate substituted integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.8 Substitution and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      inventoryCode: "C8.9-H",
      kind: "theorem",
      title: "C8.9-H Theorem/formula family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. integration by parts formula. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.9 Integration by parts and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      inventoryCode: "C8.9-C",
      kind: "computation",
      title: "C8.9-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. choose u and dv; repeated parts. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.9 Integration by parts and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      inventoryCode: "C8.10-D",
      kind: "definition",
      title: "C8.10-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. improper integral over infinite intervals and with infinite discontinuities. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.10 Improper integrals and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013",
        "00000007-0000-4000-8000-000000003014",
        "00000007-0000-4000-8000-000000003015"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      inventoryCode: "C8.10-H",
      kind: "theorem",
      title: "C8.10-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. convergence and divergence of p-integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.10 Improper integrals and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "integration-technique",
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023",
        "00000007-0000-4000-8000-000000003024",
        "00000007-0000-4000-8000-000000003025"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      inventoryCode: "C8.10-C",
      kind: "computation",
      title: "C8.10-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. determine convergence/divergence by limits. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.10 Improper integrals and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003034",
        "00000007-0000-4000-8000-000000003035"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      inventoryCode: "C8.11-H",
      kind: "theorem",
      title: "C8.11-H Theorems",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. comparison and limit-comparison tests for improper integrals. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.11 Comparison tests and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      inventoryCode: "C8.11-C",
      kind: "computation",
      title: "C8.11-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove convergence/divergence using comparison. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.11 Comparison tests and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000003051",
        "00000007-0000-4000-8000-000000003052",
        "00000007-0000-4000-8000-000000003053",
        "00000007-0000-4000-8000-000000003054",
        "00000007-0000-4000-8000-000000003055"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      inventoryCode: "C8.12-A",
      kind: "application",
      title: "C8.12-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. functions defined by variable-limit integrals and their derivatives/properties. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.12 Functions defined by integrals and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      inventoryCode: "C8.12-C",
      kind: "computation",
      title: "C8.12-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. analyze accumulation functions. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.12 Functions defined by integrals and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003071",
        "00000007-0000-4000-8000-000000003072",
        "00000007-0000-4000-8000-000000003073",
        "00000007-0000-4000-8000-000000003074",
        "00000007-0000-4000-8000-000000003075"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      inventoryCode: "C8.13-A",
      kind: "application",
      title: "C8.13-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple definite/indefinite integration and plotting integral functions. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.13 Maple notes and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      inventoryCode: "C8.P-Q",
      kind: "computation",
      title: "C8.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple. Core method: Choose FTC, substitution, parts, or comparison before integrating. Formal anchor: $\\int_a^b f(x)\\,dx$. Common trap: Forgetting constants, limits, or convergence checks. Exam move: Name the integration technique and check endpoints or improper limits. This lesson is tied to C8.P Problems for Chapter 8 and is included as an exam-ready study unit for C8. Integration.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      inventoryCode: "C8.1-D",
      title: "Worked example for C8.1-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: area under a curve; partition; Riemann sum; Riemann integral; integrability.",
      stepsMarkdown: [
        "Identify the item as a definition task from C8.1 Area and Riemann integral.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      inventoryCode: "C8.1-T",
      title: "Worked example for C8.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: area of regions with curved boundaries.",
      stepsMarkdown: [
        "Identify the item as a application task from C8.1 Area and Riemann integral.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      inventoryCode: "C8.1-T",
      title: "Worked example for C8.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: approximations of area using Riemann sums.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.1 Area and Riemann integral.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      inventoryCode: "C8.1-T",
      title: "Worked example for C8.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: definition of area under the graph of a function and the Riemann integral.",
      stepsMarkdown: [
        "Identify the item as a definition task from C8.1 Area and Riemann integral.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      inventoryCode: "C8.1-C",
      title: "Worked example for C8.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.1 Area and Riemann integral.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      inventoryCode: "C8.2-H",
      title: "Worked example for C8.2-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: bounded piecewise continuous functions on a closed interval are Riemann integrable.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C8.2 Integration using Riemann sums.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      inventoryCode: "C8.2-C",
      title: "Worked example for C8.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: evaluate definite integrals as limits of Riemann sums.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.2 Integration using Riemann sums.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      inventoryCode: "C8.3-D",
      title: "Worked example for C8.3-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: signed area and orientation relative to the x-axis.",
      stepsMarkdown: [
        "Identify the item as a definition task from C8.3 Signed area.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      inventoryCode: "C8.3-C",
      title: "Worked example for C8.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: compute net signed area and separate positive/negative contributions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.3 Signed area.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      inventoryCode: "C8.4-H",
      title: "Worked example for C8.4-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C8.4 Basic properties.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      inventoryCode: "C8.4-C",
      title: "Worked example for C8.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: simplify integrals using properties.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.4 Basic properties.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      inventoryCode: "C8.5-H",
      title: "Worked example for C8.5-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: first fundamental theorem of calculus for accumulation functions.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C8.5 First fundamental theorem.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      inventoryCode: "C8.5-C",
      title: "Worked example for C8.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: differentiate functions defined by integrals.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.5 First fundamental theorem.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      inventoryCode: "C8.6-H",
      title: "Worked example for C8.6-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: second fundamental theorem of calculus/evaluation theorem.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C8.6 Second fundamental theorem.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      inventoryCode: "C8.6-H",
      title: "Worked example for C8.6-H",
      promptMarkdown:
        "Use the notes' corollary material to handle: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C8.6 Second fundamental theorem.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      inventoryCode: "C8.6-C",
      title: "Worked example for C8.6-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: evaluate definite integrals using antiderivatives.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.6 Second fundamental theorem.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      inventoryCode: "C8.7-D",
      title: "Worked example for C8.7-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: indefinite integral and constant of integration.",
      stepsMarkdown: [
        "Identify the item as a definition task from C8.7 Indefinite integrals.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      inventoryCode: "C8.7-H",
      title: "Worked example for C8.7-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: linearity rules for indefinite integrals.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C8.7 Indefinite integrals.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      inventoryCode: "C8.7-C",
      title: "Worked example for C8.7-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: use basic antiderivative rules.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.7 Indefinite integrals.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      inventoryCode: "C8.8-H",
      title: "Worked example for C8.8-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C8.8 Substitution.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      inventoryCode: "C8.8-C",
      title: "Worked example for C8.8-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: choose substitutions; change limits; evaluate substituted integrals.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.8 Substitution.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      inventoryCode: "C8.9-H",
      title: "Worked example for C8.9-H",
      promptMarkdown:
        "Use the notes' theorem/formula family material to handle: integration by parts formula.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C8.9 Integration by parts.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      inventoryCode: "C8.9-C",
      title: "Worked example for C8.9-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: choose u and dv; repeated parts.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.9 Integration by parts.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      inventoryCode: "C8.10-D",
      title: "Worked example for C8.10-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: improper integral over infinite intervals and with infinite discontinuities.",
      stepsMarkdown: [
        "Identify the item as a definition task from C8.10 Improper integrals.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      inventoryCode: "C8.10-H",
      title: "Worked example for C8.10-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: convergence and divergence of p-integrals.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C8.10 Improper integrals.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      inventoryCode: "C8.10-C",
      title: "Worked example for C8.10-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: determine convergence/divergence by limits.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.10 Improper integrals.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      inventoryCode: "C8.11-H",
      title: "Worked example for C8.11-H",
      promptMarkdown:
        "Use the notes' theorems material to handle: comparison and limit-comparison tests for improper integrals.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C8.11 Comparison tests.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      inventoryCode: "C8.11-C",
      title: "Worked example for C8.11-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: prove convergence/divergence using comparison.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.11 Comparison tests.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      inventoryCode: "C8.12-A",
      title: "Worked example for C8.12-A",
      promptMarkdown:
        "Use the notes' application material to handle: functions defined by variable-limit integrals and their derivatives/properties.",
      stepsMarkdown: [
        "Identify the item as a application task from C8.12 Functions defined by integrals.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      inventoryCode: "C8.12-C",
      title: "Worked example for C8.12-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: analyze accumulation functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.12 Functions defined by integrals.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      inventoryCode: "C8.13-A",
      title: "Worked example for C8.13-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple definite/indefinite integration and plotting integral functions.",
      stepsMarkdown: [
        "Identify the item as a application task from C8.13 Maple notes.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      inventoryCode: "C8.P-Q",
      title: "Worked example for C8.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from C8.P Problems for Chapter 8.",
        "Write the formal anchor first: $\\int_a^b f(x)\\,dx$.",
        "Choose FTC, substitution, parts, or comparison before integrating.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Name the integration technique and check endpoints or improper limits."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      inventoryCode: "C8.1-D",
      title: "Practice set: C8.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      inventoryCode: "C8.1-T",
      title: "Practice set: C8.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      inventoryCode: "C8.1-T",
      title: "Practice set: C8.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      inventoryCode: "C8.1-T",
      title: "Practice set: C8.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      inventoryCode: "C8.1-C",
      title: "Practice set: C8.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      inventoryCode: "C8.2-H",
      title: "Practice set: C8.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      inventoryCode: "C8.2-C",
      title: "Practice set: C8.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      inventoryCode: "C8.3-D",
      title: "Practice set: C8.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      inventoryCode: "C8.3-C",
      title: "Practice set: C8.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      inventoryCode: "C8.4-H",
      title: "Practice set: C8.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      inventoryCode: "C8.4-C",
      title: "Practice set: C8.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      inventoryCode: "C8.5-H",
      title: "Practice set: C8.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      inventoryCode: "C8.5-C",
      title: "Practice set: C8.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      inventoryCode: "C8.6-H",
      title: "Practice set: C8.6-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      inventoryCode: "C8.6-H",
      title: "Practice set: C8.6-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923",
        "00000007-0000-4000-8000-000000002924",
        "00000007-0000-4000-8000-000000002925"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      inventoryCode: "C8.6-C",
      title: "Practice set: C8.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      inventoryCode: "C8.7-D",
      title: "Practice set: C8.7-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      inventoryCode: "C8.7-H",
      title: "Practice set: C8.7-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      inventoryCode: "C8.7-C",
      title: "Practice set: C8.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      inventoryCode: "C8.8-H",
      title: "Practice set: C8.8-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973",
        "00000007-0000-4000-8000-000000002974",
        "00000007-0000-4000-8000-000000002975"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      inventoryCode: "C8.8-C",
      title: "Practice set: C8.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      inventoryCode: "C8.9-H",
      title: "Practice set: C8.9-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      inventoryCode: "C8.9-C",
      title: "Practice set: C8.9-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      inventoryCode: "C8.10-D",
      title: "Practice set: C8.10-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013",
        "00000007-0000-4000-8000-000000003014",
        "00000007-0000-4000-8000-000000003015"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      inventoryCode: "C8.10-H",
      title: "Practice set: C8.10-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023",
        "00000007-0000-4000-8000-000000003024",
        "00000007-0000-4000-8000-000000003025"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      inventoryCode: "C8.10-C",
      title: "Practice set: C8.10-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003034",
        "00000007-0000-4000-8000-000000003035"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      inventoryCode: "C8.11-H",
      title: "Practice set: C8.11-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000306",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      inventoryCode: "C8.11-C",
      title: "Practice set: C8.11-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003051",
        "00000007-0000-4000-8000-000000003052",
        "00000007-0000-4000-8000-000000003053",
        "00000007-0000-4000-8000-000000003054",
        "00000007-0000-4000-8000-000000003055"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000307",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      inventoryCode: "C8.12-A",
      title: "Practice set: C8.12-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000308",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      inventoryCode: "C8.12-C",
      title: "Practice set: C8.12-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003071",
        "00000007-0000-4000-8000-000000003072",
        "00000007-0000-4000-8000-000000003073",
        "00000007-0000-4000-8000-000000003074",
        "00000007-0000-4000-8000-000000003075"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000309",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      inventoryCode: "C8.13-A",
      title: "Practice set: C8.13-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000310",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000015",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      inventoryCode: "C8.P-Q",
      title: "Practice set: C8.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-D: area under a curve; partition; Riemann sum; Riemann integral; integrability. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-D as a definition study unit: area under a curve; partition; Riemann sum; Riemann integral; integrability. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: ["C8", "C8.1", "definition", "C8.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.1-D: area under a curve; partition; Riemann sum; Riemann integral; integrability. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-D as a definition study unit: area under a curve; partition; Riemann sum; Riemann integral; integrability. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: ["C8", "C8.1", "definition", "C8.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.1-D: area under a curve; partition; Riemann sum; Riemann integral; integrability. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002783-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002783-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002783-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002783-3"]
      },
      hints: [
        "Use the definition role and the section C8.1 Area and Riemann integral.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.1-D as a definition study unit: area under a curve; partition; Riemann sum; Riemann integral; integrability. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: ["C8", "C8.1", "definition", "C8.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-D: area under a curve; partition; Riemann sum; Riemann integral; integrability. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-D as a definition study unit: area under a curve; partition; Riemann sum; Riemann integral; integrability. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: ["C8", "C8.1", "definition", "C8.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-D: area under a curve; partition; Riemann sum; Riemann integral; integrability. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-D as a definition study unit: area under a curve; partition; Riemann sum; Riemann integral; integrability. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: ["C8", "C8.1", "definition", "C8.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-T: area of regions with curved boundaries. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a application study unit: area of regions with curved boundaries. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "application", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.1-T: area of regions with curved boundaries. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a application study unit: area of regions with curved boundaries. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "application", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.1-T: area of regions with curved boundaries. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002793-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002793-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002793-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002793-3"]
      },
      hints: [
        "Use the application role and the section C8.1 Area and Riemann integral.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.1-T as a application study unit: area of regions with curved boundaries. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "application", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-T: area of regions with curved boundaries. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a application study unit: area of regions with curved boundaries. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "application", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-T: area of regions with curved boundaries. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a application study unit: area of regions with curved boundaries. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "application", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-T: approximations of area using Riemann sums. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a computation study unit: approximations of area using Riemann sums. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "computation", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.1-T: approximations of area using Riemann sums. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a computation study unit: approximations of area using Riemann sums. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "computation", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.1-T: approximations of area using Riemann sums. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002803-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002803-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002803-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002803-3"]
      },
      hints: [
        "Use the computation role and the section C8.1 Area and Riemann integral.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.1-T as a computation study unit: approximations of area using Riemann sums. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "computation", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-T: approximations of area using Riemann sums. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a computation study unit: approximations of area using Riemann sums. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "computation", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-T: approximations of area using Riemann sums. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a computation study unit: approximations of area using Riemann sums. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "computation", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-T: definition of area under the graph of a function and the Riemann integral. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a definition study unit: definition of area under the graph of a function and the Riemann integral. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "definition", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.1-T: definition of area under the graph of a function and the Riemann integral. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a definition study unit: definition of area under the graph of a function and the Riemann integral. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "definition", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.1-T: definition of area under the graph of a function and the Riemann integral. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002813-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002813-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002813-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002813-3"]
      },
      hints: [
        "Use the definition role and the section C8.1 Area and Riemann integral.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.1-T as a definition study unit: definition of area under the graph of a function and the Riemann integral. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "definition", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-T: definition of area under the graph of a function and the Riemann integral. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a definition study unit: definition of area under the graph of a function and the Riemann integral. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "definition", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-T: definition of area under the graph of a function and the Riemann integral. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-T as a definition study unit: definition of area under the graph of a function and the Riemann integral. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: ["C8", "C8.1", "definition", "C8.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-C: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-C as a computation study unit: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: ["C8", "C8.1", "computation", "C8.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.1-C: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-C as a computation study unit: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: ["C8", "C8.1", "computation", "C8.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.1-C: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002823-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002823-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002823-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002823-3"]
      },
      hints: [
        "Use the computation role and the section C8.1 Area and Riemann integral.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.1-C as a computation study unit: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: ["C8", "C8.1", "computation", "C8.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002824",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-C: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-C as a computation study unit: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: ["C8", "C8.1", "computation", "C8.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.1-C: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.1 Area and Riemann integral.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.1-C as a computation study unit: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: ["C8", "C8.1", "computation", "C8.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C8.2-H: bounded piecewise continuous functions on a closed interval are Riemann integrable. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.2 Integration using Riemann sums.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.2-H as a theorem study unit: bounded piecewise continuous functions on a closed interval are Riemann integrable. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      tags: ["C8", "C8.2", "theorem", "C8.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C8.2-H: bounded piecewise continuous functions on a closed interval are Riemann integrable. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C8.2 Integration using Riemann sums.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.2-H as a theorem study unit: bounded piecewise continuous functions on a closed interval are Riemann integrable. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      tags: ["C8", "C8.2", "theorem", "C8.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C8.2-H: bounded piecewise continuous functions on a closed interval are Riemann integrable. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002833-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002833-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002833-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002833-3"]
      },
      hints: [
        "Use the theorem role and the section C8.2 Integration using Riemann sums.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.2-H as a theorem study unit: bounded piecewise continuous functions on a closed interval are Riemann integrable. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      tags: ["C8", "C8.2", "theorem", "C8.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.2-C: evaluate definite integrals as limits of Riemann sums. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.2 Integration using Riemann sums.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.2-C as a computation study unit: evaluate definite integrals as limits of Riemann sums. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: ["C8", "C8.2", "computation", "C8.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.2-C: evaluate definite integrals as limits of Riemann sums. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.2 Integration using Riemann sums.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.2-C as a computation study unit: evaluate definite integrals as limits of Riemann sums. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: ["C8", "C8.2", "computation", "C8.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.2-C: evaluate definite integrals as limits of Riemann sums. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002843-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002843-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002843-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002843-3"]
      },
      hints: [
        "Use the computation role and the section C8.2 Integration using Riemann sums.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.2-C as a computation study unit: evaluate definite integrals as limits of Riemann sums. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: ["C8", "C8.2", "computation", "C8.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.2-C: evaluate definite integrals as limits of Riemann sums. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.2 Integration using Riemann sums.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.2-C as a computation study unit: evaluate definite integrals as limits of Riemann sums. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: ["C8", "C8.2", "computation", "C8.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.2-C: evaluate definite integrals as limits of Riemann sums. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.2 Integration using Riemann sums.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.2-C as a computation study unit: evaluate definite integrals as limits of Riemann sums. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: ["C8", "C8.2", "computation", "C8.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.3-D: signed area and orientation relative to the x-axis. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.3 Signed area.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.3-D as a definition study unit: signed area and orientation relative to the x-axis. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: ["C8", "C8.3", "definition", "C8.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.3-D: signed area and orientation relative to the x-axis. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C8.3 Signed area.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.3-D as a definition study unit: signed area and orientation relative to the x-axis. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: ["C8", "C8.3", "definition", "C8.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.3-D: signed area and orientation relative to the x-axis. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002853-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002853-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002853-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002853-3"]
      },
      hints: [
        "Use the definition role and the section C8.3 Signed area.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.3-D as a definition study unit: signed area and orientation relative to the x-axis. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: ["C8", "C8.3", "definition", "C8.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002854",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.3-D: signed area and orientation relative to the x-axis. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.3 Signed area.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.3-D as a definition study unit: signed area and orientation relative to the x-axis. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: ["C8", "C8.3", "definition", "C8.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002855",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.3-D: signed area and orientation relative to the x-axis. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.3 Signed area.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.3-D as a definition study unit: signed area and orientation relative to the x-axis. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: ["C8", "C8.3", "definition", "C8.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.3-C: compute net signed area and separate positive/negative contributions. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.3 Signed area.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.3-C as a computation study unit: compute net signed area and separate positive/negative contributions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: ["C8", "C8.3", "computation", "C8.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.3-C: compute net signed area and separate positive/negative contributions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.3 Signed area.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.3-C as a computation study unit: compute net signed area and separate positive/negative contributions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: ["C8", "C8.3", "computation", "C8.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.3-C: compute net signed area and separate positive/negative contributions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002863-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002863-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002863-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002863-3"]
      },
      hints: [
        "Use the computation role and the section C8.3 Signed area.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.3-C as a computation study unit: compute net signed area and separate positive/negative contributions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: ["C8", "C8.3", "computation", "C8.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.3-C: compute net signed area and separate positive/negative contributions. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.3 Signed area.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.3-C as a computation study unit: compute net signed area and separate positive/negative contributions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: ["C8", "C8.3", "computation", "C8.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.3-C: compute net signed area and separate positive/negative contributions. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.3 Signed area.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.3-C as a computation study unit: compute net signed area and separate positive/negative contributions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: ["C8", "C8.3", "computation", "C8.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.4-H: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.4 Basic properties.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.4-H as a theorem study unit: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C8.4-H: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 15],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C8.4 Basic properties.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.4-H as a theorem study unit: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,15)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.4-H: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002873-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002873-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002873-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002873-3"]
      },
      hints: [
        "Use the theorem role and the section C8.4 Basic properties.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.4-H as a theorem study unit: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.4-H: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.4 Basic properties.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.4-H as a theorem study unit: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.4-H: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.4 Basic properties.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.4-H as a theorem study unit: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.4-C: simplify integrals using properties. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.4 Basic properties.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.4-C as a computation study unit: simplify integrals using properties. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: ["C8", "C8.4", "computation", "C8.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.4-C: simplify integrals using properties. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.4 Basic properties.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.4-C as a computation study unit: simplify integrals using properties. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: ["C8", "C8.4", "computation", "C8.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.4-C: simplify integrals using properties. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002883-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002883-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002883-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002883-3"]
      },
      hints: [
        "Use the computation role and the section C8.4 Basic properties.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.4-C as a computation study unit: simplify integrals using properties. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: ["C8", "C8.4", "computation", "C8.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.4-C: simplify integrals using properties. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.4 Basic properties.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.4-C as a computation study unit: simplify integrals using properties. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: ["C8", "C8.4", "computation", "C8.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.4-C: simplify integrals using properties. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.4 Basic properties.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.4-C as a computation study unit: simplify integrals using properties. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: ["C8", "C8.4", "computation", "C8.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.5-H: first fundamental theorem of calculus for accumulation functions. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.5 First fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.5-H as a theorem study unit: first fundamental theorem of calculus for accumulation functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.5-H: first fundamental theorem of calculus for accumulation functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C8.5 First fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.5-H as a theorem study unit: first fundamental theorem of calculus for accumulation functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.5-H: first fundamental theorem of calculus for accumulation functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002893-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002893-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002893-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002893-3"]
      },
      hints: [
        "Use the theorem role and the section C8.5 First fundamental theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.5-H as a theorem study unit: first fundamental theorem of calculus for accumulation functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.5-H: first fundamental theorem of calculus for accumulation functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.5 First fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.5-H as a theorem study unit: first fundamental theorem of calculus for accumulation functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.5-H: first fundamental theorem of calculus for accumulation functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.5 First fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.5-H as a theorem study unit: first fundamental theorem of calculus for accumulation functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.5-C: differentiate functions defined by integrals. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.5 First fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.5-C as a computation study unit: differentiate functions defined by integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: ["C8", "C8.5", "computation", "C8.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.5-C: differentiate functions defined by integrals. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.5 First fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.5-C as a computation study unit: differentiate functions defined by integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: ["C8", "C8.5", "computation", "C8.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.5-C: differentiate functions defined by integrals. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002903-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002903-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002903-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002903-3"]
      },
      hints: [
        "Use the computation role and the section C8.5 First fundamental theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.5-C as a computation study unit: differentiate functions defined by integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: ["C8", "C8.5", "computation", "C8.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.5-C: differentiate functions defined by integrals. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.5 First fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.5-C as a computation study unit: differentiate functions defined by integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: ["C8", "C8.5", "computation", "C8.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.5-C: differentiate functions defined by integrals. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.5 First fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.5-C as a computation study unit: differentiate functions defined by integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: ["C8", "C8.5", "computation", "C8.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.6-H: second fundamental theorem of calculus/evaluation theorem. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-H as a theorem study unit: second fundamental theorem of calculus/evaluation theorem. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.6-H: second fundamental theorem of calculus/evaluation theorem. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-H as a theorem study unit: second fundamental theorem of calculus/evaluation theorem. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.6-H: second fundamental theorem of calculus/evaluation theorem. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002913-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002913-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002913-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002913-3"]
      },
      hints: [
        "Use the theorem role and the section C8.6 Second fundamental theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.6-H as a theorem study unit: second fundamental theorem of calculus/evaluation theorem. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.6-H: second fundamental theorem of calculus/evaluation theorem. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-H as a theorem study unit: second fundamental theorem of calculus/evaluation theorem. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.6-H: second fundamental theorem of calculus/evaluation theorem. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-H as a theorem study unit: second fundamental theorem of calculus/evaluation theorem. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.6-H: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-H as a theorem study unit: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.6-H: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-H as a theorem study unit: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.6-H: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002923-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002923-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002923-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002923-3"]
      },
      hints: [
        "Use the theorem role and the section C8.6 Second fundamental theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.6-H as a theorem study unit: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002924",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.6-H: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-H as a theorem study unit: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002925",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.6-H: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-H as a theorem study unit: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.6-C: evaluate definite integrals using antiderivatives. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-C as a computation study unit: evaluate definite integrals using antiderivatives. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: ["C8", "C8.6", "computation", "C8.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.6-C: evaluate definite integrals using antiderivatives. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-C as a computation study unit: evaluate definite integrals using antiderivatives. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: ["C8", "C8.6", "computation", "C8.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.6-C: evaluate definite integrals using antiderivatives. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002933-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002933-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002933-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002933-3"]
      },
      hints: [
        "Use the computation role and the section C8.6 Second fundamental theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.6-C as a computation study unit: evaluate definite integrals using antiderivatives. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: ["C8", "C8.6", "computation", "C8.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.6-C: evaluate definite integrals using antiderivatives. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-C as a computation study unit: evaluate definite integrals using antiderivatives. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: ["C8", "C8.6", "computation", "C8.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.6-C: evaluate definite integrals using antiderivatives. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.6 Second fundamental theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.6-C as a computation study unit: evaluate definite integrals using antiderivatives. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: ["C8", "C8.6", "computation", "C8.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.7-D: indefinite integral and constant of integration. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-D as a definition study unit: indefinite integral and constant of integration. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: ["C8", "C8.7", "definition", "C8.7-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.7-D: indefinite integral and constant of integration. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-D as a definition study unit: indefinite integral and constant of integration. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: ["C8", "C8.7", "definition", "C8.7-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.7-D: indefinite integral and constant of integration. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002943-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002943-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002943-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002943-3"]
      },
      hints: [
        "Use the definition role and the section C8.7 Indefinite integrals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.7-D as a definition study unit: indefinite integral and constant of integration. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: ["C8", "C8.7", "definition", "C8.7-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.7-D: indefinite integral and constant of integration. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-D as a definition study unit: indefinite integral and constant of integration. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: ["C8", "C8.7", "definition", "C8.7-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.7-D: indefinite integral and constant of integration. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-D as a definition study unit: indefinite integral and constant of integration. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: ["C8", "C8.7", "definition", "C8.7-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.7-H: linearity rules for indefinite integrals. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-H as a theorem study unit: linearity rules for indefinite integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C8.7-H: linearity rules for indefinite integrals. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 15],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-H as a theorem study unit: linearity rules for indefinite integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,15)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.7-H: linearity rules for indefinite integrals. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002953-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002953-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002953-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002953-3"]
      },
      hints: [
        "Use the theorem role and the section C8.7 Indefinite integrals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.7-H as a theorem study unit: linearity rules for indefinite integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.7-H: linearity rules for indefinite integrals. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-H as a theorem study unit: linearity rules for indefinite integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.7-H: linearity rules for indefinite integrals. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-H as a theorem study unit: linearity rules for indefinite integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.7-C: use basic antiderivative rules. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-C as a computation study unit: use basic antiderivative rules. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: ["C8", "C8.7", "computation", "C8.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.7-C: use basic antiderivative rules. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-C as a computation study unit: use basic antiderivative rules. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: ["C8", "C8.7", "computation", "C8.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.7-C: use basic antiderivative rules. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002963-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002963-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002963-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002963-3"]
      },
      hints: [
        "Use the computation role and the section C8.7 Indefinite integrals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.7-C as a computation study unit: use basic antiderivative rules. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: ["C8", "C8.7", "computation", "C8.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.7-C: use basic antiderivative rules. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-C as a computation study unit: use basic antiderivative rules. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: ["C8", "C8.7", "computation", "C8.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.7-C: use basic antiderivative rules. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.7 Indefinite integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.7-C as a computation study unit: use basic antiderivative rules. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: ["C8", "C8.7", "computation", "C8.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.8-H: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.8 Substitution.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.8-H as a theorem study unit: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.8-H: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C8.8 Substitution.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.8-H as a theorem study unit: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.8-H: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002973-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002973-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002973-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002973-3"]
      },
      hints: [
        "Use the theorem role and the section C8.8 Substitution.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.8-H as a theorem study unit: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.8-H: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.8 Substitution.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.8-H as a theorem study unit: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.8-H: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C8.8 Substitution.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.8-H as a theorem study unit: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.8-C: choose substitutions; change limits; evaluate substituted integrals. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.8 Substitution.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.8-C as a computation study unit: choose substitutions; change limits; evaluate substituted integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: ["C8", "C8.8", "computation", "C8.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.8-C: choose substitutions; change limits; evaluate substituted integrals. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.8 Substitution.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.8-C as a computation study unit: choose substitutions; change limits; evaluate substituted integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: ["C8", "C8.8", "computation", "C8.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.8-C: choose substitutions; change limits; evaluate substituted integrals. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002983-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002983-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002983-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002983-3"]
      },
      hints: [
        "Use the computation role and the section C8.8 Substitution.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.8-C as a computation study unit: choose substitutions; change limits; evaluate substituted integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: ["C8", "C8.8", "computation", "C8.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.8-C: choose substitutions; change limits; evaluate substituted integrals. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C8.8 Substitution.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.8-C as a computation study unit: choose substitutions; change limits; evaluate substituted integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: ["C8", "C8.8", "computation", "C8.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.8-C: choose substitutions; change limits; evaluate substituted integrals. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C8.8 Substitution.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.8-C as a computation study unit: choose substitutions; change limits; evaluate substituted integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: ["C8", "C8.8", "computation", "C8.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C8.9-H: integration by parts formula. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.9 Integration by parts.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.9-H as a theorem study unit: integration by parts formula. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      tags: ["C8", "C8.9", "theorem", "C8.9-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C8.9-H: integration by parts formula. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C8.9 Integration by parts.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.9-H as a theorem study unit: integration by parts formula. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      tags: ["C8", "C8.9", "theorem", "C8.9-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C8.9-H: integration by parts formula. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002993-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000002993-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002993-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002993-3"]
      },
      hints: [
        "Use the theorem role and the section C8.9 Integration by parts.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.9-H as a theorem study unit: integration by parts formula. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      tags: ["C8", "C8.9", "theorem", "C8.9-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.9-C: choose u and dv; repeated parts. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.9 Integration by parts.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.9-C as a computation study unit: choose u and dv; repeated parts. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: ["C8", "C8.9", "computation", "C8.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.9-C: choose u and dv; repeated parts. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.9 Integration by parts.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.9-C as a computation study unit: choose u and dv; repeated parts. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: ["C8", "C8.9", "computation", "C8.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.9-C: choose u and dv; repeated parts. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003003-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000003003-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003003-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003003-3"]
      },
      hints: [
        "Use the computation role and the section C8.9 Integration by parts.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.9-C as a computation study unit: choose u and dv; repeated parts. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: ["C8", "C8.9", "computation", "C8.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.9-C: choose u and dv; repeated parts. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.9 Integration by parts.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.9-C as a computation study unit: choose u and dv; repeated parts. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: ["C8", "C8.9", "computation", "C8.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.9-C: choose u and dv; repeated parts. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.9 Integration by parts.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.9-C as a computation study unit: choose u and dv; repeated parts. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: ["C8", "C8.9", "computation", "C8.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.10-D: improper integral over infinite intervals and with infinite discontinuities. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-D as a definition study unit: improper integral over infinite intervals and with infinite discontinuities. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: ["C8", "C8.10", "definition", "C8.10-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.10-D: improper integral over infinite intervals and with infinite discontinuities. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-D as a definition study unit: improper integral over infinite intervals and with infinite discontinuities. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: ["C8", "C8.10", "definition", "C8.10-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.10-D: improper integral over infinite intervals and with infinite discontinuities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003013-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000003013-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003013-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003013-3"]
      },
      hints: [
        "Use the definition role and the section C8.10 Improper integrals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.10-D as a definition study unit: improper integral over infinite intervals and with infinite discontinuities. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: ["C8", "C8.10", "definition", "C8.10-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.10-D: improper integral over infinite intervals and with infinite discontinuities. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-D as a definition study unit: improper integral over infinite intervals and with infinite discontinuities. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: ["C8", "C8.10", "definition", "C8.10-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.10-D: improper integral over infinite intervals and with infinite discontinuities. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-D as a definition study unit: improper integral over infinite intervals and with infinite discontinuities. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: ["C8", "C8.10", "definition", "C8.10-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.10-H: convergence and divergence of p-integrals. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-H as a theorem study unit: convergence and divergence of p-integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.10-H: convergence and divergence of p-integrals. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-H as a theorem study unit: convergence and divergence of p-integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.10-H: convergence and divergence of p-integrals. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003023-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000003023-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003023-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003023-3"]
      },
      hints: [
        "Use the theorem role and the section C8.10 Improper integrals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.10-H as a theorem study unit: convergence and divergence of p-integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.10-H: convergence and divergence of p-integrals. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-H as a theorem study unit: convergence and divergence of p-integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.10-H: convergence and divergence of p-integrals. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-H as a theorem study unit: convergence and divergence of p-integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.10-C: determine convergence/divergence by limits. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-C as a computation study unit: determine convergence/divergence by limits. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: ["C8", "C8.10", "computation", "C8.10-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.10-C: determine convergence/divergence by limits. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-C as a computation study unit: determine convergence/divergence by limits. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: ["C8", "C8.10", "computation", "C8.10-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.10-C: determine convergence/divergence by limits. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003033-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000003033-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003033-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003033-3"]
      },
      hints: [
        "Use the computation role and the section C8.10 Improper integrals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.10-C as a computation study unit: determine convergence/divergence by limits. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: ["C8", "C8.10", "computation", "C8.10-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.10-C: determine convergence/divergence by limits. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-C as a computation study unit: determine convergence/divergence by limits. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: ["C8", "C8.10", "computation", "C8.10-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000304",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.10-C: determine convergence/divergence by limits. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.10 Improper integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.10-C as a computation study unit: determine convergence/divergence by limits. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: ["C8", "C8.10", "computation", "C8.10-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C8.11-H: comparison and limit-comparison tests for improper integrals. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C8.11 Comparison tests.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.11-H as a theorem study unit: comparison and limit-comparison tests for improper integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      tags: ["C8", "C8.11", "theorem", "C8.11-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C8.11-H: comparison and limit-comparison tests for improper integrals. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C8.11 Comparison tests.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.11-H as a theorem study unit: comparison and limit-comparison tests for improper integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      tags: ["C8", "C8.11", "theorem", "C8.11-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000305",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C8.11-H: comparison and limit-comparison tests for improper integrals. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003043-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000003043-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003043-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003043-3"]
      },
      hints: [
        "Use the theorem role and the section C8.11 Comparison tests.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.11-H as a theorem study unit: comparison and limit-comparison tests for improper integrals. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      tags: ["C8", "C8.11", "theorem", "C8.11-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.11-C: prove convergence/divergence using comparison. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.11 Comparison tests.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.11-C as a computation study unit: prove convergence/divergence using comparison. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: ["C8", "C8.11", "computation", "C8.11-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.11-C: prove convergence/divergence using comparison. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.11 Comparison tests.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.11-C as a computation study unit: prove convergence/divergence using comparison. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: ["C8", "C8.11", "computation", "C8.11-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.11-C: prove convergence/divergence using comparison. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003053-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000003053-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003053-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003053-3"]
      },
      hints: [
        "Use the computation role and the section C8.11 Comparison tests.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.11-C as a computation study unit: prove convergence/divergence using comparison. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: ["C8", "C8.11", "computation", "C8.11-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.11-C: prove convergence/divergence using comparison. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C8.11 Comparison tests.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.11-C as a computation study unit: prove convergence/divergence using comparison. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: ["C8", "C8.11", "computation", "C8.11-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000306",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C8.11-C: prove convergence/divergence using comparison. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000015041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000015042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C8.11 Comparison tests.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.11-C as a computation study unit: prove convergence/divergence using comparison. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: ["C8", "C8.11", "computation", "C8.11-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C8.12-A: functions defined by variable-limit integrals and their derivatives/properties. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C8.12 Functions defined by integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.12-A as a application study unit: functions defined by variable-limit integrals and their derivatives/properties. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      tags: ["C8", "C8.12", "application", "C8.12-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C8.12-A: functions defined by variable-limit integrals and their derivatives/properties. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C8.12 Functions defined by integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.12-A as a application study unit: functions defined by variable-limit integrals and their derivatives/properties. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      tags: ["C8", "C8.12", "application", "C8.12-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000307",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C8.12-A: functions defined by variable-limit integrals and their derivatives/properties. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003063-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000003063-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003063-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003063-3"]
      },
      hints: [
        "Use the application role and the section C8.12 Functions defined by integrals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.12-A as a application study unit: functions defined by variable-limit integrals and their derivatives/properties. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      tags: ["C8", "C8.12", "application", "C8.12-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.12-C: analyze accumulation functions. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.12 Functions defined by integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.12-C as a computation study unit: analyze accumulation functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: ["C8", "C8.12", "computation", "C8.12-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C8.12-C: analyze accumulation functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.12 Functions defined by integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.12-C as a computation study unit: analyze accumulation functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: ["C8", "C8.12", "computation", "C8.12-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C8.12-C: analyze accumulation functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003073-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000003073-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003073-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003073-3"]
      },
      hints: [
        "Use the computation role and the section C8.12 Functions defined by integrals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.12-C as a computation study unit: analyze accumulation functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: ["C8", "C8.12", "computation", "C8.12-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.12-C: analyze accumulation functions. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.12 Functions defined by integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.12-C as a computation study unit: analyze accumulation functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: ["C8", "C8.12", "computation", "C8.12-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000308",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C8.12-C: analyze accumulation functions. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.12 Functions defined by integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.12-C as a computation study unit: analyze accumulation functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: ["C8", "C8.12", "computation", "C8.12-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C8.13-A: Maple definite/indefinite integration and plotting integral functions. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C8.13 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.13-A as a application study unit: Maple definite/indefinite integration and plotting integral functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      tags: ["C8", "C8.13", "application", "C8.13-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C8.13-A: Maple definite/indefinite integration and plotting integral functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C8.13 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.13-A as a application study unit: Maple definite/indefinite integration and plotting integral functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      tags: ["C8", "C8.13", "application", "C8.13-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000309",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C8.13-A: Maple definite/indefinite integration and plotting integral functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003083-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000003083-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003083-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003083-3"]
      },
      hints: [
        "Use the application role and the section C8.13 Maple notes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.13-A as a application study unit: Maple definite/indefinite integration and plotting integral functions. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      tags: ["C8", "C8.13", "application", "C8.13-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C8.P-Q: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple. Name the integration technique and check endpoints or improper limits.",
      promptLatex: "\\int x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{x^2}{2}+C", "x^2/2+C"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C8.P Problems for Chapter 8.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.P-Q as a computation study unit: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      tags: ["C8", "C8.P", "computation", "C8.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C8.P-Q: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "18",
      validation: {
        kind: "numeric",
        expected: 18,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C8.P Problems for Chapter 8.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C8.P-Q as a computation study unit: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "18",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      tags: ["C8", "C8.P", "computation", "C8.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000015",
      subTopicId: "00000003-0000-4000-8000-000000000310",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C8.P-Q: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003093-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose FTC, substitution, parts, or comparison before integrating."
        },
        {
          id: "00000007-0000-4000-8000-000000003093-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003093-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003093-3"]
      },
      hints: [
        "Use the computation role and the section C8.P Problems for Chapter 8.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C8.P-Q as a computation study unit: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple. Start from $\\int_a^b f(x)\\,dx$, apply the chapter method (Choose FTC, substitution, parts, or comparison before integrating.), and avoid the common trap: Forgetting constants, limits, or convergence checks.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\frac{x^2}{2}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      tags: ["C8", "C8.P", "computation", "C8.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      title: "C8 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785",
        "00000007-0000-4000-8000-000000002791"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ],
      tags: ["C8", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "integration-technique",
      title: "C8: Integration Technique Trainer",
      promptMarkdown:
        "Use the integration technique trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "riemann-sum",
      title: "C8: Riemann Sum Lab",
      promptMarkdown:
        "Use the riemann sum lab to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "curve-sketching",
      title: "C8: Curve Sketching Lab",
      promptMarkdown:
        "Use the curve sketching lab to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "function-inequality-refresher",
      title: "C8: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "limit-explorer",
      title: "C8: Limit Explorer",
      promptMarkdown:
        "Use the limit explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "line-plane-explorer",
      title: "C8: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "proof-step-fill",
      title: "C8: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "secant-tangent",
      title: "C8: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000015",
      widgetKey: "maple-sandbox",
      title: "C8: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002781",
      title: "C8.1-D answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002782",
      title: "C8.1-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002783",
      title: "C8.1-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002784",
      title: "C8.1-D answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002785",
      title: "C8.1-D answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002791",
      title: "C8.1-T answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002792",
      title: "C8.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002793",
      title: "C8.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002794",
      title: "C8.1-T answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002795",
      title: "C8.1-T answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002801",
      title: "C8.1-T answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002802",
      title: "C8.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002803",
      title: "C8.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002804",
      title: "C8.1-T answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002805",
      title: "C8.1-T answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002811",
      title: "C8.1-T answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002812",
      title: "C8.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002813",
      title: "C8.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002814",
      title: "C8.1-T answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002815",
      title: "C8.1-T answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002821",
      title: "C8.1-C answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002822",
      title: "C8.1-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002823",
      title: "C8.1-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002824",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002824",
      title: "C8.1-C answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002825",
      title: "C8.1-C answer help",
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
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002831",
      title: "C8.2-H answer help",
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
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002832",
      title: "C8.2-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002833",
      title: "C8.2-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002841",
      title: "C8.2-C answer help",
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
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002842",
      title: "C8.2-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002843",
      title: "C8.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002844",
      title: "C8.2-C answer help",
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
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002845",
      title: "C8.2-C answer help",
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
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002851",
      title: "C8.3-D answer help",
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
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002852",
      title: "C8.3-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002853",
      title: "C8.3-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002854",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002854",
      title: "C8.3-D answer help",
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
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002855",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002855",
      title: "C8.3-D answer help",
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
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002861",
      title: "C8.3-C answer help",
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
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002862",
      title: "C8.3-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002863",
      title: "C8.3-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002864",
      title: "C8.3-C answer help",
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
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002865",
      title: "C8.3-C answer help",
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
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002871",
      title: "C8.4-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002872",
      title: "C8.4-H answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002873",
      title: "C8.4-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002874",
      title: "C8.4-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002875",
      title: "C8.4-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002881",
      title: "C8.4-C answer help",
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
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002882",
      title: "C8.4-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002883",
      title: "C8.4-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002884",
      title: "C8.4-C answer help",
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
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002885",
      title: "C8.4-C answer help",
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
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002891",
      title: "C8.5-H answer help",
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
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002892",
      title: "C8.5-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002893",
      title: "C8.5-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002894",
      title: "C8.5-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002895",
      title: "C8.5-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002901",
      title: "C8.5-C answer help",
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
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002902",
      title: "C8.5-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002903",
      title: "C8.5-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002904",
      title: "C8.5-C answer help",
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
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002905",
      title: "C8.5-C answer help",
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
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002911",
      title: "C8.6-H answer help",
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
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002912",
      title: "C8.6-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002913",
      title: "C8.6-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002914",
      title: "C8.6-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002915",
      title: "C8.6-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002921",
      title: "C8.6-H answer help",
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
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002922",
      title: "C8.6-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002923",
      title: "C8.6-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002924",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002924",
      title: "C8.6-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002925",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002925",
      title: "C8.6-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002931",
      title: "C8.6-C answer help",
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
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002932",
      title: "C8.6-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002933",
      title: "C8.6-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002934",
      title: "C8.6-C answer help",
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
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002935",
      title: "C8.6-C answer help",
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
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002941",
      title: "C8.7-D answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002942",
      title: "C8.7-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002943",
      title: "C8.7-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002944",
      title: "C8.7-D answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002945",
      title: "C8.7-D answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002951",
      title: "C8.7-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002952",
      title: "C8.7-H answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002953",
      title: "C8.7-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002954",
      title: "C8.7-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002955",
      title: "C8.7-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002961",
      title: "C8.7-C answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002962",
      title: "C8.7-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002963",
      title: "C8.7-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002964",
      title: "C8.7-C answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002965",
      title: "C8.7-C answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002971",
      title: "C8.8-H answer help",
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
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002972",
      title: "C8.8-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002973",
      title: "C8.8-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002974",
      title: "C8.8-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002975",
      title: "C8.8-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002981",
      title: "C8.8-C answer help",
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
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002982",
      title: "C8.8-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002983",
      title: "C8.8-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002984",
      title: "C8.8-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002985",
      title: "C8.8-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002991",
      title: "C8.9-H answer help",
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
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002992",
      title: "C8.9-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002993",
      title: "C8.9-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003001",
      title: "C8.9-C answer help",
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
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003002",
      title: "C8.9-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003003",
      title: "C8.9-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003004",
      title: "C8.9-C answer help",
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
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003005",
      title: "C8.9-C answer help",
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
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003011",
      title: "C8.10-D answer help",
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
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003012",
      title: "C8.10-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003013",
      title: "C8.10-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003014",
      title: "C8.10-D answer help",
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
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003015",
      title: "C8.10-D answer help",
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
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003021",
      title: "C8.10-H answer help",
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
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003022",
      title: "C8.10-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003023",
      title: "C8.10-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003024",
      title: "C8.10-H answer help",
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
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003025",
      title: "C8.10-H answer help",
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
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003031",
      title: "C8.10-C answer help",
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
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003032",
      title: "C8.10-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003033",
      title: "C8.10-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003034",
      title: "C8.10-C answer help",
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
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003035",
      title: "C8.10-C answer help",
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
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003041",
      title: "C8.11-H answer help",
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
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003042",
      title: "C8.11-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003043",
      title: "C8.11-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003051",
      title: "C8.11-C answer help",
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
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003052",
      title: "C8.11-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003053",
      title: "C8.11-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003054",
      title: "C8.11-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003055",
      title: "C8.11-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003061",
      title: "C8.12-A answer help",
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
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003062",
      title: "C8.12-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003063",
      title: "C8.12-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003071",
      title: "C8.12-C answer help",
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
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003072",
      title: "C8.12-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003073",
      title: "C8.12-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003074",
      title: "C8.12-C answer help",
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
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003075",
      title: "C8.12-C answer help",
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
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003081",
      title: "C8.13-A answer help",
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
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003082",
      title: "C8.13-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003083",
      title: "C8.13-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003091",
      title: "C8.P-Q answer help",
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
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003092",
      title: "C8.P-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003093",
      title: "C8.P-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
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
    id: "00000008-0000-4000-8000-000000000015",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c8-boss",
    title: "C8 Boss Fight: Integration",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000015",
    questionIds: [
      "00000007-0000-4000-8000-000000002781",
      "00000007-0000-4000-8000-000000002782",
      "00000007-0000-4000-8000-000000002783",
      "00000007-0000-4000-8000-000000002784",
      "00000007-0000-4000-8000-000000002785",
      "00000007-0000-4000-8000-000000002791",
      "00000007-0000-4000-8000-000000002792",
      "00000007-0000-4000-8000-000000002793",
      "00000007-0000-4000-8000-000000002794",
      "00000007-0000-4000-8000-000000002795"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000016"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C8",
        note: "C8"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C8.1-D#279",
      code: "C8.1-D",
      chapterCode: "C8",
      sectionCode: "C8.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "curve-sketching",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ]
    },
    {
      leafKey: "C8.1-T#280",
      code: "C8.1-T",
      chapterCode: "C8",
      sectionCode: "C8.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "curve-sketching",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ]
    },
    {
      leafKey: "C8.1-T#281",
      code: "C8.1-T",
      chapterCode: "C8",
      sectionCode: "C8.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "riemann-sum",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ]
    },
    {
      leafKey: "C8.1-T#282",
      code: "C8.1-T",
      chapterCode: "C8",
      sectionCode: "C8.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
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
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ]
    },
    {
      leafKey: "C8.1-C#283",
      code: "C8.1-C",
      chapterCode: "C8",
      sectionCode: "C8.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "riemann-sum",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ]
    },
    {
      leafKey: "C8.2-H#284",
      code: "C8.2-H",
      chapterCode: "C8",
      sectionCode: "C8.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833"
      ]
    },
    {
      leafKey: "C8.2-C#285",
      code: "C8.2-C",
      chapterCode: "C8",
      sectionCode: "C8.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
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
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ]
    },
    {
      leafKey: "C8.3-D#286",
      code: "C8.3-D",
      chapterCode: "C8",
      sectionCode: "C8.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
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
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ]
    },
    {
      leafKey: "C8.3-C#287",
      code: "C8.3-C",
      chapterCode: "C8",
      sectionCode: "C8.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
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
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ]
    },
    {
      leafKey: "C8.4-H#288",
      code: "C8.4-H",
      chapterCode: "C8",
      sectionCode: "C8.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ],
      questionKinds: [
        "free-form-latex",
        "vector",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873"
      ]
    },
    {
      leafKey: "C8.4-C#289",
      code: "C8.4-C",
      chapterCode: "C8",
      sectionCode: "C8.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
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
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ]
    },
    {
      leafKey: "C8.5-H#290",
      code: "C8.5-H",
      chapterCode: "C8",
      sectionCode: "C8.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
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
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893"
      ]
    },
    {
      leafKey: "C8.5-C#291",
      code: "C8.5-C",
      chapterCode: "C8",
      sectionCode: "C8.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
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
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ]
    },
    {
      leafKey: "C8.6-H#292",
      code: "C8.6-H",
      chapterCode: "C8",
      sectionCode: "C8.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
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
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913"
      ]
    },
    {
      leafKey: "C8.6-H#293",
      code: "C8.6-H",
      chapterCode: "C8",
      sectionCode: "C8.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923",
        "00000007-0000-4000-8000-000000002924",
        "00000007-0000-4000-8000-000000002925"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923"
      ]
    },
    {
      leafKey: "C8.6-C#294",
      code: "C8.6-C",
      chapterCode: "C8",
      sectionCode: "C8.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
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
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ]
    },
    {
      leafKey: "C8.7-D#295",
      code: "C8.7-D",
      chapterCode: "C8",
      sectionCode: "C8.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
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
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ]
    },
    {
      leafKey: "C8.7-H#296",
      code: "C8.7-H",
      chapterCode: "C8",
      sectionCode: "C8.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ],
      questionKinds: [
        "free-form-latex",
        "vector",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953"
      ]
    },
    {
      leafKey: "C8.7-C#297",
      code: "C8.7-C",
      chapterCode: "C8",
      sectionCode: "C8.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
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
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ]
    },
    {
      leafKey: "C8.8-H#298",
      code: "C8.8-H",
      chapterCode: "C8",
      sectionCode: "C8.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973",
        "00000007-0000-4000-8000-000000002974",
        "00000007-0000-4000-8000-000000002975"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "integration-technique",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973"
      ]
    },
    {
      leafKey: "C8.8-C#299",
      code: "C8.8-C",
      chapterCode: "C8",
      sectionCode: "C8.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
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
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983"
      ]
    },
    {
      leafKey: "C8.9-H#300",
      code: "C8.9-H",
      chapterCode: "C8",
      sectionCode: "C8.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "integration-technique",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ]
    },
    {
      leafKey: "C8.9-C#301",
      code: "C8.9-C",
      chapterCode: "C8",
      sectionCode: "C8.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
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
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ]
    },
    {
      leafKey: "C8.10-D#302",
      code: "C8.10-D",
      chapterCode: "C8",
      sectionCode: "C8.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013",
        "00000007-0000-4000-8000-000000003014",
        "00000007-0000-4000-8000-000000003015"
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
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013",
        "00000007-0000-4000-8000-000000003014",
        "00000007-0000-4000-8000-000000003015"
      ]
    },
    {
      leafKey: "C8.10-H#303",
      code: "C8.10-H",
      chapterCode: "C8",
      sectionCode: "C8.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023",
        "00000007-0000-4000-8000-000000003024",
        "00000007-0000-4000-8000-000000003025"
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
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023",
        "00000007-0000-4000-8000-000000003024",
        "00000007-0000-4000-8000-000000003025"
      ]
    },
    {
      leafKey: "C8.10-C#304",
      code: "C8.10-C",
      chapterCode: "C8",
      sectionCode: "C8.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003034",
        "00000007-0000-4000-8000-000000003035"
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
        "00000007-0000-4000-8000-000000003031",
        "00000007-0000-4000-8000-000000003032",
        "00000007-0000-4000-8000-000000003033",
        "00000007-0000-4000-8000-000000003034",
        "00000007-0000-4000-8000-000000003035"
      ]
    },
    {
      leafKey: "C8.11-H#305",
      code: "C8.11-H",
      chapterCode: "C8",
      sectionCode: "C8.11",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003041",
        "00000007-0000-4000-8000-000000003042",
        "00000007-0000-4000-8000-000000003043"
      ]
    },
    {
      leafKey: "C8.11-C#306",
      code: "C8.11-C",
      chapterCode: "C8",
      sectionCode: "C8.11",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003051",
        "00000007-0000-4000-8000-000000003052",
        "00000007-0000-4000-8000-000000003053",
        "00000007-0000-4000-8000-000000003054",
        "00000007-0000-4000-8000-000000003055"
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
        "00000007-0000-4000-8000-000000003051",
        "00000007-0000-4000-8000-000000003052",
        "00000007-0000-4000-8000-000000003053"
      ]
    },
    {
      leafKey: "C8.12-A#307",
      code: "C8.12-A",
      chapterCode: "C8",
      sectionCode: "C8.12",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003061",
        "00000007-0000-4000-8000-000000003062",
        "00000007-0000-4000-8000-000000003063"
      ]
    },
    {
      leafKey: "C8.12-C#308",
      code: "C8.12-C",
      chapterCode: "C8",
      sectionCode: "C8.12",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003071",
        "00000007-0000-4000-8000-000000003072",
        "00000007-0000-4000-8000-000000003073",
        "00000007-0000-4000-8000-000000003074",
        "00000007-0000-4000-8000-000000003075"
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
        "00000007-0000-4000-8000-000000003071",
        "00000007-0000-4000-8000-000000003072",
        "00000007-0000-4000-8000-000000003073",
        "00000007-0000-4000-8000-000000003074",
        "00000007-0000-4000-8000-000000003075"
      ]
    },
    {
      leafKey: "C8.13-A#309",
      code: "C8.13-A",
      chapterCode: "C8",
      sectionCode: "C8.13",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003081",
        "00000007-0000-4000-8000-000000003082",
        "00000007-0000-4000-8000-000000003083"
      ]
    },
    {
      leafKey: "C8.P-Q#310",
      code: "C8.P-Q",
      chapterCode: "C8",
      sectionCode: "C8.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003091",
        "00000007-0000-4000-8000-000000003092",
        "00000007-0000-4000-8000-000000003093"
      ]
    }
  ]
};
