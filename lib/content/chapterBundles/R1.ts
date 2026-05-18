import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000018",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "R1",
    strand: "revision",
    title: "Prerequisite algebra and calculus revision",
    order: 18,
    topicIds: ["00000002-0000-4000-8000-000000000018"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ],
    summary: "Full-course study track for Prerequisite algebra and calculus revision."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000018",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "R1",
    strand: "revision",
    course: "shared",
    title: "Prerequisite algebra and calculus revision",
    summary:
      "sketch regions, solve polynomial/rational/absolute inequalities. exact values, compound/double-angle formulae, amplitude/period, single-sine form. domain/range, graph sketching, split functions, tangent identity.",
    order: 18,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000344",
      "00000003-0000-4000-8000-000000000345",
      "00000003-0000-4000-8000-000000000346",
      "00000003-0000-4000-8000-000000000347",
      "00000003-0000-4000-8000-000000000348",
      "00000003-0000-4000-8000-000000000349",
      "00000003-0000-4000-8000-000000000350",
      "00000003-0000-4000-8000-000000000351",
      "00000003-0000-4000-8000-000000000352",
      "00000003-0000-4000-8000-000000000353",
      "00000003-0000-4000-8000-000000000354",
      "00000003-0000-4000-8000-000000000355",
      "00000003-0000-4000-8000-000000000356",
      "00000003-0000-4000-8000-000000000357"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R1-Q",
      title:
        "Inequalities and absolute values: sketch regions, solve polynomial/rational/absolute inequalities",
      order: 344,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sketch regions, solve polynomial/rational/absolute inequalities. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R2-Q",
      title:
        "Trigonometry: exact values, compound/double-angle formulae, amplitude/period, single-sine form",
      order: 345,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. exact values, compound/double-angle formulae, amplitude/period, single-sine form. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R3-Q",
      title:
        "Functions: domain/range, graph sketching, split functions, tangent identity",
      order: 346,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. domain/range, graph sketching, split functions, tangent identity. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R4-Q",
      title:
        "Limits of rational functions: evaluate finite and infinite rational limits",
      order: 347,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate finite and infinite rational limits. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R5-Q",
      title:
        "Simple differentiation: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions",
      order: 348,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473",
        "00000007-0000-4000-8000-000000003474",
        "00000007-0000-4000-8000-000000003475"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R6-Q",
      title: "Tangents and normals: compute tangent/normal equations from derivatives",
      order: 349,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483",
        "00000007-0000-4000-8000-000000003484",
        "00000007-0000-4000-8000-000000003485"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute tangent/normal equations from derivatives. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000350",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R7-Q",
      title: "Stationary points: locate and classify stationary points",
      order: 350,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003491",
        "00000007-0000-4000-8000-000000003492",
        "00000007-0000-4000-8000-000000003493",
        "00000007-0000-4000-8000-000000003494",
        "00000007-0000-4000-8000-000000003495"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. locate and classify stationary points. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R8-Q",
      title: "Integration: basic antiderivatives and definite integrals",
      order: 351,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003501",
        "00000007-0000-4000-8000-000000003502",
        "00000007-0000-4000-8000-000000003503",
        "00000007-0000-4000-8000-000000003504",
        "00000007-0000-4000-8000-000000003505"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. basic antiderivatives and definite integrals. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R9-Q",
      title: "Integration by substitution: choose substitutions and evaluate",
      order: 352,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003511",
        "00000007-0000-4000-8000-000000003512",
        "00000007-0000-4000-8000-000000003513",
        "00000007-0000-4000-8000-000000003514",
        "00000007-0000-4000-8000-000000003515"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. choose substitutions and evaluate. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R10-Q",
      title: "Area and volume: areas under/between curves and volumes where included",
      order: 353,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003521",
        "00000007-0000-4000-8000-000000003522",
        "00000007-0000-4000-8000-000000003523",
        "00000007-0000-4000-8000-000000003524",
        "00000007-0000-4000-8000-000000003525"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. areas under/between curves and volumes where included. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R11-Q",
      title: "Logarithms: simplify and solve logarithmic expressions/equations",
      order: 354,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003531",
        "00000007-0000-4000-8000-000000003532",
        "00000007-0000-4000-8000-000000003533",
        "00000007-0000-4000-8000-000000003534",
        "00000007-0000-4000-8000-000000003535"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. simplify and solve logarithmic expressions/equations. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R12-Q",
      title: "Remainder theorem: use polynomial division/remainders",
      order: 355,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003541",
        "00000007-0000-4000-8000-000000003542",
        "00000007-0000-4000-8000-000000003543"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. use polynomial division/remainders. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000356",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R13-Q",
      title: "Binomial theorem: expand and identify binomial coefficients/terms",
      order: 356,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003551",
        "00000007-0000-4000-8000-000000003552",
        "00000007-0000-4000-8000-000000003553"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. expand and identify binomial coefficients/terms. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    },
    {
      id: "00000003-0000-4000-8000-000000000357",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      code: "R14-C",
      title:
        "Answers for Revision Questions: revision problem sheet answers for all 32 questions as validation data for genera...",
      order: 357,
      contentType: "computation",
      interactivityCandidate: "none",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003561",
        "00000007-0000-4000-8000-000000003562",
        "00000007-0000-4000-8000-000000003563"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      inventoryCode: "R1-Q",
      kind: "computation",
      title: "R1-Q Inequalities and absolute values",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sketch regions, solve polynomial/rational/absolute inequalities. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      inventoryCode: "R2-Q",
      kind: "computation",
      title: "R2-Q Trigonometry",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. exact values, compound/double-angle formulae, amplitude/period, single-sine form. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      inventoryCode: "R3-Q",
      kind: "computation",
      title: "R3-Q Functions",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. domain/range, graph sketching, split functions, tangent identity. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      inventoryCode: "R4-Q",
      kind: "computation",
      title: "R4-Q Limits of rational functions",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate finite and infinite rational limits. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      inventoryCode: "R5-Q",
      kind: "computation",
      title: "R5-Q Simple differentiation",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473",
        "00000007-0000-4000-8000-000000003474",
        "00000007-0000-4000-8000-000000003475"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      inventoryCode: "R6-Q",
      kind: "computation",
      title: "R6-Q Tangents and normals",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute tangent/normal equations from derivatives. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483",
        "00000007-0000-4000-8000-000000003484",
        "00000007-0000-4000-8000-000000003485"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000350",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      inventoryCode: "R7-Q",
      kind: "computation",
      title: "R7-Q Stationary points",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. locate and classify stationary points. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003491",
        "00000007-0000-4000-8000-000000003492",
        "00000007-0000-4000-8000-000000003493",
        "00000007-0000-4000-8000-000000003494",
        "00000007-0000-4000-8000-000000003495"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      inventoryCode: "R8-Q",
      kind: "computation",
      title: "R8-Q Integration",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. basic antiderivatives and definite integrals. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003501",
        "00000007-0000-4000-8000-000000003502",
        "00000007-0000-4000-8000-000000003503",
        "00000007-0000-4000-8000-000000003504",
        "00000007-0000-4000-8000-000000003505"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      inventoryCode: "R9-Q",
      kind: "computation",
      title: "R9-Q Integration by substitution",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. choose substitutions and evaluate. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003511",
        "00000007-0000-4000-8000-000000003512",
        "00000007-0000-4000-8000-000000003513",
        "00000007-0000-4000-8000-000000003514",
        "00000007-0000-4000-8000-000000003515"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      inventoryCode: "R10-Q",
      kind: "computation",
      title: "R10-Q Area and volume",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. areas under/between curves and volumes where included. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003521",
        "00000007-0000-4000-8000-000000003522",
        "00000007-0000-4000-8000-000000003523",
        "00000007-0000-4000-8000-000000003524",
        "00000007-0000-4000-8000-000000003525"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      inventoryCode: "R11-Q",
      kind: "computation",
      title: "R11-Q Logarithms",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. simplify and solve logarithmic expressions/equations. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003531",
        "00000007-0000-4000-8000-000000003532",
        "00000007-0000-4000-8000-000000003533",
        "00000007-0000-4000-8000-000000003534",
        "00000007-0000-4000-8000-000000003535"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      inventoryCode: "R12-Q",
      kind: "theorem",
      title: "R12-Q Remainder theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. use polynomial division/remainders. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003541",
        "00000007-0000-4000-8000-000000003542",
        "00000007-0000-4000-8000-000000003543"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000356",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      inventoryCode: "R13-Q",
      kind: "theorem",
      title: "R13-Q Binomial theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. expand and identify binomial coefficients/terms. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003551",
        "00000007-0000-4000-8000-000000003552",
        "00000007-0000-4000-8000-000000003553"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000357",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      inventoryCode: "R14-C",
      kind: "computation",
      title: "R14-C Answers for Revision Questions",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation. Core method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing. Formal anchor: mixed prerequisite technique. Common trap: Jumping to a memorised method before classifying the problem. Exam move: Classify, solve, check conditions, and compare with selected-answer form. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for R1. Prerequisite algebra and calculus revision.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-gauntlet",
      questionIds: [
        "00000007-0000-4000-8000-000000003561",
        "00000007-0000-4000-8000-000000003562",
        "00000007-0000-4000-8000-000000003563"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      inventoryCode: "R1-Q",
      title: "Worked example for R1-Q",
      promptMarkdown:
        "Use the notes' inequalities and absolute values material to handle: sketch regions, solve polynomial/rational/absolute inequalities.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      inventoryCode: "R2-Q",
      title: "Worked example for R2-Q",
      promptMarkdown:
        "Use the notes' trigonometry material to handle: exact values, compound/double-angle formulae, amplitude/period, single-sine form.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      inventoryCode: "R3-Q",
      title: "Worked example for R3-Q",
      promptMarkdown:
        "Use the notes' functions material to handle: domain/range, graph sketching, split functions, tangent identity.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      inventoryCode: "R4-Q",
      title: "Worked example for R4-Q",
      promptMarkdown:
        "Use the notes' limits of rational functions material to handle: evaluate finite and infinite rational limits.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      inventoryCode: "R5-Q",
      title: "Worked example for R5-Q",
      promptMarkdown:
        "Use the notes' simple differentiation material to handle: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      inventoryCode: "R6-Q",
      title: "Worked example for R6-Q",
      promptMarkdown:
        "Use the notes' tangents and normals material to handle: compute tangent/normal equations from derivatives.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000350",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      inventoryCode: "R7-Q",
      title: "Worked example for R7-Q",
      promptMarkdown:
        "Use the notes' stationary points material to handle: locate and classify stationary points.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      inventoryCode: "R8-Q",
      title: "Worked example for R8-Q",
      promptMarkdown:
        "Use the notes' integration material to handle: basic antiderivatives and definite integrals.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      inventoryCode: "R9-Q",
      title: "Worked example for R9-Q",
      promptMarkdown:
        "Use the notes' integration by substitution material to handle: choose substitutions and evaluate.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      inventoryCode: "R10-Q",
      title: "Worked example for R10-Q",
      promptMarkdown:
        "Use the notes' area and volume material to handle: areas under/between curves and volumes where included.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      inventoryCode: "R11-Q",
      title: "Worked example for R11-Q",
      promptMarkdown:
        "Use the notes' logarithms material to handle: simplify and solve logarithmic expressions/equations.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      inventoryCode: "R12-Q",
      title: "Worked example for R12-Q",
      promptMarkdown:
        "Use the notes' remainder theorem material to handle: use polynomial division/remainders.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000356",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      inventoryCode: "R13-Q",
      title: "Worked example for R13-Q",
      promptMarkdown:
        "Use the notes' binomial theorem material to handle: expand and identify binomial coefficients/terms.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000357",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      inventoryCode: "R14-C",
      title: "Worked example for R14-C",
      promptMarkdown:
        "Use the notes' answers for revision questions material to handle: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: mixed prerequisite technique.",
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Classify, solve, check conditions, and compare with selected-answer form."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      inventoryCode: "R1-Q",
      title: "Practice set: R1-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      inventoryCode: "R2-Q",
      title: "Practice set: R2-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      inventoryCode: "R3-Q",
      title: "Practice set: R3-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      inventoryCode: "R4-Q",
      title: "Practice set: R4-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      inventoryCode: "R5-Q",
      title: "Practice set: R5-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473",
        "00000007-0000-4000-8000-000000003474",
        "00000007-0000-4000-8000-000000003475"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      inventoryCode: "R6-Q",
      title: "Practice set: R6-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483",
        "00000007-0000-4000-8000-000000003484",
        "00000007-0000-4000-8000-000000003485"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000350",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      inventoryCode: "R7-Q",
      title: "Practice set: R7-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003491",
        "00000007-0000-4000-8000-000000003492",
        "00000007-0000-4000-8000-000000003493",
        "00000007-0000-4000-8000-000000003494",
        "00000007-0000-4000-8000-000000003495"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      inventoryCode: "R8-Q",
      title: "Practice set: R8-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003501",
        "00000007-0000-4000-8000-000000003502",
        "00000007-0000-4000-8000-000000003503",
        "00000007-0000-4000-8000-000000003504",
        "00000007-0000-4000-8000-000000003505"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      inventoryCode: "R9-Q",
      title: "Practice set: R9-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003511",
        "00000007-0000-4000-8000-000000003512",
        "00000007-0000-4000-8000-000000003513",
        "00000007-0000-4000-8000-000000003514",
        "00000007-0000-4000-8000-000000003515"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      inventoryCode: "R10-Q",
      title: "Practice set: R10-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003521",
        "00000007-0000-4000-8000-000000003522",
        "00000007-0000-4000-8000-000000003523",
        "00000007-0000-4000-8000-000000003524",
        "00000007-0000-4000-8000-000000003525"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      inventoryCode: "R11-Q",
      title: "Practice set: R11-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003531",
        "00000007-0000-4000-8000-000000003532",
        "00000007-0000-4000-8000-000000003533",
        "00000007-0000-4000-8000-000000003534",
        "00000007-0000-4000-8000-000000003535"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      inventoryCode: "R12-Q",
      title: "Practice set: R12-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003541",
        "00000007-0000-4000-8000-000000003542",
        "00000007-0000-4000-8000-000000003543"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000356",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      inventoryCode: "R13-Q",
      title: "Practice set: R13-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003551",
        "00000007-0000-4000-8000-000000003552",
        "00000007-0000-4000-8000-000000003553"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000357",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000018",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      inventoryCode: "R14-C",
      title: "Practice set: R14-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003561",
        "00000007-0000-4000-8000-000000003562",
        "00000007-0000-4000-8000-000000003563"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000003431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R1-Q: sketch regions, solve polynomial/rational/absolute inequalities. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R1-Q as a computation study unit: sketch regions, solve polynomial/rational/absolute inequalities. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R1-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R1-Q: sketch regions, solve polynomial/rational/absolute inequalities. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R1-Q as a computation study unit: sketch regions, solve polynomial/rational/absolute inequalities. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R1-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R1-Q: sketch regions, solve polynomial/rational/absolute inequalities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003433-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003433-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003433-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003433-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R1-Q as a computation study unit: sketch regions, solve polynomial/rational/absolute inequalities. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R1-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R1-Q: sketch regions, solve polynomial/rational/absolute inequalities. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R1-Q as a computation study unit: sketch regions, solve polynomial/rational/absolute inequalities. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R1-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R1-Q: sketch regions, solve polynomial/rational/absolute inequalities. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R1-Q as a computation study unit: sketch regions, solve polynomial/rational/absolute inequalities. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R1-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R2-Q: exact values, compound/double-angle formulae, amplitude/period, single-sine form. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R2-Q as a computation study unit: exact values, compound/double-angle formulae, amplitude/period, single-sine form. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R2-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R2-Q: exact values, compound/double-angle formulae, amplitude/period, single-sine form. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R2-Q as a computation study unit: exact values, compound/double-angle formulae, amplitude/period, single-sine form. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R2-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R2-Q: exact values, compound/double-angle formulae, amplitude/period, single-sine form. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003443-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003443-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003443-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003443-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R2-Q as a computation study unit: exact values, compound/double-angle formulae, amplitude/period, single-sine form. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R2-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R2-Q: exact values, compound/double-angle formulae, amplitude/period, single-sine form. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R2-Q as a computation study unit: exact values, compound/double-angle formulae, amplitude/period, single-sine form. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R2-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R2-Q: exact values, compound/double-angle formulae, amplitude/period, single-sine form. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R2-Q as a computation study unit: exact values, compound/double-angle formulae, amplitude/period, single-sine form. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R2-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R3-Q: domain/range, graph sketching, split functions, tangent identity. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R3-Q as a computation study unit: domain/range, graph sketching, split functions, tangent identity. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R3-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R3-Q: domain/range, graph sketching, split functions, tangent identity. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R3-Q as a computation study unit: domain/range, graph sketching, split functions, tangent identity. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R3-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R3-Q: domain/range, graph sketching, split functions, tangent identity. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003453-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003453-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003453-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003453-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R3-Q as a computation study unit: domain/range, graph sketching, split functions, tangent identity. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R3-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R3-Q: domain/range, graph sketching, split functions, tangent identity. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R3-Q as a computation study unit: domain/range, graph sketching, split functions, tangent identity. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R3-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R3-Q: domain/range, graph sketching, split functions, tangent identity. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R3-Q as a computation study unit: domain/range, graph sketching, split functions, tangent identity. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R3-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R4-Q: evaluate finite and infinite rational limits. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R4-Q as a computation study unit: evaluate finite and infinite rational limits. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R4-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R4-Q: evaluate finite and infinite rational limits. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R4-Q as a computation study unit: evaluate finite and infinite rational limits. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R4-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R4-Q: evaluate finite and infinite rational limits. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003463-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003463-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003463-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003463-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R4-Q as a computation study unit: evaluate finite and infinite rational limits. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R4-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R4-Q: evaluate finite and infinite rational limits. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R4-Q as a computation study unit: evaluate finite and infinite rational limits. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R4-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R4-Q: evaluate finite and infinite rational limits. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R4-Q as a computation study unit: evaluate finite and infinite rational limits. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R4-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R5-Q: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R5-Q as a computation study unit: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R5-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R5-Q: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R5-Q as a computation study unit: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R5-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R5-Q: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003473-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003473-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003473-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003473-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R5-Q as a computation study unit: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R5-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R5-Q: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R5-Q as a computation study unit: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R5-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R5-Q: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R5-Q as a computation study unit: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R5-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R6-Q: compute tangent/normal equations from derivatives. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R6-Q as a computation study unit: compute tangent/normal equations from derivatives. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R6-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R6-Q: compute tangent/normal equations from derivatives. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R6-Q as a computation study unit: compute tangent/normal equations from derivatives. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R6-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R6-Q: compute tangent/normal equations from derivatives. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003483-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003483-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003483-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003483-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R6-Q as a computation study unit: compute tangent/normal equations from derivatives. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R6-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R6-Q: compute tangent/normal equations from derivatives. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R6-Q as a computation study unit: compute tangent/normal equations from derivatives. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R6-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R6-Q: compute tangent/normal equations from derivatives. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R6-Q as a computation study unit: compute tangent/normal equations from derivatives. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R6-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R7-Q: locate and classify stationary points. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R7-Q as a computation study unit: locate and classify stationary points. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R7-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R7-Q: locate and classify stationary points. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R7-Q as a computation study unit: locate and classify stationary points. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R7-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R7-Q: locate and classify stationary points. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003493-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003493-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003493-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003493-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R7-Q as a computation study unit: locate and classify stationary points. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R7-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R7-Q: locate and classify stationary points. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R7-Q as a computation study unit: locate and classify stationary points. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R7-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000350",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R7-Q: locate and classify stationary points. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R7-Q as a computation study unit: locate and classify stationary points. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R7-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R8-Q: basic antiderivatives and definite integrals. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R8-Q as a computation study unit: basic antiderivatives and definite integrals. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R8-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R8-Q: basic antiderivatives and definite integrals. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R8-Q as a computation study unit: basic antiderivatives and definite integrals. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R8-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R8-Q: basic antiderivatives and definite integrals. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003503-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003503-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003503-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003503-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R8-Q as a computation study unit: basic antiderivatives and definite integrals. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R8-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R8-Q: basic antiderivatives and definite integrals. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R8-Q as a computation study unit: basic antiderivatives and definite integrals. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R8-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000351",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R8-Q: basic antiderivatives and definite integrals. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R8-Q as a computation study unit: basic antiderivatives and definite integrals. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R8-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R9-Q: choose substitutions and evaluate. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R9-Q as a computation study unit: choose substitutions and evaluate. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R9-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R9-Q: choose substitutions and evaluate. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R9-Q as a computation study unit: choose substitutions and evaluate. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R9-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R9-Q: choose substitutions and evaluate. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003513-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003513-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003513-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003513-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R9-Q as a computation study unit: choose substitutions and evaluate. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R9-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. R9-Q: choose substitutions and evaluate. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000018032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R9-Q as a computation study unit: choose substitutions and evaluate. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R9-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000352",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. R9-Q: choose substitutions and evaluate. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000018041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000018042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R9-Q as a computation study unit: choose substitutions and evaluate. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R9-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R10-Q: areas under/between curves and volumes where included. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R10-Q as a computation study unit: areas under/between curves and volumes where included. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R10-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R10-Q: areas under/between curves and volumes where included. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R10-Q as a computation study unit: areas under/between curves and volumes where included. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R10-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R10-Q: areas under/between curves and volumes where included. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003523-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003523-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003523-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003523-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R10-Q as a computation study unit: areas under/between curves and volumes where included. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R10-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R10-Q: areas under/between curves and volumes where included. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R10-Q as a computation study unit: areas under/between curves and volumes where included. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R10-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000353",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R10-Q: areas under/between curves and volumes where included. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R10-Q as a computation study unit: areas under/between curves and volumes where included. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R10-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R11-Q: simplify and solve logarithmic expressions/equations. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R11-Q as a computation study unit: simplify and solve logarithmic expressions/equations. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R11-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. R11-Q: simplify and solve logarithmic expressions/equations. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R11-Q as a computation study unit: simplify and solve logarithmic expressions/equations. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R11-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. R11-Q: simplify and solve logarithmic expressions/equations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003533-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003533-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003533-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003533-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R11-Q as a computation study unit: simplify and solve logarithmic expressions/equations. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R11-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R11-Q: simplify and solve logarithmic expressions/equations. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R11-Q as a computation study unit: simplify and solve logarithmic expressions/equations. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R11-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000354",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. R11-Q: simplify and solve logarithmic expressions/equations. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R11-Q as a computation study unit: simplify and solve logarithmic expressions/equations. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R11-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. R12-Q: use polynomial division/remainders. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R12-Q as a theorem study unit: use polynomial division/remainders. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R12-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. R12-Q: use polynomial division/remainders. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "21",
      validation: {
        kind: "numeric",
        expected: 21,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R12-Q as a theorem study unit: use polynomial division/remainders. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "21",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R12-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000355",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. R12-Q: use polynomial division/remainders. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003543-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003543-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003543-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003543-3"]
      },
      hints: [
        "Use the theorem role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R12-Q as a theorem study unit: use polynomial division/remainders. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R12-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. R13-Q: expand and identify binomial coefficients/terms. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R13-Q as a theorem study unit: expand and identify binomial coefficients/terms. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R13-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. R13-Q: expand and identify binomial coefficients/terms. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "21",
      validation: {
        kind: "numeric",
        expected: 21,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R13-Q as a theorem study unit: expand and identify binomial coefficients/terms. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "21",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R13-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000356",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. R13-Q: expand and identify binomial coefficients/terms. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003553-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003553-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003553-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003553-3"]
      },
      hints: [
        "Use the theorem role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R13-Q as a theorem study unit: expand and identify binomial coefficients/terms. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ],
      tags: ["R1", "C10.P", "theorem", "R13-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. R14-C: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation. Classify, solve, check conditions, and compare with selected-answer form.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R14-C as a computation study unit: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R14-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. R14-C: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "21",
      validation: {
        kind: "numeric",
        expected: 21,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use R14-C as a computation study unit: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "21",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R14-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000018",
      subTopicId: "00000003-0000-4000-8000-000000000357",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. R14-C: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003563-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the topic, choose the matching chapter method, and complete the calculation under exam timing."
        },
        {
          id: "00000007-0000-4000-8000-000000003563-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003563-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003563-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use R14-C as a computation study unit: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation. Start from mixed prerequisite technique, apply the chapter method (Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.), and avoid the common trap: Jumping to a memorised method before classifying the problem.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ],
      tags: ["R1", "C10.P", "computation", "R14-C", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000018",
      title: "R1 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435",
        "00000007-0000-4000-8000-000000003441"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ],
      tags: ["R1", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000018",
      widgetKey: "revision-gauntlet",
      title: "R1: Revision Gauntlet",
      promptMarkdown:
        "Use the revision gauntlet to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000018",
      widgetKey: "revision-gauntlet",
      title: "R1: Revision Gauntlet",
      promptMarkdown:
        "Use the revision gauntlet to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000003431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003431",
      title: "R1-Q answer help",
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
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003432",
      title: "R1-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003433",
      title: "R1-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003434",
      title: "R1-Q answer help",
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
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003435",
      title: "R1-Q answer help",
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
          sectionCode: "C10.P",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003441",
      title: "R2-Q answer help",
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
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003442",
      title: "R2-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003443",
      title: "R2-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003444",
      title: "R2-Q answer help",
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
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003445",
      title: "R2-Q answer help",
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
          sectionCode: "C10.P",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003451",
      title: "R3-Q answer help",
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
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003452",
      title: "R3-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003453",
      title: "R3-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003454",
      title: "R3-Q answer help",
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
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003455",
      title: "R3-Q answer help",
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
          sectionCode: "C10.P",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003461",
      title: "R4-Q answer help",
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
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003462",
      title: "R4-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003463",
      title: "R4-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003464",
      title: "R4-Q answer help",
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
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003465",
      title: "R4-Q answer help",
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
          sectionCode: "C10.P",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003471",
      title: "R5-Q answer help",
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
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003472",
      title: "R5-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003473",
      title: "R5-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003474",
      title: "R5-Q answer help",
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
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003475",
      title: "R5-Q answer help",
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
          sectionCode: "C10.P",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003481",
      title: "R6-Q answer help",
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
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003482",
      title: "R6-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003483",
      title: "R6-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003484",
      title: "R6-Q answer help",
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
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003485",
      title: "R6-Q answer help",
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
          sectionCode: "C10.P",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003491",
      title: "R7-Q answer help",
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
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003492",
      title: "R7-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003493",
      title: "R7-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003494",
      title: "R7-Q answer help",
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
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003495",
      title: "R7-Q answer help",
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
          sectionCode: "C10.P",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003501",
      title: "R8-Q answer help",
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
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003502",
      title: "R8-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003503",
      title: "R8-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003504",
      title: "R8-Q answer help",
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
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003505",
      title: "R8-Q answer help",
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
          sectionCode: "C10.P",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003511",
      title: "R9-Q answer help",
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
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003512",
      title: "R9-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003513",
      title: "R9-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003514",
      title: "R9-Q answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003515",
      title: "R9-Q answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003521",
      title: "R10-Q answer help",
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
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003522",
      title: "R10-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003523",
      title: "R10-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003524",
      title: "R10-Q answer help",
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
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003525",
      title: "R10-Q answer help",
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
          sectionCode: "C10.P",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003531",
      title: "R11-Q answer help",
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
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003532",
      title: "R11-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003533",
      title: "R11-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003534",
      title: "R11-Q answer help",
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
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003535",
      title: "R11-Q answer help",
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
          sectionCode: "C10.P",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003541",
      title: "R12-Q answer help",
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
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003542",
      title: "R12-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003543",
      title: "R12-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003551",
      title: "R13-Q answer help",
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
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003552",
      title: "R13-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003553",
      title: "R13-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003561",
      title: "R14-C answer help",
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
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003562",
      title: "R14-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003563",
      title: "R14-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "R14-C"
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
    id: "00000008-0000-4000-8000-000000000018",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "r1-boss",
    title: "R1 Boss Fight: Prerequisite algebra and calculus revision",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000018",
    questionIds: [
      "00000007-0000-4000-8000-000000003431",
      "00000007-0000-4000-8000-000000003432",
      "00000007-0000-4000-8000-000000003433",
      "00000007-0000-4000-8000-000000003434",
      "00000007-0000-4000-8000-000000003435",
      "00000007-0000-4000-8000-000000003441",
      "00000007-0000-4000-8000-000000003442",
      "00000007-0000-4000-8000-000000003443",
      "00000007-0000-4000-8000-000000003444",
      "00000007-0000-4000-8000-000000003445"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: [],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "R1-Q#344",
      code: "R1-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ]
    },
    {
      leafKey: "R2-Q#345",
      code: "R2-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ]
    },
    {
      leafKey: "R3-Q#346",
      code: "R3-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ]
    },
    {
      leafKey: "R4-Q#347",
      code: "R4-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ]
    },
    {
      leafKey: "R5-Q#348",
      code: "R5-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473",
        "00000007-0000-4000-8000-000000003474",
        "00000007-0000-4000-8000-000000003475"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473",
        "00000007-0000-4000-8000-000000003474",
        "00000007-0000-4000-8000-000000003475"
      ]
    },
    {
      leafKey: "R6-Q#349",
      code: "R6-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483",
        "00000007-0000-4000-8000-000000003484",
        "00000007-0000-4000-8000-000000003485"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483",
        "00000007-0000-4000-8000-000000003484",
        "00000007-0000-4000-8000-000000003485"
      ]
    },
    {
      leafKey: "R7-Q#350",
      code: "R7-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003491",
        "00000007-0000-4000-8000-000000003492",
        "00000007-0000-4000-8000-000000003493",
        "00000007-0000-4000-8000-000000003494",
        "00000007-0000-4000-8000-000000003495"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003491",
        "00000007-0000-4000-8000-000000003492",
        "00000007-0000-4000-8000-000000003493",
        "00000007-0000-4000-8000-000000003494",
        "00000007-0000-4000-8000-000000003495"
      ]
    },
    {
      leafKey: "R8-Q#351",
      code: "R8-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003501",
        "00000007-0000-4000-8000-000000003502",
        "00000007-0000-4000-8000-000000003503",
        "00000007-0000-4000-8000-000000003504",
        "00000007-0000-4000-8000-000000003505"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003501",
        "00000007-0000-4000-8000-000000003502",
        "00000007-0000-4000-8000-000000003503",
        "00000007-0000-4000-8000-000000003504",
        "00000007-0000-4000-8000-000000003505"
      ]
    },
    {
      leafKey: "R9-Q#352",
      code: "R9-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003511",
        "00000007-0000-4000-8000-000000003512",
        "00000007-0000-4000-8000-000000003513",
        "00000007-0000-4000-8000-000000003514",
        "00000007-0000-4000-8000-000000003515"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003511",
        "00000007-0000-4000-8000-000000003512",
        "00000007-0000-4000-8000-000000003513"
      ]
    },
    {
      leafKey: "R10-Q#353",
      code: "R10-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003521",
        "00000007-0000-4000-8000-000000003522",
        "00000007-0000-4000-8000-000000003523",
        "00000007-0000-4000-8000-000000003524",
        "00000007-0000-4000-8000-000000003525"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003521",
        "00000007-0000-4000-8000-000000003522",
        "00000007-0000-4000-8000-000000003523",
        "00000007-0000-4000-8000-000000003524",
        "00000007-0000-4000-8000-000000003525"
      ]
    },
    {
      leafKey: "R11-Q#354",
      code: "R11-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003531",
        "00000007-0000-4000-8000-000000003532",
        "00000007-0000-4000-8000-000000003533",
        "00000007-0000-4000-8000-000000003534",
        "00000007-0000-4000-8000-000000003535"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003531",
        "00000007-0000-4000-8000-000000003532",
        "00000007-0000-4000-8000-000000003533",
        "00000007-0000-4000-8000-000000003534",
        "00000007-0000-4000-8000-000000003535"
      ]
    },
    {
      leafKey: "R12-Q#355",
      code: "R12-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003541",
        "00000007-0000-4000-8000-000000003542",
        "00000007-0000-4000-8000-000000003543"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003541",
        "00000007-0000-4000-8000-000000003542",
        "00000007-0000-4000-8000-000000003543"
      ]
    },
    {
      leafKey: "R13-Q#356",
      code: "R13-Q",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003551",
        "00000007-0000-4000-8000-000000003552",
        "00000007-0000-4000-8000-000000003553"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003551",
        "00000007-0000-4000-8000-000000003552",
        "00000007-0000-4000-8000-000000003553"
      ]
    },
    {
      leafKey: "R14-C#357",
      code: "R14-C",
      chapterCode: "R1",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003561",
        "00000007-0000-4000-8000-000000003562",
        "00000007-0000-4000-8000-000000003563"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "revision-gauntlet",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003561",
        "00000007-0000-4000-8000-000000003562",
        "00000007-0000-4000-8000-000000003563"
      ]
    }
  ]
};
