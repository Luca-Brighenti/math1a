import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000017",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C10",
    strand: "calculus",
    title: "Hyperbolic Functions",
    order: 17,
    topicIds: ["00000002-0000-4000-8000-000000000017"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C10",
        note: "C10"
      }
    ],
    summary: "Full-course study track for Hyperbolic Functions."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000017",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C10",
    strand: "calculus",
    course: "shared",
    title: "Hyperbolic Functions",
    summary:
      "hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. basic cosh/sinh properties and graph behaviour. evaluate and graph sinh/cosh.",
    order: 17,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000016"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000326",
      "00000003-0000-4000-8000-000000000327",
      "00000003-0000-4000-8000-000000000328",
      "00000003-0000-4000-8000-000000000329",
      "00000003-0000-4000-8000-000000000330",
      "00000003-0000-4000-8000-000000000331",
      "00000003-0000-4000-8000-000000000332",
      "00000003-0000-4000-8000-000000000333",
      "00000003-0000-4000-8000-000000000334",
      "00000003-0000-4000-8000-000000000335",
      "00000003-0000-4000-8000-000000000336",
      "00000003-0000-4000-8000-000000000337",
      "00000003-0000-4000-8000-000000000338",
      "00000003-0000-4000-8000-000000000339",
      "00000003-0000-4000-8000-000000000340",
      "00000003-0000-4000-8000-000000000341",
      "00000003-0000-4000-8000-000000000342",
      "00000003-0000-4000-8000-000000000343"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C10",
        note: "C10"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: true
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.1-D",
      title:
        "Definitions: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials",
      order: 326,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.1 Hyperbolic sine and cosine and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.1-H",
      title:
        "Theorem/proposition family: basic cosh/sinh properties and graph behaviour",
      order: 327,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003264",
        "00000007-0000-4000-8000-000000003265"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. basic cosh/sinh properties and graph behaviour. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.1 Hyperbolic sine and cosine and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.1-C",
      title: "Worked examples: evaluate and graph sinh/cosh",
      order: 328,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003274",
        "00000007-0000-4000-8000-000000003275"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate and graph sinh/cosh. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.1 Hyperbolic sine and cosine and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.2-D",
      title: "Definitions: tanh, coth, sech, csch",
      order: 329,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003284",
        "00000007-0000-4000-8000-000000003285"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. tanh, coth, sech, csch. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.2 Other hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.2-C",
      title: "Worked examples: manipulate and evaluate hyperbolic functions",
      order: 330,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003294",
        "00000007-0000-4000-8000-000000003295"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. manipulate and evaluate hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.2 Other hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.3-H",
      title:
        "Theorem/formula family: hyperbolic identities and analogies/differences from trig identities",
      order: 331,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303",
        "00000007-0000-4000-8000-000000003304",
        "00000007-0000-4000-8000-000000003305"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. hyperbolic identities and analogies/differences from trig identities. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.3 Hyperbolic identities and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.3-C",
      title: "Worked examples: prove and use hyperbolic identities",
      order: 332,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313",
        "00000007-0000-4000-8000-000000003314",
        "00000007-0000-4000-8000-000000003315"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove and use hyperbolic identities. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.3 Hyperbolic identities and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.4-H",
      title:
        "Theorem/formula family: hyperbolic derivatives and integrals table for hyperbolic functions",
      order: 333,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323",
        "00000007-0000-4000-8000-000000003324",
        "00000007-0000-4000-8000-000000003325"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. hyperbolic derivatives and integrals table for hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.4 Hyperbolic derivatives and integrals and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.4-C",
      title: "Worked examples: differentiate and integrate hyperbolic expressions",
      order: 334,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332",
        "00000007-0000-4000-8000-000000003333",
        "00000007-0000-4000-8000-000000003334",
        "00000007-0000-4000-8000-000000003335"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. differentiate and integrate hyperbolic expressions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.4 Hyperbolic derivatives and integrals and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.5-D",
      title: "Definitions: inverse hyperbolic functions and logarithmic forms",
      order: 335,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343",
        "00000007-0000-4000-8000-000000003344",
        "00000007-0000-4000-8000-000000003345"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. inverse hyperbolic functions and logarithmic forms. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.5 Inverse hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.5-H",
      title:
        "Theorem/proposition family: logarithmic identities for inverse hyperbolic functions and derivatives of invers...",
      order: 336,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353",
        "00000007-0000-4000-8000-000000003354",
        "00000007-0000-4000-8000-000000003355"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.5 Inverse hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.5-C",
      title:
        "Worked examples: evaluate, rewrite, and differentiate inverse hyperbolic functions",
      order: 337,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate, rewrite, and differentiate inverse hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.5 Inverse hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.6-C",
      title:
        "Worked examples: recognize integrals that produce inverse hyperbolic functions",
      order: 338,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. recognize integrals that produce inverse hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.6 Integration leading to inverse hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.7-T",
      title:
        "Topic: consolidated identity, derivative, integral, and inverse formula reference",
      order: 339,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. consolidated identity, derivative, integral, and inverse formula reference. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.7 Hyperbolic formula summary and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.8-A",
      title: "Application: catenary as a hyperbolic-cosine model",
      order: 340,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. catenary as a hyperbolic-cosine model. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.8 Catenary appendix and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.8-H",
      title:
        "Theorem/lemma family: catenary equation theorem and supporting arc-length/differential-equation lemmas",
      order: 341,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. catenary equation theorem and supporting arc-length/differential-equation lemmas. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.8 Catenary appendix and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.9-A",
      title:
        "Application: Maple syntax for hyperbolic functions and inverse hyperbolic functions",
      order: 342,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple syntax for hyperbolic functions and inverse hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.9 Maple notes and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      code: "C10.P-Q",
      title:
        "Practice categories: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic fu...",
      order: 343,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for C10. Hyperbolic Functions."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      inventoryCode: "C10.1-D",
      kind: "definition",
      title: "C10.1-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.1 Hyperbolic sine and cosine and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      inventoryCode: "C10.1-H",
      kind: "theorem",
      title: "C10.1-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. basic cosh/sinh properties and graph behaviour. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.1 Hyperbolic sine and cosine and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "hyperbolic",
      questionIds: [
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003264",
        "00000007-0000-4000-8000-000000003265"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      inventoryCode: "C10.1-C",
      kind: "computation",
      title: "C10.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate and graph sinh/cosh. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.1 Hyperbolic sine and cosine and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "hyperbolic",
      questionIds: [
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003274",
        "00000007-0000-4000-8000-000000003275"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      inventoryCode: "C10.2-D",
      kind: "definition",
      title: "C10.2-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. tanh, coth, sech, csch. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.2 Other hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003284",
        "00000007-0000-4000-8000-000000003285"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      inventoryCode: "C10.2-C",
      kind: "computation",
      title: "C10.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. manipulate and evaluate hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.2 Other hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003294",
        "00000007-0000-4000-8000-000000003295"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      inventoryCode: "C10.3-H",
      kind: "theorem",
      title: "C10.3-H Theorem/formula family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. hyperbolic identities and analogies/differences from trig identities. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.3 Hyperbolic identities and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303",
        "00000007-0000-4000-8000-000000003304",
        "00000007-0000-4000-8000-000000003305"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      inventoryCode: "C10.3-C",
      kind: "computation",
      title: "C10.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove and use hyperbolic identities. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.3 Hyperbolic identities and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "hyperbolic",
      questionIds: [
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313",
        "00000007-0000-4000-8000-000000003314",
        "00000007-0000-4000-8000-000000003315"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      inventoryCode: "C10.4-H",
      kind: "theorem",
      title: "C10.4-H Theorem/formula family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. hyperbolic derivatives and integrals table for hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.4 Hyperbolic derivatives and integrals and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323",
        "00000007-0000-4000-8000-000000003324",
        "00000007-0000-4000-8000-000000003325"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      inventoryCode: "C10.4-C",
      kind: "computation",
      title: "C10.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. differentiate and integrate hyperbolic expressions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.4 Hyperbolic derivatives and integrals and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332",
        "00000007-0000-4000-8000-000000003333",
        "00000007-0000-4000-8000-000000003334",
        "00000007-0000-4000-8000-000000003335"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      inventoryCode: "C10.5-D",
      kind: "definition",
      title: "C10.5-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. inverse hyperbolic functions and logarithmic forms. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.5 Inverse hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343",
        "00000007-0000-4000-8000-000000003344",
        "00000007-0000-4000-8000-000000003345"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      inventoryCode: "C10.5-H",
      kind: "theorem",
      title: "C10.5-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.5 Inverse hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353",
        "00000007-0000-4000-8000-000000003354",
        "00000007-0000-4000-8000-000000003355"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      inventoryCode: "C10.5-C",
      kind: "computation",
      title: "C10.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate, rewrite, and differentiate inverse hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.5 Inverse hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      inventoryCode: "C10.6-C",
      kind: "computation",
      title: "C10.6-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. recognize integrals that produce inverse hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.6 Integration leading to inverse hyperbolic functions and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      inventoryCode: "C10.7-T",
      kind: "definition",
      title: "C10.7-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. consolidated identity, derivative, integral, and inverse formula reference. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.7 Hyperbolic formula summary and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      inventoryCode: "C10.8-A",
      kind: "application",
      title: "C10.8-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. catenary as a hyperbolic-cosine model. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.8 Catenary appendix and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "hyperbolic",
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      inventoryCode: "C10.8-H",
      kind: "theorem",
      title: "C10.8-H Theorem/lemma family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. catenary equation theorem and supporting arc-length/differential-equation lemmas. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.8 Catenary appendix and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "hyperbolic",
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      inventoryCode: "C10.9-A",
      kind: "application",
      title: "C10.9-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple syntax for hyperbolic functions and inverse hyperbolic functions. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.9 Maple notes and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      inventoryCode: "C10.P-Q",
      kind: "computation",
      title: "C10.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple. Core method: Use exponential definitions to derive identities, derivatives, integrals, and inverses. Formal anchor: $\\cosh^2x-\\sinh^2x=1$. Common trap: Copying circular trig signs into hyperbolic identities. Exam move: Rewrite in exponentials when an identity or inverse form is unclear. This lesson is tied to C10.P Problems for Chapter 10 and is included as an exam-ready study unit for C10. Hyperbolic Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      inventoryCode: "C10.1-D",
      title: "Worked example for C10.1-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials.",
      stepsMarkdown: [
        "Identify the item as a definition task from C10.1 Hyperbolic sine and cosine.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      inventoryCode: "C10.1-H",
      title: "Worked example for C10.1-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: basic cosh/sinh properties and graph behaviour.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C10.1 Hyperbolic sine and cosine.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      inventoryCode: "C10.1-C",
      title: "Worked example for C10.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: evaluate and graph sinh/cosh.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.1 Hyperbolic sine and cosine.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      inventoryCode: "C10.2-D",
      title: "Worked example for C10.2-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: tanh, coth, sech, csch.",
      stepsMarkdown: [
        "Identify the item as a definition task from C10.2 Other hyperbolic functions.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      inventoryCode: "C10.2-C",
      title: "Worked example for C10.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: manipulate and evaluate hyperbolic functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.2 Other hyperbolic functions.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      inventoryCode: "C10.3-H",
      title: "Worked example for C10.3-H",
      promptMarkdown:
        "Use the notes' theorem/formula family material to handle: hyperbolic identities and analogies/differences from trig identities.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C10.3 Hyperbolic identities.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      inventoryCode: "C10.3-C",
      title: "Worked example for C10.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: prove and use hyperbolic identities.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.3 Hyperbolic identities.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      inventoryCode: "C10.4-H",
      title: "Worked example for C10.4-H",
      promptMarkdown:
        "Use the notes' theorem/formula family material to handle: hyperbolic derivatives and integrals table for hyperbolic functions.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C10.4 Hyperbolic derivatives and integrals.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      inventoryCode: "C10.4-C",
      title: "Worked example for C10.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: differentiate and integrate hyperbolic expressions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.4 Hyperbolic derivatives and integrals.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      inventoryCode: "C10.5-D",
      title: "Worked example for C10.5-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: inverse hyperbolic functions and logarithmic forms.",
      stepsMarkdown: [
        "Identify the item as a definition task from C10.5 Inverse hyperbolic functions.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      inventoryCode: "C10.5-H",
      title: "Worked example for C10.5-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C10.5 Inverse hyperbolic functions.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      inventoryCode: "C10.5-C",
      title: "Worked example for C10.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: evaluate, rewrite, and differentiate inverse hyperbolic functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.5 Inverse hyperbolic functions.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      inventoryCode: "C10.6-C",
      title: "Worked example for C10.6-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: recognize integrals that produce inverse hyperbolic functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.6 Integration leading to inverse hyperbolic functions.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      inventoryCode: "C10.7-T",
      title: "Worked example for C10.7-T",
      promptMarkdown:
        "Use the notes' topic material to handle: consolidated identity, derivative, integral, and inverse formula reference.",
      stepsMarkdown: [
        "Identify the item as a definition task from C10.7 Hyperbolic formula summary.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      inventoryCode: "C10.8-A",
      title: "Worked example for C10.8-A",
      promptMarkdown:
        "Use the notes' application material to handle: catenary as a hyperbolic-cosine model.",
      stepsMarkdown: [
        "Identify the item as a application task from C10.8 Catenary appendix.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      inventoryCode: "C10.8-H",
      title: "Worked example for C10.8-H",
      promptMarkdown:
        "Use the notes' theorem/lemma family material to handle: catenary equation theorem and supporting arc-length/differential-equation lemmas.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C10.8 Catenary appendix.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      inventoryCode: "C10.9-A",
      title: "Worked example for C10.9-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple syntax for hyperbolic functions and inverse hyperbolic functions.",
      stepsMarkdown: [
        "Identify the item as a application task from C10.9 Maple notes.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      inventoryCode: "C10.P-Q",
      title: "Worked example for C10.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from C10.P Problems for Chapter 10.",
        "Write the formal anchor first: $\\cosh^2x-\\sinh^2x=1$.",
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Rewrite in exponentials when an identity or inverse form is unclear."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000326",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      inventoryCode: "C10.1-D",
      title: "Practice set: C10.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000327",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      inventoryCode: "C10.1-H",
      title: "Practice set: C10.1-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003264",
        "00000007-0000-4000-8000-000000003265"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000328",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      inventoryCode: "C10.1-C",
      title: "Practice set: C10.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003274",
        "00000007-0000-4000-8000-000000003275"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000329",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      inventoryCode: "C10.2-D",
      title: "Practice set: C10.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003284",
        "00000007-0000-4000-8000-000000003285"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000330",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      inventoryCode: "C10.2-C",
      title: "Practice set: C10.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003294",
        "00000007-0000-4000-8000-000000003295"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      inventoryCode: "C10.3-H",
      title: "Practice set: C10.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303",
        "00000007-0000-4000-8000-000000003304",
        "00000007-0000-4000-8000-000000003305"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      inventoryCode: "C10.3-C",
      title: "Practice set: C10.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313",
        "00000007-0000-4000-8000-000000003314",
        "00000007-0000-4000-8000-000000003315"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      inventoryCode: "C10.4-H",
      title: "Practice set: C10.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323",
        "00000007-0000-4000-8000-000000003324",
        "00000007-0000-4000-8000-000000003325"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      inventoryCode: "C10.4-C",
      title: "Practice set: C10.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332",
        "00000007-0000-4000-8000-000000003333",
        "00000007-0000-4000-8000-000000003334",
        "00000007-0000-4000-8000-000000003335"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      inventoryCode: "C10.5-D",
      title: "Practice set: C10.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343",
        "00000007-0000-4000-8000-000000003344",
        "00000007-0000-4000-8000-000000003345"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000336",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      inventoryCode: "C10.5-H",
      title: "Practice set: C10.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353",
        "00000007-0000-4000-8000-000000003354",
        "00000007-0000-4000-8000-000000003355"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      inventoryCode: "C10.5-C",
      title: "Practice set: C10.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      inventoryCode: "C10.6-C",
      title: "Practice set: C10.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      inventoryCode: "C10.7-T",
      title: "Practice set: C10.7-T",
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      inventoryCode: "C10.8-A",
      title: "Practice set: C10.8-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      inventoryCode: "C10.8-H",
      title: "Practice set: C10.8-H",
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      inventoryCode: "C10.9-A",
      title: "Practice set: C10.9-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000017",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      inventoryCode: "C10.P-Q",
      title: "Practice set: C10.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000003251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.1-D: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-D as a definition study unit: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      tags: ["C10", "C10.1", "definition", "C10.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.1-D: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-D as a definition study unit: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      tags: ["C10", "C10.1", "definition", "C10.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.1-D: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003253-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003253-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003253-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003253-3"]
      },
      hints: [
        "Use the definition role and the section C10.1 Hyperbolic sine and cosine.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.1-D as a definition study unit: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      tags: ["C10", "C10.1", "definition", "C10.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.1-D: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-D as a definition study unit: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      tags: ["C10", "C10.1", "definition", "C10.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000326",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.1-D: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-D as a definition study unit: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ],
      tags: ["C10", "C10.1", "definition", "C10.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.1-H: basic cosh/sinh properties and graph behaviour. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-H as a theorem study unit: basic cosh/sinh properties and graph behaviour. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      tags: ["C10", "C10.1", "theorem", "C10.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.1-H: basic cosh/sinh properties and graph behaviour. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-H as a theorem study unit: basic cosh/sinh properties and graph behaviour. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      tags: ["C10", "C10.1", "theorem", "C10.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.1-H: basic cosh/sinh properties and graph behaviour. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003263-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003263-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003263-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003263-3"]
      },
      hints: [
        "Use the theorem role and the section C10.1 Hyperbolic sine and cosine.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.1-H as a theorem study unit: basic cosh/sinh properties and graph behaviour. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      tags: ["C10", "C10.1", "theorem", "C10.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.1-H: basic cosh/sinh properties and graph behaviour. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-H as a theorem study unit: basic cosh/sinh properties and graph behaviour. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      tags: ["C10", "C10.1", "theorem", "C10.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000327",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.1-H: basic cosh/sinh properties and graph behaviour. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-H as a theorem study unit: basic cosh/sinh properties and graph behaviour. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ],
      tags: ["C10", "C10.1", "theorem", "C10.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.1-C: evaluate and graph sinh/cosh. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-C as a computation study unit: evaluate and graph sinh/cosh. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      tags: ["C10", "C10.1", "computation", "C10.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.1-C: evaluate and graph sinh/cosh. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-C as a computation study unit: evaluate and graph sinh/cosh. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      tags: ["C10", "C10.1", "computation", "C10.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.1-C: evaluate and graph sinh/cosh. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003273-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003273-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003273-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003273-3"]
      },
      hints: [
        "Use the computation role and the section C10.1 Hyperbolic sine and cosine.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.1-C as a computation study unit: evaluate and graph sinh/cosh. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      tags: ["C10", "C10.1", "computation", "C10.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.1-C: evaluate and graph sinh/cosh. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-C as a computation study unit: evaluate and graph sinh/cosh. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      tags: ["C10", "C10.1", "computation", "C10.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000328",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.1-C: evaluate and graph sinh/cosh. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.1 Hyperbolic sine and cosine.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.1-C as a computation study unit: evaluate and graph sinh/cosh. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ],
      tags: ["C10", "C10.1", "computation", "C10.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.2-D: tanh, coth, sech, csch. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.2 Other hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.2-D as a definition study unit: tanh, coth, sech, csch. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      tags: ["C10", "C10.2", "definition", "C10.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.2-D: tanh, coth, sech, csch. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C10.2 Other hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.2-D as a definition study unit: tanh, coth, sech, csch. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      tags: ["C10", "C10.2", "definition", "C10.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.2-D: tanh, coth, sech, csch. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003283-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003283-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003283-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003283-3"]
      },
      hints: [
        "Use the definition role and the section C10.2 Other hyperbolic functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.2-D as a definition study unit: tanh, coth, sech, csch. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      tags: ["C10", "C10.2", "definition", "C10.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.2-D: tanh, coth, sech, csch. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.2 Other hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.2-D as a definition study unit: tanh, coth, sech, csch. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      tags: ["C10", "C10.2", "definition", "C10.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000329",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.2-D: tanh, coth, sech, csch. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.2 Other hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.2-D as a definition study unit: tanh, coth, sech, csch. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ],
      tags: ["C10", "C10.2", "definition", "C10.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.2-C: manipulate and evaluate hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.2 Other hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.2-C as a computation study unit: manipulate and evaluate hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      tags: ["C10", "C10.2", "computation", "C10.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.2-C: manipulate and evaluate hyperbolic functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.2 Other hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.2-C as a computation study unit: manipulate and evaluate hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      tags: ["C10", "C10.2", "computation", "C10.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.2-C: manipulate and evaluate hyperbolic functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003293-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003293-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003293-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003293-3"]
      },
      hints: [
        "Use the computation role and the section C10.2 Other hyperbolic functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.2-C as a computation study unit: manipulate and evaluate hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      tags: ["C10", "C10.2", "computation", "C10.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.2-C: manipulate and evaluate hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.2 Other hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.2-C as a computation study unit: manipulate and evaluate hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      tags: ["C10", "C10.2", "computation", "C10.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000330",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.2-C: manipulate and evaluate hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.2 Other hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.2-C as a computation study unit: manipulate and evaluate hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ],
      tags: ["C10", "C10.2", "computation", "C10.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.3-H: hyperbolic identities and analogies/differences from trig identities. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C10.3 Hyperbolic identities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.3-H as a theorem study unit: hyperbolic identities and analogies/differences from trig identities. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      tags: ["C10", "C10.3", "theorem", "C10.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.3-H: hyperbolic identities and analogies/differences from trig identities. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C10.3 Hyperbolic identities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.3-H as a theorem study unit: hyperbolic identities and analogies/differences from trig identities. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      tags: ["C10", "C10.3", "theorem", "C10.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.3-H: hyperbolic identities and analogies/differences from trig identities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003303-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003303-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003303-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003303-3"]
      },
      hints: [
        "Use the theorem role and the section C10.3 Hyperbolic identities.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.3-H as a theorem study unit: hyperbolic identities and analogies/differences from trig identities. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      tags: ["C10", "C10.3", "theorem", "C10.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C10.3-H: hyperbolic identities and analogies/differences from trig identities. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000017032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C10.3 Hyperbolic identities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.3-H as a theorem study unit: hyperbolic identities and analogies/differences from trig identities. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      tags: ["C10", "C10.3", "theorem", "C10.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000331",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C10.3-H: hyperbolic identities and analogies/differences from trig identities. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000017042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C10.3 Hyperbolic identities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.3-H as a theorem study unit: hyperbolic identities and analogies/differences from trig identities. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ],
      tags: ["C10", "C10.3", "theorem", "C10.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.3-C: prove and use hyperbolic identities. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.3 Hyperbolic identities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.3-C as a computation study unit: prove and use hyperbolic identities. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      tags: ["C10", "C10.3", "computation", "C10.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.3-C: prove and use hyperbolic identities. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.3 Hyperbolic identities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.3-C as a computation study unit: prove and use hyperbolic identities. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      tags: ["C10", "C10.3", "computation", "C10.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.3-C: prove and use hyperbolic identities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003313-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003313-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003313-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003313-3"]
      },
      hints: [
        "Use the computation role and the section C10.3 Hyperbolic identities.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.3-C as a computation study unit: prove and use hyperbolic identities. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      tags: ["C10", "C10.3", "computation", "C10.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C10.3-C: prove and use hyperbolic identities. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000017032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C10.3 Hyperbolic identities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.3-C as a computation study unit: prove and use hyperbolic identities. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      tags: ["C10", "C10.3", "computation", "C10.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000332",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C10.3-C: prove and use hyperbolic identities. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000017042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C10.3 Hyperbolic identities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.3-C as a computation study unit: prove and use hyperbolic identities. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ],
      tags: ["C10", "C10.3", "computation", "C10.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.4-H: hyperbolic derivatives and integrals table for hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C10.4 Hyperbolic derivatives and integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.4-H as a theorem study unit: hyperbolic derivatives and integrals table for hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      tags: ["C10", "C10.4", "theorem", "C10.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.4-H: hyperbolic derivatives and integrals table for hyperbolic functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C10.4 Hyperbolic derivatives and integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.4-H as a theorem study unit: hyperbolic derivatives and integrals table for hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      tags: ["C10", "C10.4", "theorem", "C10.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.4-H: hyperbolic derivatives and integrals table for hyperbolic functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003323-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003323-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003323-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003323-3"]
      },
      hints: [
        "Use the theorem role and the section C10.4 Hyperbolic derivatives and integrals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.4-H as a theorem study unit: hyperbolic derivatives and integrals table for hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      tags: ["C10", "C10.4", "theorem", "C10.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C10.4-H: hyperbolic derivatives and integrals table for hyperbolic functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000017032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C10.4 Hyperbolic derivatives and integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.4-H as a theorem study unit: hyperbolic derivatives and integrals table for hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      tags: ["C10", "C10.4", "theorem", "C10.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000333",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C10.4-H: hyperbolic derivatives and integrals table for hyperbolic functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000017042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C10.4 Hyperbolic derivatives and integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.4-H as a theorem study unit: hyperbolic derivatives and integrals table for hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ],
      tags: ["C10", "C10.4", "theorem", "C10.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.4-C: differentiate and integrate hyperbolic expressions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.4 Hyperbolic derivatives and integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.4-C as a computation study unit: differentiate and integrate hyperbolic expressions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      tags: ["C10", "C10.4", "computation", "C10.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.4-C: differentiate and integrate hyperbolic expressions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.4 Hyperbolic derivatives and integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.4-C as a computation study unit: differentiate and integrate hyperbolic expressions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      tags: ["C10", "C10.4", "computation", "C10.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.4-C: differentiate and integrate hyperbolic expressions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003333-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003333-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003333-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003333-3"]
      },
      hints: [
        "Use the computation role and the section C10.4 Hyperbolic derivatives and integrals.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.4-C as a computation study unit: differentiate and integrate hyperbolic expressions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      tags: ["C10", "C10.4", "computation", "C10.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.4-C: differentiate and integrate hyperbolic expressions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.4 Hyperbolic derivatives and integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.4-C as a computation study unit: differentiate and integrate hyperbolic expressions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      tags: ["C10", "C10.4", "computation", "C10.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000334",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.4-C: differentiate and integrate hyperbolic expressions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.4 Hyperbolic derivatives and integrals.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.4-C as a computation study unit: differentiate and integrate hyperbolic expressions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ],
      tags: ["C10", "C10.4", "computation", "C10.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.5-D: inverse hyperbolic functions and logarithmic forms. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-D as a definition study unit: inverse hyperbolic functions and logarithmic forms. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      tags: ["C10", "C10.5", "definition", "C10.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.5-D: inverse hyperbolic functions and logarithmic forms. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-D as a definition study unit: inverse hyperbolic functions and logarithmic forms. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      tags: ["C10", "C10.5", "definition", "C10.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.5-D: inverse hyperbolic functions and logarithmic forms. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003343-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003343-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003343-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003343-3"]
      },
      hints: [
        "Use the definition role and the section C10.5 Inverse hyperbolic functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.5-D as a definition study unit: inverse hyperbolic functions and logarithmic forms. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      tags: ["C10", "C10.5", "definition", "C10.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.5-D: inverse hyperbolic functions and logarithmic forms. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-D as a definition study unit: inverse hyperbolic functions and logarithmic forms. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      tags: ["C10", "C10.5", "definition", "C10.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000335",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.5-D: inverse hyperbolic functions and logarithmic forms. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-D as a definition study unit: inverse hyperbolic functions and logarithmic forms. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ],
      tags: ["C10", "C10.5", "definition", "C10.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.5-H: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-H as a theorem study unit: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      tags: ["C10", "C10.5", "theorem", "C10.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.5-H: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-H as a theorem study unit: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      tags: ["C10", "C10.5", "theorem", "C10.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.5-H: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003353-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003353-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003353-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003353-3"]
      },
      hints: [
        "Use the theorem role and the section C10.5 Inverse hyperbolic functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.5-H as a theorem study unit: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      tags: ["C10", "C10.5", "theorem", "C10.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C10.5-H: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000017032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-H as a theorem study unit: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      tags: ["C10", "C10.5", "theorem", "C10.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000336",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C10.5-H: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000017041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000017042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-H as a theorem study unit: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ],
      tags: ["C10", "C10.5", "theorem", "C10.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.5-C: evaluate, rewrite, and differentiate inverse hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-C as a computation study unit: evaluate, rewrite, and differentiate inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      tags: ["C10", "C10.5", "computation", "C10.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.5-C: evaluate, rewrite, and differentiate inverse hyperbolic functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-C as a computation study unit: evaluate, rewrite, and differentiate inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      tags: ["C10", "C10.5", "computation", "C10.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.5-C: evaluate, rewrite, and differentiate inverse hyperbolic functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003363-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003363-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003363-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003363-3"]
      },
      hints: [
        "Use the computation role and the section C10.5 Inverse hyperbolic functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.5-C as a computation study unit: evaluate, rewrite, and differentiate inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      tags: ["C10", "C10.5", "computation", "C10.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.5-C: evaluate, rewrite, and differentiate inverse hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-C as a computation study unit: evaluate, rewrite, and differentiate inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      tags: ["C10", "C10.5", "computation", "C10.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.5-C: evaluate, rewrite, and differentiate inverse hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.5 Inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.5-C as a computation study unit: evaluate, rewrite, and differentiate inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ],
      tags: ["C10", "C10.5", "computation", "C10.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.6-C: recognize integrals that produce inverse hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.6 Integration leading to inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.6-C as a computation study unit: recognize integrals that produce inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      tags: ["C10", "C10.6", "computation", "C10.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.6-C: recognize integrals that produce inverse hyperbolic functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C10.6 Integration leading to inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.6-C as a computation study unit: recognize integrals that produce inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      tags: ["C10", "C10.6", "computation", "C10.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.6-C: recognize integrals that produce inverse hyperbolic functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003373-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003373-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003373-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003373-3"]
      },
      hints: [
        "Use the computation role and the section C10.6 Integration leading to inverse hyperbolic functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.6-C as a computation study unit: recognize integrals that produce inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      tags: ["C10", "C10.6", "computation", "C10.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.6-C: recognize integrals that produce inverse hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.6 Integration leading to inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.6-C as a computation study unit: recognize integrals that produce inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      tags: ["C10", "C10.6", "computation", "C10.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.6-C: recognize integrals that produce inverse hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.6 Integration leading to inverse hyperbolic functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.6-C as a computation study unit: recognize integrals that produce inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ],
      tags: ["C10", "C10.6", "computation", "C10.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.7-T: consolidated identity, derivative, integral, and inverse formula reference. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.7 Hyperbolic formula summary.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.7-T as a definition study unit: consolidated identity, derivative, integral, and inverse formula reference. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      tags: ["C10", "C10.7", "definition", "C10.7-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C10.7-T: consolidated identity, derivative, integral, and inverse formula reference. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "19",
      validation: {
        kind: "numeric",
        expected: 19,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C10.7 Hyperbolic formula summary.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.7-T as a definition study unit: consolidated identity, derivative, integral, and inverse formula reference. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      tags: ["C10", "C10.7", "definition", "C10.7-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C10.7-T: consolidated identity, derivative, integral, and inverse formula reference. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003383-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003383-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003383-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003383-3"]
      },
      hints: [
        "Use the definition role and the section C10.7 Hyperbolic formula summary.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.7-T as a definition study unit: consolidated identity, derivative, integral, and inverse formula reference. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      tags: ["C10", "C10.7", "definition", "C10.7-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.7-T: consolidated identity, derivative, integral, and inverse formula reference. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.7 Hyperbolic formula summary.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.7-T as a definition study unit: consolidated identity, derivative, integral, and inverse formula reference. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      tags: ["C10", "C10.7", "definition", "C10.7-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C10.7-T: consolidated identity, derivative, integral, and inverse formula reference. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C10.7 Hyperbolic formula summary.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.7-T as a definition study unit: consolidated identity, derivative, integral, and inverse formula reference. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ],
      tags: ["C10", "C10.7", "definition", "C10.7-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C10.8-A: catenary as a hyperbolic-cosine model. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C10.8 Catenary appendix.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.8-A as a application study unit: catenary as a hyperbolic-cosine model. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      tags: ["C10", "C10.8", "application", "C10.8-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C10.8-A: catenary as a hyperbolic-cosine model. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C10.8 Catenary appendix.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.8-A as a application study unit: catenary as a hyperbolic-cosine model. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      tags: ["C10", "C10.8", "application", "C10.8-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C10.8-A: catenary as a hyperbolic-cosine model. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003393-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003393-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003393-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003393-3"]
      },
      hints: [
        "Use the application role and the section C10.8 Catenary appendix.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.8-A as a application study unit: catenary as a hyperbolic-cosine model. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ],
      tags: ["C10", "C10.8", "application", "C10.8-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "Typed LaTeX answer. C10.8-H: catenary equation theorem and supporting arc-length/differential-equation lemmas. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C10.8 Catenary appendix.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.8-H as a theorem study unit: catenary equation theorem and supporting arc-length/differential-equation lemmas. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ],
      tags: ["C10", "C10.8", "theorem", "C10.8-H", "exam-style"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000003402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown:
        "Exam-style computation. C10.8-H: catenary equation theorem and supporting arc-length/differential-equation lemmas. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "21",
      validation: {
        kind: "numeric",
        expected: 21,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C10.8 Catenary appendix.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.8-H as a theorem study unit: catenary equation theorem and supporting arc-length/differential-equation lemmas. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "21",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ],
      tags: ["C10", "C10.8", "theorem", "C10.8-H", "exam-style"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000003411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C10.9-A: Maple syntax for hyperbolic functions and inverse hyperbolic functions. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C10.9 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.9-A as a application study unit: Maple syntax for hyperbolic functions and inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ],
      tags: ["C10", "C10.9", "application", "C10.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C10.9-A: Maple syntax for hyperbolic functions and inverse hyperbolic functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "20",
      validation: {
        kind: "numeric",
        expected: 20,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C10.9 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.9-A as a application study unit: Maple syntax for hyperbolic functions and inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ],
      tags: ["C10", "C10.9", "application", "C10.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C10.9-A: Maple syntax for hyperbolic functions and inverse hyperbolic functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003413-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003413-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003413-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003413-3"]
      },
      hints: [
        "Use the application role and the section C10.9 Maple notes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.9-A as a application study unit: Maple syntax for hyperbolic functions and inverse hyperbolic functions. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ],
      tags: ["C10", "C10.9", "application", "C10.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C10.P-Q: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple. Rewrite in exponentials when an identity or inverse form is unclear.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cosh^2x-\\sinh^2x", "1"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C10.P-Q as a computation study unit: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ],
      tags: ["C10", "C10.P", "computation", "C10.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C10.P-Q: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple. Compute the checkpoint value requested by the scaffold.",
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
        "Use C10.P-Q as a computation study unit: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "20",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ],
      tags: ["C10", "C10.P", "computation", "C10.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000003423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000017",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C10.P-Q: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003423-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use exponential definitions to derive identities, derivatives, integrals, and inverses."
        },
        {
          id: "00000007-0000-4000-8000-000000003423-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000003423-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003423-3"]
      },
      hints: [
        "Use the computation role and the section C10.P Problems for Chapter 10.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C10.P-Q as a computation study unit: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple. Start from $\\cosh^2x-\\sinh^2x=1$, apply the chapter method (Use exponential definitions to derive identities, derivatives, integrals, and inverses.), and avoid the common trap: Copying circular trig signs into hyperbolic identities.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\cosh^2x-\\sinh^2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.P",
          note: "C10.P-Q"
        }
      ],
      tags: ["C10", "C10.P", "computation", "C10.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000017",
      title: "C10 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255",
        "00000007-0000-4000-8000-000000003261"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ],
      tags: ["C10", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000017",
      widgetKey: "hyperbolic",
      title: "C10: Hyperbolic Visualiser",
      promptMarkdown:
        "Use the hyperbolic visualiser to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000017",
      widgetKey: "function-inequality-refresher",
      title: "C10: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000017",
      widgetKey: "secant-tangent",
      title: "C10: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C10",
      topicId: "00000002-0000-4000-8000-000000000017",
      widgetKey: "maple-sandbox",
      title: "C10: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10",
          note: "C10"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000003251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003251",
      title: "C10.1-D answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003252",
      title: "C10.1-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003253",
      title: "C10.1-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003254",
      title: "C10.1-D answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003255",
      title: "C10.1-D answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003261",
      title: "C10.1-H answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003262",
      title: "C10.1-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003263",
      title: "C10.1-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003264",
      title: "C10.1-H answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003265",
      title: "C10.1-H answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003271",
      title: "C10.1-C answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003272",
      title: "C10.1-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003273",
      title: "C10.1-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003274",
      title: "C10.1-C answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003275",
      title: "C10.1-C answer help",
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
          sectionCode: "C10.1",
          note: "C10.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003281",
      title: "C10.2-D answer help",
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
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003282",
      title: "C10.2-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003283",
      title: "C10.2-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003284",
      title: "C10.2-D answer help",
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
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003285",
      title: "C10.2-D answer help",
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
          sectionCode: "C10.2",
          note: "C10.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003291",
      title: "C10.2-C answer help",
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
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003292",
      title: "C10.2-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003293",
      title: "C10.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003294",
      title: "C10.2-C answer help",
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
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003295",
      title: "C10.2-C answer help",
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
          sectionCode: "C10.2",
          note: "C10.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003301",
      title: "C10.3-H answer help",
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
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003302",
      title: "C10.3-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003303",
      title: "C10.3-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003304",
      title: "C10.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003305",
      title: "C10.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003311",
      title: "C10.3-C answer help",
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
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003312",
      title: "C10.3-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003313",
      title: "C10.3-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003314",
      title: "C10.3-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003315",
      title: "C10.3-C answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.3",
          note: "C10.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003321",
      title: "C10.4-H answer help",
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
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003322",
      title: "C10.4-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003323",
      title: "C10.4-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003324",
      title: "C10.4-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003325",
      title: "C10.4-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003331",
      title: "C10.4-C answer help",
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
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003332",
      title: "C10.4-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003333",
      title: "C10.4-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003334",
      title: "C10.4-C answer help",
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
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003335",
      title: "C10.4-C answer help",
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
          sectionCode: "C10.4",
          note: "C10.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003341",
      title: "C10.5-D answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003342",
      title: "C10.5-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003343",
      title: "C10.5-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003344",
      title: "C10.5-D answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003345",
      title: "C10.5-D answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003351",
      title: "C10.5-H answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003352",
      title: "C10.5-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003353",
      title: "C10.5-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003354",
      title: "C10.5-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003355",
      title: "C10.5-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003361",
      title: "C10.5-C answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003362",
      title: "C10.5-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003363",
      title: "C10.5-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003364",
      title: "C10.5-C answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003365",
      title: "C10.5-C answer help",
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
          sectionCode: "C10.5",
          note: "C10.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003371",
      title: "C10.6-C answer help",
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
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003372",
      title: "C10.6-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003373",
      title: "C10.6-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003374",
      title: "C10.6-C answer help",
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
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003375",
      title: "C10.6-C answer help",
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
          sectionCode: "C10.6",
          note: "C10.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003381",
      title: "C10.7-T answer help",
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
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003382",
      title: "C10.7-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003383",
      title: "C10.7-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003384",
      title: "C10.7-T answer help",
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
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003385",
      title: "C10.7-T answer help",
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
          sectionCode: "C10.7",
          note: "C10.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003391",
      title: "C10.8-A answer help",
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
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003392",
      title: "C10.8-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003393",
      title: "C10.8-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003401",
      title: "C10.8-H answer help",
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
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003402",
      title: "C10.8-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.8",
          note: "C10.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003411",
      title: "C10.9-A answer help",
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
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003412",
      title: "C10.9-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003413",
      title: "C10.9-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C10.9",
          note: "C10.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003421",
      title: "C10.P-Q answer help",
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
          note: "C10.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003422",
      title: "C10.P-Q answer help",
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
          note: "C10.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003423",
      title: "C10.P-Q answer help",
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
          note: "C10.P-Q"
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
    id: "00000008-0000-4000-8000-000000000017",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c10-boss",
    title: "C10 Boss Fight: Hyperbolic Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000017",
    questionIds: [
      "00000007-0000-4000-8000-000000003251",
      "00000007-0000-4000-8000-000000003252",
      "00000007-0000-4000-8000-000000003253",
      "00000007-0000-4000-8000-000000003254",
      "00000007-0000-4000-8000-000000003255",
      "00000007-0000-4000-8000-000000003261",
      "00000007-0000-4000-8000-000000003262",
      "00000007-0000-4000-8000-000000003263",
      "00000007-0000-4000-8000-000000003264",
      "00000007-0000-4000-8000-000000003265"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: [],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C10",
        note: "C10"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C10.1-D#326",
      code: "C10.1-D",
      chapterCode: "C10",
      sectionCode: "C10.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255"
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
        "00000007-0000-4000-8000-000000003251",
        "00000007-0000-4000-8000-000000003252",
        "00000007-0000-4000-8000-000000003253",
        "00000007-0000-4000-8000-000000003254",
        "00000007-0000-4000-8000-000000003255"
      ]
    },
    {
      leafKey: "C10.1-H#327",
      code: "C10.1-H",
      chapterCode: "C10",
      sectionCode: "C10.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003264",
        "00000007-0000-4000-8000-000000003265"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "hyperbolic",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003261",
        "00000007-0000-4000-8000-000000003262",
        "00000007-0000-4000-8000-000000003263",
        "00000007-0000-4000-8000-000000003264",
        "00000007-0000-4000-8000-000000003265"
      ]
    },
    {
      leafKey: "C10.1-C#328",
      code: "C10.1-C",
      chapterCode: "C10",
      sectionCode: "C10.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003274",
        "00000007-0000-4000-8000-000000003275"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "hyperbolic",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003271",
        "00000007-0000-4000-8000-000000003272",
        "00000007-0000-4000-8000-000000003273",
        "00000007-0000-4000-8000-000000003274",
        "00000007-0000-4000-8000-000000003275"
      ]
    },
    {
      leafKey: "C10.2-D#329",
      code: "C10.2-D",
      chapterCode: "C10",
      sectionCode: "C10.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003284",
        "00000007-0000-4000-8000-000000003285"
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
        "00000007-0000-4000-8000-000000003281",
        "00000007-0000-4000-8000-000000003282",
        "00000007-0000-4000-8000-000000003283",
        "00000007-0000-4000-8000-000000003284",
        "00000007-0000-4000-8000-000000003285"
      ]
    },
    {
      leafKey: "C10.2-C#330",
      code: "C10.2-C",
      chapterCode: "C10",
      sectionCode: "C10.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003294",
        "00000007-0000-4000-8000-000000003295"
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
        "00000007-0000-4000-8000-000000003291",
        "00000007-0000-4000-8000-000000003292",
        "00000007-0000-4000-8000-000000003293",
        "00000007-0000-4000-8000-000000003294",
        "00000007-0000-4000-8000-000000003295"
      ]
    },
    {
      leafKey: "C10.3-H#331",
      code: "C10.3-H",
      chapterCode: "C10",
      sectionCode: "C10.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303",
        "00000007-0000-4000-8000-000000003304",
        "00000007-0000-4000-8000-000000003305"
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
        "00000007-0000-4000-8000-000000003301",
        "00000007-0000-4000-8000-000000003302",
        "00000007-0000-4000-8000-000000003303"
      ]
    },
    {
      leafKey: "C10.3-C#332",
      code: "C10.3-C",
      chapterCode: "C10",
      sectionCode: "C10.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313",
        "00000007-0000-4000-8000-000000003314",
        "00000007-0000-4000-8000-000000003315"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "hyperbolic",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003311",
        "00000007-0000-4000-8000-000000003312",
        "00000007-0000-4000-8000-000000003313"
      ]
    },
    {
      leafKey: "C10.4-H#333",
      code: "C10.4-H",
      chapterCode: "C10",
      sectionCode: "C10.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323",
        "00000007-0000-4000-8000-000000003324",
        "00000007-0000-4000-8000-000000003325"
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
        "00000007-0000-4000-8000-000000003321",
        "00000007-0000-4000-8000-000000003322",
        "00000007-0000-4000-8000-000000003323"
      ]
    },
    {
      leafKey: "C10.4-C#334",
      code: "C10.4-C",
      chapterCode: "C10",
      sectionCode: "C10.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332",
        "00000007-0000-4000-8000-000000003333",
        "00000007-0000-4000-8000-000000003334",
        "00000007-0000-4000-8000-000000003335"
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
        "00000007-0000-4000-8000-000000003331",
        "00000007-0000-4000-8000-000000003332",
        "00000007-0000-4000-8000-000000003333",
        "00000007-0000-4000-8000-000000003334",
        "00000007-0000-4000-8000-000000003335"
      ]
    },
    {
      leafKey: "C10.5-D#335",
      code: "C10.5-D",
      chapterCode: "C10",
      sectionCode: "C10.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343",
        "00000007-0000-4000-8000-000000003344",
        "00000007-0000-4000-8000-000000003345"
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
        "00000007-0000-4000-8000-000000003341",
        "00000007-0000-4000-8000-000000003342",
        "00000007-0000-4000-8000-000000003343",
        "00000007-0000-4000-8000-000000003344",
        "00000007-0000-4000-8000-000000003345"
      ]
    },
    {
      leafKey: "C10.5-H#336",
      code: "C10.5-H",
      chapterCode: "C10",
      sectionCode: "C10.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353",
        "00000007-0000-4000-8000-000000003354",
        "00000007-0000-4000-8000-000000003355"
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
        "00000007-0000-4000-8000-000000003351",
        "00000007-0000-4000-8000-000000003352",
        "00000007-0000-4000-8000-000000003353"
      ]
    },
    {
      leafKey: "C10.5-C#337",
      code: "C10.5-C",
      chapterCode: "C10",
      sectionCode: "C10.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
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
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ]
    },
    {
      leafKey: "C10.6-C#338",
      code: "C10.6-C",
      chapterCode: "C10",
      sectionCode: "C10.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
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
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ]
    },
    {
      leafKey: "C10.7-T#339",
      code: "C10.7-T",
      chapterCode: "C10",
      sectionCode: "C10.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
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
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ]
    },
    {
      leafKey: "C10.8-A#340",
      code: "C10.8-A",
      chapterCode: "C10",
      sectionCode: "C10.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "hyperbolic",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393"
      ]
    },
    {
      leafKey: "C10.8-H#341",
      code: "C10.8-H",
      chapterCode: "C10",
      sectionCode: "C10.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402"
      ],
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "hyperbolic",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402"
      ]
    },
    {
      leafKey: "C10.9-A#342",
      code: "C10.9-A",
      chapterCode: "C10",
      sectionCode: "C10.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413"
      ]
    },
    {
      leafKey: "C10.P-Q#343",
      code: "C10.P-Q",
      chapterCode: "C10",
      sectionCode: "C10.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423"
      ]
    }
  ]
};
