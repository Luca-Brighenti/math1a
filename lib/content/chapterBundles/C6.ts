import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000013",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C6",
    strand: "calculus",
    title: "Inverse Functions",
    order: 13,
    topicIds: ["00000002-0000-4000-8000-000000000013"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C6",
        note: "C6"
      }
    ],
    summary: "Full-course study track for Inverse Functions."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000013",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C6",
    strand: "calculus",
    course: "shared",
    title: "Inverse Functions",
    summary:
      "undoing functions and graphical intuition for inverses. one-to-one/injective function and horizontal-line test. horizontal line test; monotone increasing or decreasing functions are one-to-one.",
    order: 13,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000012"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000247",
      "00000003-0000-4000-8000-000000000248",
      "00000003-0000-4000-8000-000000000249",
      "00000003-0000-4000-8000-000000000250",
      "00000003-0000-4000-8000-000000000251",
      "00000003-0000-4000-8000-000000000252",
      "00000003-0000-4000-8000-000000000253",
      "00000003-0000-4000-8000-000000000254",
      "00000003-0000-4000-8000-000000000255",
      "00000003-0000-4000-8000-000000000256",
      "00000003-0000-4000-8000-000000000257",
      "00000003-0000-4000-8000-000000000258",
      "00000003-0000-4000-8000-000000000259",
      "00000003-0000-4000-8000-000000000260"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C6",
        note: "C6"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.1-T",
      title: "Topic: undoing functions and graphical intuition for inverses",
      order: 247,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. undoing functions and graphical intuition for inverses. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.1 Preliminary examples and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.2-D",
      title: "Definitions: one-to-one/injective function and horizontal-line test",
      order: 248,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. one-to-one/injective function and horizontal-line test. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.2 One-to-one functions and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.2-H",
      title: "Theorem/proposition family: horizontal line test",
      order: 249,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. horizontal line test; monotone increasing or decreasing functions are one-to-one. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.2 One-to-one functions and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.2-C",
      title: "Worked examples: test one-to-one behaviour and restrict domains",
      order: 250,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. test one-to-one behaviour and restrict domains. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.2 One-to-one functions and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.3-D",
      title:
        "Definitions: inverse function, inverse domain/range relationship, composition identity",
      order: 251,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. inverse function, inverse domain/range relationship, composition identity. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.3 Inverse functions and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.3-H",
      title:
        "Theorem: a one-to-one function has a unique inverse with swapped domain/range and composit...",
      order: 252,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513",
        "00000007-0000-4000-8000-000000002514",
        "00000007-0000-4000-8000-000000002515"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. a one-to-one function has a unique inverse with swapped domain/range and composition identities. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.3 Inverse functions and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.3-C",
      title: "Worked examples: find inverse formulae and graph inverse functions",
      order: 253,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523",
        "00000007-0000-4000-8000-000000002524",
        "00000007-0000-4000-8000-000000002525"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. find inverse formulae and graph inverse functions. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.3 Inverse functions and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.4-H",
      title:
        "Theorem: derivative of an inverse function and hypotheses for local inverse behaviour",
      order: 254,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. derivative of an inverse function and hypotheses for local inverse behaviour. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.4 Inverse function theorem and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.4-C",
      title:
        "Worked examples: compute inverse derivatives without explicitly finding the inverse",
      order: 255,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002544",
        "00000007-0000-4000-8000-000000002545"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute inverse derivatives without explicitly finding the inverse. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.4 Inverse function theorem and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.5-D",
      title: "Definitions: arcsin, arccos, arctan and their restricted domains/ranges",
      order: 256,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002554",
        "00000007-0000-4000-8000-000000002555"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. arcsin, arccos, arctan and their restricted domains/ranges. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.5 Inverse trigonometric functions and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.5-H",
      title: "Theorem/formula family: applications to the trigonometric functions",
      order: 257,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563",
        "00000007-0000-4000-8000-000000002564",
        "00000007-0000-4000-8000-000000002565"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.5 Inverse trigonometric functions and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.5-C",
      title:
        "Worked examples: evaluate inverse trig expressions and differentiate inverse trig functions",
      order: 258,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002574",
        "00000007-0000-4000-8000-000000002575"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate inverse trig expressions and differentiate inverse trig functions. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.5 Inverse trigonometric functions and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.6-A",
      title: "Application: Maple inverse-function and inverse-trig syntax",
      order: 259,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple inverse-function and inverse-trig syntax. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.6 Maple notes and is included as an exam-ready study unit for C6. Inverse Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C6.P-Q",
      title:
        "Practice categories: injectivity, inverse functions, inverse derivatives, inverse trig, Maple",
      order: 260,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. injectivity, inverse functions, inverse derivatives, inverse trig, Maple. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.P Problems for Chapter 6 and is included as an exam-ready study unit for C6. Inverse Functions."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      inventoryCode: "C6.1-T",
      kind: "definition",
      title: "C6.1-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. undoing functions and graphical intuition for inverses. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.1 Preliminary examples and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      inventoryCode: "C6.2-D",
      kind: "definition",
      title: "C6.2-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. one-to-one/injective function and horizontal-line test. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.2 One-to-one functions and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      inventoryCode: "C6.2-H",
      kind: "theorem",
      title: "C6.2-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. horizontal line test; monotone increasing or decreasing functions are one-to-one. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.2 One-to-one functions and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      inventoryCode: "C6.2-C",
      kind: "computation",
      title: "C6.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. test one-to-one behaviour and restrict domains. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.2 One-to-one functions and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      inventoryCode: "C6.3-D",
      kind: "definition",
      title: "C6.3-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. inverse function, inverse domain/range relationship, composition identity. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.3 Inverse functions and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      inventoryCode: "C6.3-H",
      kind: "theorem",
      title: "C6.3-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. a one-to-one function has a unique inverse with swapped domain/range and composition identities. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.3 Inverse functions and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513",
        "00000007-0000-4000-8000-000000002514",
        "00000007-0000-4000-8000-000000002515"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      inventoryCode: "C6.3-C",
      kind: "computation",
      title: "C6.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. find inverse formulae and graph inverse functions. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.3 Inverse functions and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523",
        "00000007-0000-4000-8000-000000002524",
        "00000007-0000-4000-8000-000000002525"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      inventoryCode: "C6.4-H",
      kind: "theorem",
      title: "C6.4-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. derivative of an inverse function and hypotheses for local inverse behaviour. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.4 Inverse function theorem and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      inventoryCode: "C6.4-C",
      kind: "computation",
      title: "C6.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute inverse derivatives without explicitly finding the inverse. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.4 Inverse function theorem and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002544",
        "00000007-0000-4000-8000-000000002545"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      inventoryCode: "C6.5-D",
      kind: "definition",
      title: "C6.5-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. arcsin, arccos, arctan and their restricted domains/ranges. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.5 Inverse trigonometric functions and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002554",
        "00000007-0000-4000-8000-000000002555"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      inventoryCode: "C6.5-H",
      kind: "theorem",
      title: "C6.5-H Theorem/formula family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.5 Inverse trigonometric functions and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563",
        "00000007-0000-4000-8000-000000002564",
        "00000007-0000-4000-8000-000000002565"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      inventoryCode: "C6.5-C",
      kind: "computation",
      title: "C6.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate inverse trig expressions and differentiate inverse trig functions. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.5 Inverse trigonometric functions and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002574",
        "00000007-0000-4000-8000-000000002575"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      inventoryCode: "C6.6-A",
      kind: "application",
      title: "C6.6-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple inverse-function and inverse-trig syntax. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.6 Maple notes and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      inventoryCode: "C6.P-Q",
      kind: "computation",
      title: "C6.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. injectivity, inverse functions, inverse derivatives, inverse trig, Maple. Core method: Restrict to one-to-one intervals and relate inverse values through the original function. Formal anchor: $(f^{-1})'(y)=\\frac{1}{f'(x)}$. Common trap: Forgetting the domain restriction for inverse trig functions. Exam move: Show one-to-one behaviour before differentiating an inverse. This lesson is tied to C6.P Problems for Chapter 6 and is included as an exam-ready study unit for C6. Inverse Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      inventoryCode: "C6.1-T",
      title: "Worked example for C6.1-T",
      promptMarkdown:
        "Use the notes' topic material to handle: undoing functions and graphical intuition for inverses.",
      stepsMarkdown: [
        "Identify the item as a definition task from C6.1 Preliminary examples.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      inventoryCode: "C6.2-D",
      title: "Worked example for C6.2-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: one-to-one/injective function and horizontal-line test.",
      stepsMarkdown: [
        "Identify the item as a definition task from C6.2 One-to-one functions.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      inventoryCode: "C6.2-H",
      title: "Worked example for C6.2-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: horizontal line test; monotone increasing or decreasing functions are one-to-one.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C6.2 One-to-one functions.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      inventoryCode: "C6.2-C",
      title: "Worked example for C6.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: test one-to-one behaviour and restrict domains.",
      stepsMarkdown: [
        "Identify the item as a computation task from C6.2 One-to-one functions.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      inventoryCode: "C6.3-D",
      title: "Worked example for C6.3-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: inverse function, inverse domain/range relationship, composition identity.",
      stepsMarkdown: [
        "Identify the item as a definition task from C6.3 Inverse functions.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      inventoryCode: "C6.3-H",
      title: "Worked example for C6.3-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: a one-to-one function has a unique inverse with swapped domain/range and composition identities.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C6.3 Inverse functions.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      inventoryCode: "C6.3-C",
      title: "Worked example for C6.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: find inverse formulae and graph inverse functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C6.3 Inverse functions.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      inventoryCode: "C6.4-H",
      title: "Worked example for C6.4-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: derivative of an inverse function and hypotheses for local inverse behaviour.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C6.4 Inverse function theorem.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      inventoryCode: "C6.4-C",
      title: "Worked example for C6.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: compute inverse derivatives without explicitly finding the inverse.",
      stepsMarkdown: [
        "Identify the item as a computation task from C6.4 Inverse function theorem.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      inventoryCode: "C6.5-D",
      title: "Worked example for C6.5-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: arcsin, arccos, arctan and their restricted domains/ranges.",
      stepsMarkdown: [
        "Identify the item as a definition task from C6.5 Inverse trigonometric functions.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      inventoryCode: "C6.5-H",
      title: "Worked example for C6.5-H",
      promptMarkdown:
        "Use the notes' theorem/formula family material to handle: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C6.5 Inverse trigonometric functions.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      inventoryCode: "C6.5-C",
      title: "Worked example for C6.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: evaluate inverse trig expressions and differentiate inverse trig functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C6.5 Inverse trigonometric functions.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      inventoryCode: "C6.6-A",
      title: "Worked example for C6.6-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple inverse-function and inverse-trig syntax.",
      stepsMarkdown: [
        "Identify the item as a application task from C6.6 Maple notes.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      inventoryCode: "C6.P-Q",
      title: "Worked example for C6.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: injectivity, inverse functions, inverse derivatives, inverse trig, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from C6.P Problems for Chapter 6.",
        "Write the formal anchor first: $(f^{-1})'(y)=\\frac{1}{f'(x)}$.",
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show one-to-one behaviour before differentiating an inverse."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      inventoryCode: "C6.1-T",
      title: "Practice set: C6.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      inventoryCode: "C6.2-D",
      title: "Practice set: C6.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      inventoryCode: "C6.2-H",
      title: "Practice set: C6.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      inventoryCode: "C6.2-C",
      title: "Practice set: C6.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      inventoryCode: "C6.3-D",
      title: "Practice set: C6.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      inventoryCode: "C6.3-H",
      title: "Practice set: C6.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513",
        "00000007-0000-4000-8000-000000002514",
        "00000007-0000-4000-8000-000000002515"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      inventoryCode: "C6.3-C",
      title: "Practice set: C6.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523",
        "00000007-0000-4000-8000-000000002524",
        "00000007-0000-4000-8000-000000002525"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      inventoryCode: "C6.4-H",
      title: "Practice set: C6.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      inventoryCode: "C6.4-C",
      title: "Practice set: C6.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002544",
        "00000007-0000-4000-8000-000000002545"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000256",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      inventoryCode: "C6.5-D",
      title: "Practice set: C6.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002554",
        "00000007-0000-4000-8000-000000002555"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000257",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      inventoryCode: "C6.5-H",
      title: "Practice set: C6.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563",
        "00000007-0000-4000-8000-000000002564",
        "00000007-0000-4000-8000-000000002565"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000258",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      inventoryCode: "C6.5-C",
      title: "Practice set: C6.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002574",
        "00000007-0000-4000-8000-000000002575"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000259",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      inventoryCode: "C6.6-A",
      title: "Practice set: C6.6-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000260",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      inventoryCode: "C6.P-Q",
      title: "Practice set: C6.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.1-T: undoing functions and graphical intuition for inverses. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C6.1 Preliminary examples.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.1-T as a definition study unit: undoing functions and graphical intuition for inverses. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: ["C6", "C6.1", "definition", "C6.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C6.1-T: undoing functions and graphical intuition for inverses. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C6.1 Preliminary examples.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.1-T as a definition study unit: undoing functions and graphical intuition for inverses. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: ["C6", "C6.1", "definition", "C6.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.1-T: undoing functions and graphical intuition for inverses. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002463-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002463-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002463-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002463-3"]
      },
      hints: [
        "Use the definition role and the section C6.1 Preliminary examples.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.1-T as a definition study unit: undoing functions and graphical intuition for inverses. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: ["C6", "C6.1", "definition", "C6.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.1-T: undoing functions and graphical intuition for inverses. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C6.1 Preliminary examples.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.1-T as a definition study unit: undoing functions and graphical intuition for inverses. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: ["C6", "C6.1", "definition", "C6.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.1-T: undoing functions and graphical intuition for inverses. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C6.1 Preliminary examples.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.1-T as a definition study unit: undoing functions and graphical intuition for inverses. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: ["C6", "C6.1", "definition", "C6.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.2-D: one-to-one/injective function and horizontal-line test. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-D as a definition study unit: one-to-one/injective function and horizontal-line test. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: ["C6", "C6.2", "definition", "C6.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C6.2-D: one-to-one/injective function and horizontal-line test. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 13],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-D as a definition study unit: one-to-one/injective function and horizontal-line test. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,13)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: ["C6", "C6.2", "definition", "C6.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.2-D: one-to-one/injective function and horizontal-line test. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002473-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002473-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002473-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002473-3"]
      },
      hints: [
        "Use the definition role and the section C6.2 One-to-one functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.2-D as a definition study unit: one-to-one/injective function and horizontal-line test. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: ["C6", "C6.2", "definition", "C6.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C6.2-D: one-to-one/injective function and horizontal-line test. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 13],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-D as a definition study unit: one-to-one/injective function and horizontal-line test. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,13)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: ["C6", "C6.2", "definition", "C6.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C6.2-D: one-to-one/injective function and horizontal-line test. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 13],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-D as a definition study unit: one-to-one/injective function and horizontal-line test. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,13)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: ["C6", "C6.2", "definition", "C6.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.2-H: horizontal line test; monotone increasing or decreasing functions are one-to-one. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-H as a theorem study unit: horizontal line test; monotone increasing or decreasing functions are one-to-one. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C6.2-H: horizontal line test; monotone increasing or decreasing functions are one-to-one. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 13],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-H as a theorem study unit: horizontal line test; monotone increasing or decreasing functions are one-to-one. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,13)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.2-H: horizontal line test; monotone increasing or decreasing functions are one-to-one. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002483-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002483-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002483-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002483-3"]
      },
      hints: [
        "Use the theorem role and the section C6.2 One-to-one functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.2-H as a theorem study unit: horizontal line test; monotone increasing or decreasing functions are one-to-one. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C6.2-H: horizontal line test; monotone increasing or decreasing functions are one-to-one. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 13],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-H as a theorem study unit: horizontal line test; monotone increasing or decreasing functions are one-to-one. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,13)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C6.2-H: horizontal line test; monotone increasing or decreasing functions are one-to-one. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 13],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-H as a theorem study unit: horizontal line test; monotone increasing or decreasing functions are one-to-one. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,13)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.2-C: test one-to-one behaviour and restrict domains. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-C as a computation study unit: test one-to-one behaviour and restrict domains. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: ["C6", "C6.2", "computation", "C6.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C6.2-C: test one-to-one behaviour and restrict domains. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-C as a computation study unit: test one-to-one behaviour and restrict domains. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: ["C6", "C6.2", "computation", "C6.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.2-C: test one-to-one behaviour and restrict domains. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002493-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002493-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002493-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002493-3"]
      },
      hints: [
        "Use the computation role and the section C6.2 One-to-one functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.2-C as a computation study unit: test one-to-one behaviour and restrict domains. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: ["C6", "C6.2", "computation", "C6.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.2-C: test one-to-one behaviour and restrict domains. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-C as a computation study unit: test one-to-one behaviour and restrict domains. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: ["C6", "C6.2", "computation", "C6.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.2-C: test one-to-one behaviour and restrict domains. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.2 One-to-one functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.2-C as a computation study unit: test one-to-one behaviour and restrict domains. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: ["C6", "C6.2", "computation", "C6.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.3-D: inverse function, inverse domain/range relationship, composition identity. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-D as a definition study unit: inverse function, inverse domain/range relationship, composition identity. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: ["C6", "C6.3", "definition", "C6.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C6.3-D: inverse function, inverse domain/range relationship, composition identity. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-D as a definition study unit: inverse function, inverse domain/range relationship, composition identity. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: ["C6", "C6.3", "definition", "C6.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.3-D: inverse function, inverse domain/range relationship, composition identity. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002503-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002503-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002503-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002503-3"]
      },
      hints: [
        "Use the definition role and the section C6.3 Inverse functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.3-D as a definition study unit: inverse function, inverse domain/range relationship, composition identity. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: ["C6", "C6.3", "definition", "C6.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.3-D: inverse function, inverse domain/range relationship, composition identity. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-D as a definition study unit: inverse function, inverse domain/range relationship, composition identity. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: ["C6", "C6.3", "definition", "C6.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.3-D: inverse function, inverse domain/range relationship, composition identity. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-D as a definition study unit: inverse function, inverse domain/range relationship, composition identity. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: ["C6", "C6.3", "definition", "C6.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.3-H: a one-to-one function has a unique inverse with swapped domain/range and composition identities. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-H as a theorem study unit: a one-to-one function has a unique inverse with swapped domain/range and composition identities. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C6.3-H: a one-to-one function has a unique inverse with swapped domain/range and composition identities. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-H as a theorem study unit: a one-to-one function has a unique inverse with swapped domain/range and composition identities. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.3-H: a one-to-one function has a unique inverse with swapped domain/range and composition identities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002513-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002513-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002513-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002513-3"]
      },
      hints: [
        "Use the theorem role and the section C6.3 Inverse functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.3-H as a theorem study unit: a one-to-one function has a unique inverse with swapped domain/range and composition identities. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C6.3-H: a one-to-one function has a unique inverse with swapped domain/range and composition identities. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000013032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-H as a theorem study unit: a one-to-one function has a unique inverse with swapped domain/range and composition identities. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C6.3-H: a one-to-one function has a unique inverse with swapped domain/range and composition identities. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000013042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-H as a theorem study unit: a one-to-one function has a unique inverse with swapped domain/range and composition identities. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.3-C: find inverse formulae and graph inverse functions. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-C as a computation study unit: find inverse formulae and graph inverse functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: ["C6", "C6.3", "computation", "C6.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C6.3-C: find inverse formulae and graph inverse functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-C as a computation study unit: find inverse formulae and graph inverse functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: ["C6", "C6.3", "computation", "C6.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.3-C: find inverse formulae and graph inverse functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002523-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002523-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002523-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002523-3"]
      },
      hints: [
        "Use the computation role and the section C6.3 Inverse functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.3-C as a computation study unit: find inverse formulae and graph inverse functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: ["C6", "C6.3", "computation", "C6.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.3-C: find inverse formulae and graph inverse functions. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-C as a computation study unit: find inverse formulae and graph inverse functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: ["C6", "C6.3", "computation", "C6.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.3-C: find inverse formulae and graph inverse functions. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.3 Inverse functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.3-C as a computation study unit: find inverse formulae and graph inverse functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: ["C6", "C6.3", "computation", "C6.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C6.4-H: derivative of an inverse function and hypotheses for local inverse behaviour. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C6.4 Inverse function theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.4-H as a theorem study unit: derivative of an inverse function and hypotheses for local inverse behaviour. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      tags: ["C6", "C6.4", "theorem", "C6.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C6.4-H: derivative of an inverse function and hypotheses for local inverse behaviour. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C6.4 Inverse function theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.4-H as a theorem study unit: derivative of an inverse function and hypotheses for local inverse behaviour. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      tags: ["C6", "C6.4", "theorem", "C6.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000254",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C6.4-H: derivative of an inverse function and hypotheses for local inverse behaviour. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002533-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002533-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002533-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002533-3"]
      },
      hints: [
        "Use the theorem role and the section C6.4 Inverse function theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.4-H as a theorem study unit: derivative of an inverse function and hypotheses for local inverse behaviour. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      tags: ["C6", "C6.4", "theorem", "C6.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.4-C: compute inverse derivatives without explicitly finding the inverse. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.4 Inverse function theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.4-C as a computation study unit: compute inverse derivatives without explicitly finding the inverse. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: ["C6", "C6.4", "computation", "C6.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C6.4-C: compute inverse derivatives without explicitly finding the inverse. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C6.4 Inverse function theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.4-C as a computation study unit: compute inverse derivatives without explicitly finding the inverse. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: ["C6", "C6.4", "computation", "C6.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.4-C: compute inverse derivatives without explicitly finding the inverse. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002543-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002543-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002543-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002543-3"]
      },
      hints: [
        "Use the computation role and the section C6.4 Inverse function theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.4-C as a computation study unit: compute inverse derivatives without explicitly finding the inverse. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: ["C6", "C6.4", "computation", "C6.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.4-C: compute inverse derivatives without explicitly finding the inverse. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.4 Inverse function theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.4-C as a computation study unit: compute inverse derivatives without explicitly finding the inverse. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: ["C6", "C6.4", "computation", "C6.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000255",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.4-C: compute inverse derivatives without explicitly finding the inverse. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.4 Inverse function theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.4-C as a computation study unit: compute inverse derivatives without explicitly finding the inverse. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: ["C6", "C6.4", "computation", "C6.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.5-D: arcsin, arccos, arctan and their restricted domains/ranges. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-D as a definition study unit: arcsin, arccos, arctan and their restricted domains/ranges. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: ["C6", "C6.5", "definition", "C6.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C6.5-D: arcsin, arccos, arctan and their restricted domains/ranges. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-D as a definition study unit: arcsin, arccos, arctan and their restricted domains/ranges. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: ["C6", "C6.5", "definition", "C6.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.5-D: arcsin, arccos, arctan and their restricted domains/ranges. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002553-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002553-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002553-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002553-3"]
      },
      hints: [
        "Use the definition role and the section C6.5 Inverse trigonometric functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.5-D as a definition study unit: arcsin, arccos, arctan and their restricted domains/ranges. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: ["C6", "C6.5", "definition", "C6.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.5-D: arcsin, arccos, arctan and their restricted domains/ranges. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-D as a definition study unit: arcsin, arccos, arctan and their restricted domains/ranges. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: ["C6", "C6.5", "definition", "C6.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000256",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.5-D: arcsin, arccos, arctan and their restricted domains/ranges. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-D as a definition study unit: arcsin, arccos, arctan and their restricted domains/ranges. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: ["C6", "C6.5", "definition", "C6.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.5-H: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-H as a theorem study unit: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C6.5-H: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-H as a theorem study unit: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.5-H: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002563-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002563-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002563-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002563-3"]
      },
      hints: [
        "Use the theorem role and the section C6.5 Inverse trigonometric functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.5-H as a theorem study unit: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C6.5-H: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000013032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-H as a theorem study unit: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000257",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C6.5-H: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000013042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-H as a theorem study unit: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.5-C: evaluate inverse trig expressions and differentiate inverse trig functions. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-C as a computation study unit: evaluate inverse trig expressions and differentiate inverse trig functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: ["C6", "C6.5", "computation", "C6.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C6.5-C: evaluate inverse trig expressions and differentiate inverse trig functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-C as a computation study unit: evaluate inverse trig expressions and differentiate inverse trig functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: ["C6", "C6.5", "computation", "C6.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C6.5-C: evaluate inverse trig expressions and differentiate inverse trig functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002573-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002573-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002573-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002573-3"]
      },
      hints: [
        "Use the computation role and the section C6.5 Inverse trigonometric functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.5-C as a computation study unit: evaluate inverse trig expressions and differentiate inverse trig functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: ["C6", "C6.5", "computation", "C6.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.5-C: evaluate inverse trig expressions and differentiate inverse trig functions. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-C as a computation study unit: evaluate inverse trig expressions and differentiate inverse trig functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: ["C6", "C6.5", "computation", "C6.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000258",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C6.5-C: evaluate inverse trig expressions and differentiate inverse trig functions. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.5 Inverse trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.5-C as a computation study unit: evaluate inverse trig expressions and differentiate inverse trig functions. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: ["C6", "C6.5", "computation", "C6.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C6.6-A: Maple inverse-function and inverse-trig syntax. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C6.6 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.6-A as a application study unit: Maple inverse-function and inverse-trig syntax. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      tags: ["C6", "C6.6", "application", "C6.6-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C6.6-A: Maple inverse-function and inverse-trig syntax. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C6.6 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.6-A as a application study unit: Maple inverse-function and inverse-trig syntax. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      tags: ["C6", "C6.6", "application", "C6.6-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000259",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C6.6-A: Maple inverse-function and inverse-trig syntax. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002583-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002583-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002583-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002583-3"]
      },
      hints: [
        "Use the application role and the section C6.6 Maple notes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.6-A as a application study unit: Maple inverse-function and inverse-trig syntax. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      tags: ["C6", "C6.6", "application", "C6.6-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C6.P-Q: injectivity, inverse functions, inverse derivatives, inverse trig, Maple. Show one-to-one behaviour before differentiating an inverse.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C6.P Problems for Chapter 6.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.P-Q as a computation study unit: injectivity, inverse functions, inverse derivatives, inverse trig, Maple. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      tags: ["C6", "C6.P", "computation", "C6.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C6.P-Q: injectivity, inverse functions, inverse derivatives, inverse trig, Maple. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C6.P Problems for Chapter 6.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C6.P-Q as a computation study unit: injectivity, inverse functions, inverse derivatives, inverse trig, Maple. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      tags: ["C6", "C6.P", "computation", "C6.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000260",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C6.P-Q: injectivity, inverse functions, inverse derivatives, inverse trig, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002593-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Restrict to one-to-one intervals and relate inverse values through the original function."
        },
        {
          id: "00000007-0000-4000-8000-000000002593-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002593-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002593-3"]
      },
      hints: [
        "Use the computation role and the section C6.P Problems for Chapter 6.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C6.P-Q as a computation study unit: injectivity, inverse functions, inverse derivatives, inverse trig, Maple. Start from $(f^{-1})'(y)=\\frac{1}{f'(x)}$, apply the chapter method (Restrict to one-to-one intervals and relate inverse values through the original function.), and avoid the common trap: Forgetting the domain restriction for inverse trig functions.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      tags: ["C6", "C6.P", "computation", "C6.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000013",
      title: "C6 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465",
        "00000007-0000-4000-8000-000000002471"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ],
      tags: ["C6", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "inverse-function",
      title: "C6: Inverse Function Visualiser",
      promptMarkdown:
        "Use the inverse function visualiser to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "function-inequality-refresher",
      title: "C6: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "line-plane-explorer",
      title: "C6: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "maple-sandbox",
      title: "C6: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002461",
      title: "C6.1-T answer help",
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
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002462",
      title: "C6.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002463",
      title: "C6.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002464",
      title: "C6.1-T answer help",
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
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002465",
      title: "C6.1-T answer help",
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
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002471",
      title: "C6.2-D answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002472",
      title: "C6.2-D answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002473",
      title: "C6.2-D answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002474",
      title: "C6.2-D answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002475",
      title: "C6.2-D answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002481",
      title: "C6.2-H answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002482",
      title: "C6.2-H answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002483",
      title: "C6.2-H answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002484",
      title: "C6.2-H answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002485",
      title: "C6.2-H answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002491",
      title: "C6.2-C answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002492",
      title: "C6.2-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002493",
      title: "C6.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002494",
      title: "C6.2-C answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002495",
      title: "C6.2-C answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002501",
      title: "C6.3-D answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002502",
      title: "C6.3-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002503",
      title: "C6.3-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002504",
      title: "C6.3-D answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002505",
      title: "C6.3-D answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002511",
      title: "C6.3-H answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002512",
      title: "C6.3-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002513",
      title: "C6.3-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002514",
      title: "C6.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002515",
      title: "C6.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002521",
      title: "C6.3-C answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002522",
      title: "C6.3-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002523",
      title: "C6.3-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002524",
      title: "C6.3-C answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002525",
      title: "C6.3-C answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002531",
      title: "C6.4-H answer help",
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
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002532",
      title: "C6.4-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002533",
      title: "C6.4-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002541",
      title: "C6.4-C answer help",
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
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002542",
      title: "C6.4-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002543",
      title: "C6.4-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002544",
      title: "C6.4-C answer help",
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
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002545",
      title: "C6.4-C answer help",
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
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002551",
      title: "C6.5-D answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002552",
      title: "C6.5-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002553",
      title: "C6.5-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002554",
      title: "C6.5-D answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002555",
      title: "C6.5-D answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002561",
      title: "C6.5-H answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002562",
      title: "C6.5-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002563",
      title: "C6.5-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002564",
      title: "C6.5-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002565",
      title: "C6.5-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002571",
      title: "C6.5-C answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002572",
      title: "C6.5-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002573",
      title: "C6.5-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002574",
      title: "C6.5-C answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002575",
      title: "C6.5-C answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002581",
      title: "C6.6-A answer help",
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
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002582",
      title: "C6.6-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002583",
      title: "C6.6-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002591",
      title: "C6.P-Q answer help",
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
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002592",
      title: "C6.P-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002593",
      title: "C6.P-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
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
    id: "00000008-0000-4000-8000-000000000013",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c6-boss",
    title: "C6 Boss Fight: Inverse Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000013",
    questionIds: [
      "00000007-0000-4000-8000-000000002461",
      "00000007-0000-4000-8000-000000002462",
      "00000007-0000-4000-8000-000000002463",
      "00000007-0000-4000-8000-000000002464",
      "00000007-0000-4000-8000-000000002465",
      "00000007-0000-4000-8000-000000002471",
      "00000007-0000-4000-8000-000000002472",
      "00000007-0000-4000-8000-000000002473",
      "00000007-0000-4000-8000-000000002474",
      "00000007-0000-4000-8000-000000002475"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000014"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C6",
        note: "C6"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C6.1-T#247",
      code: "C6.1-T",
      chapterCode: "C6",
      sectionCode: "C6.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465"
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
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002464",
        "00000007-0000-4000-8000-000000002465"
      ]
    },
    {
      leafKey: "C6.2-D#248",
      code: "C6.2-D",
      chapterCode: "C6",
      sectionCode: "C6.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ]
    },
    {
      leafKey: "C6.2-H#249",
      code: "C6.2-H",
      chapterCode: "C6",
      sectionCode: "C6.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ]
    },
    {
      leafKey: "C6.2-C#250",
      code: "C6.2-C",
      chapterCode: "C6",
      sectionCode: "C6.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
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
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ]
    },
    {
      leafKey: "C6.3-D#251",
      code: "C6.3-D",
      chapterCode: "C6",
      sectionCode: "C6.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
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
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ]
    },
    {
      leafKey: "C6.3-H#252",
      code: "C6.3-H",
      chapterCode: "C6",
      sectionCode: "C6.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513",
        "00000007-0000-4000-8000-000000002514",
        "00000007-0000-4000-8000-000000002515"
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
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513"
      ]
    },
    {
      leafKey: "C6.3-C#253",
      code: "C6.3-C",
      chapterCode: "C6",
      sectionCode: "C6.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523",
        "00000007-0000-4000-8000-000000002524",
        "00000007-0000-4000-8000-000000002525"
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
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523",
        "00000007-0000-4000-8000-000000002524",
        "00000007-0000-4000-8000-000000002525"
      ]
    },
    {
      leafKey: "C6.4-H#254",
      code: "C6.4-H",
      chapterCode: "C6",
      sectionCode: "C6.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002531",
        "00000007-0000-4000-8000-000000002532",
        "00000007-0000-4000-8000-000000002533"
      ]
    },
    {
      leafKey: "C6.4-C#255",
      code: "C6.4-C",
      chapterCode: "C6",
      sectionCode: "C6.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002544",
        "00000007-0000-4000-8000-000000002545"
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
        "00000007-0000-4000-8000-000000002541",
        "00000007-0000-4000-8000-000000002542",
        "00000007-0000-4000-8000-000000002543",
        "00000007-0000-4000-8000-000000002544",
        "00000007-0000-4000-8000-000000002545"
      ]
    },
    {
      leafKey: "C6.5-D#256",
      code: "C6.5-D",
      chapterCode: "C6",
      sectionCode: "C6.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002554",
        "00000007-0000-4000-8000-000000002555"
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
        "00000007-0000-4000-8000-000000002551",
        "00000007-0000-4000-8000-000000002552",
        "00000007-0000-4000-8000-000000002553",
        "00000007-0000-4000-8000-000000002554",
        "00000007-0000-4000-8000-000000002555"
      ]
    },
    {
      leafKey: "C6.5-H#257",
      code: "C6.5-H",
      chapterCode: "C6",
      sectionCode: "C6.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563",
        "00000007-0000-4000-8000-000000002564",
        "00000007-0000-4000-8000-000000002565"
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
        "00000007-0000-4000-8000-000000002561",
        "00000007-0000-4000-8000-000000002562",
        "00000007-0000-4000-8000-000000002563"
      ]
    },
    {
      leafKey: "C6.5-C#258",
      code: "C6.5-C",
      chapterCode: "C6",
      sectionCode: "C6.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002574",
        "00000007-0000-4000-8000-000000002575"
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
        "00000007-0000-4000-8000-000000002571",
        "00000007-0000-4000-8000-000000002572",
        "00000007-0000-4000-8000-000000002573",
        "00000007-0000-4000-8000-000000002574",
        "00000007-0000-4000-8000-000000002575"
      ]
    },
    {
      leafKey: "C6.6-A#259",
      code: "C6.6-A",
      chapterCode: "C6",
      sectionCode: "C6.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002581",
        "00000007-0000-4000-8000-000000002582",
        "00000007-0000-4000-8000-000000002583"
      ]
    },
    {
      leafKey: "C6.P-Q#260",
      code: "C6.P-Q",
      chapterCode: "C6",
      sectionCode: "C6.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002591",
        "00000007-0000-4000-8000-000000002592",
        "00000007-0000-4000-8000-000000002593"
      ]
    }
  ]
};
