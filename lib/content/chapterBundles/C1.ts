import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C1",
    strand: "calculus",
    title: "Sets, Inequalities and Functions",
    order: 8,
    topicIds: ["00000002-0000-4000-8000-000000000008"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C1",
        note: "C1"
      }
    ],
    summary: "Full-course study track for Sets, Inequalities and Functions."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C1",
    strand: "calculus",
    course: "shared",
    title: "Sets, Inequalities and Functions",
    summary:
      "natural, integer, rational, real intervals and set notation; subset relation. classify numbers; use interval and set-builder notation. algebraic inequalities, sign charts, rational inequalities, and interval solutions.",
    order: 8,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000007"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000152",
      "00000003-0000-4000-8000-000000000153",
      "00000003-0000-4000-8000-000000000154",
      "00000003-0000-4000-8000-000000000155",
      "00000003-0000-4000-8000-000000000156",
      "00000003-0000-4000-8000-000000000157",
      "00000003-0000-4000-8000-000000000158",
      "00000003-0000-4000-8000-000000000159",
      "00000003-0000-4000-8000-000000000160",
      "00000003-0000-4000-8000-000000000161",
      "00000003-0000-4000-8000-000000000162",
      "00000003-0000-4000-8000-000000000163",
      "00000003-0000-4000-8000-000000000164",
      "00000003-0000-4000-8000-000000000165",
      "00000003-0000-4000-8000-000000000166",
      "00000003-0000-4000-8000-000000000167",
      "00000003-0000-4000-8000-000000000168",
      "00000003-0000-4000-8000-000000000169",
      "00000003-0000-4000-8000-000000000170",
      "00000003-0000-4000-8000-000000000171",
      "00000003-0000-4000-8000-000000000172"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C1",
        note: "C1"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.1-D",
      title: "Definitions: natural, integer, rational, real intervals and set notation",
      order: 152,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. natural, integer, rational, real intervals and set notation; subset relation. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.1 Sets of numbers and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.1-C",
      title: "Worked examples: classify numbers",
      order: 153,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. classify numbers; use interval and set-builder notation. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.1 Sets of numbers and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.2-T",
      title:
        "Topic: algebraic inequalities, sign charts, rational inequalities, and interval solutions",
      order: 154,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. algebraic inequalities, sign charts, rational inequalities, and interval solutions. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.2 Solving inequalities and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.2-C",
      title: "Worked examples: solve polynomial and rational inequalities",
      order: 155,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. solve polynomial and rational inequalities; express solution sets. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.2 Solving inequalities and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.3-D",
      title: "Definitions: absolute value as distance and piecewise rule",
      order: 156,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001554",
        "00000007-0000-4000-8000-000000001555"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. absolute value as distance and piecewise rule. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.3 Absolute values and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.3-H",
      title:
        "Theorem/proposition family: absolute-value algebra and inequality properties used to solve absolute-value pro...",
      order: 157,
      contentType: "theorem",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001564",
        "00000007-0000-4000-8000-000000001565"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. absolute-value algebra and inequality properties used to solve absolute-value problems. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.3 Absolute values and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.3-C",
      title: "Worked examples: solve absolute-value inequalities and equations",
      order: 158,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001574",
        "00000007-0000-4000-8000-000000001575"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. solve absolute-value inequalities and equations. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.3 Absolute values and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.4-D",
      title:
        "Definitions: function, domain, codomain, range, real-valued function, composition",
      order: 159,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. function, domain, codomain, range, real-valued function, composition. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.4 Functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.4-C",
      title: "Worked examples: determine domains/ranges",
      order: 160,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. determine domains/ranges; compose functions; evaluate and sketch functions. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.4 Functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.5-D",
      title: "Definitions: polynomial function",
      order: 161,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. polynomial function; rational function. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.5 Polynomials and rational functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.5-C",
      title:
        "Worked examples: identify domains, zeros, asymptotic restrictions, and basic graph features",
      order: 162,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. identify domains, zeros, asymptotic restrictions, and basic graph features. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.5 Polynomials and rational functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.6-T",
      title:
        "Topic: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and e...",
      order: 163,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001624",
        "00000007-0000-4000-8000-000000001625"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.6 Trigonometric functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.6-H",
      title:
        "Theorem/formula family: standard trig identities and transformations, with angles measured in radians for...",
      order: 164,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633",
        "00000007-0000-4000-8000-000000001634",
        "00000007-0000-4000-8000-000000001635"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. standard trig identities and transformations, with angles measured in radians for calculus. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.6 Trigonometric functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.6-C",
      title: "Worked examples: compute exact trig values",
      order: 165,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643",
        "00000007-0000-4000-8000-000000001644",
        "00000007-0000-4000-8000-000000001645"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute exact trig values; transform trig expressions; solve basic trig equations. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.6 Trigonometric functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.7-T",
      title:
        "Topic: algebraic, trigonometric, exponential/logarithmic preview, and combinations of el...",
      order: 166,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.7 Elementary functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.8-D",
      title: "Definitions: implicit relation and implicitly defined function",
      order: 167,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. implicit relation and implicitly defined function. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.8 Implicitly defined functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.8-C",
      title: "Worked examples: interpret curves defined by equations",
      order: 168,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. interpret curves defined by equations; identify when a relation locally acts as a function. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.8 Implicitly defined functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.9-D",
      title: "Definitions: intuitive and formal continuity at a point and on a domain",
      order: 169,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001684",
        "00000007-0000-4000-8000-000000001685"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. intuitive and formal continuity at a point and on a domain. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.9 Continuous functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.9-C",
      title:
        "Worked examples: determine continuity of elementary and piecewise functions",
      order: 170,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001694",
        "00000007-0000-4000-8000-000000001695"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. determine continuity of elementary and piecewise functions. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.9 Continuous functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.10-A",
      title:
        "Application: Maple syntax for functions, inequalities, plotting, and symbolic manipulation",
      order: 171,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple syntax for functions, inequalities, plotting, and symbolic manipulation. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.10 Maple notes and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      code: "C1.P-Q",
      title:
        "Practice categories: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple",
      order: 172,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.P Problems for Chapter 1 and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      inventoryCode: "C1.1-D",
      kind: "definition",
      title: "C1.1-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. natural, integer, rational, real intervals and set notation; subset relation. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.1 Sets of numbers and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      inventoryCode: "C1.1-C",
      kind: "computation",
      title: "C1.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. classify numbers; use interval and set-builder notation. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.1 Sets of numbers and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      inventoryCode: "C1.2-T",
      kind: "definition",
      title: "C1.2-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. algebraic inequalities, sign charts, rational inequalities, and interval solutions. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.2 Solving inequalities and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      inventoryCode: "C1.2-C",
      kind: "computation",
      title: "C1.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. solve polynomial and rational inequalities; express solution sets. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.2 Solving inequalities and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      inventoryCode: "C1.3-D",
      kind: "definition",
      title: "C1.3-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. absolute value as distance and piecewise rule. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.3 Absolute values and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001554",
        "00000007-0000-4000-8000-000000001555"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      inventoryCode: "C1.3-H",
      kind: "theorem",
      title: "C1.3-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. absolute-value algebra and inequality properties used to solve absolute-value problems. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.3 Absolute values and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001564",
        "00000007-0000-4000-8000-000000001565"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      inventoryCode: "C1.3-C",
      kind: "computation",
      title: "C1.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. solve absolute-value inequalities and equations. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.3 Absolute values and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001574",
        "00000007-0000-4000-8000-000000001575"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      inventoryCode: "C1.4-D",
      kind: "definition",
      title: "C1.4-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. function, domain, codomain, range, real-valued function, composition. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.4 Functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      inventoryCode: "C1.4-C",
      kind: "computation",
      title: "C1.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. determine domains/ranges; compose functions; evaluate and sketch functions. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.4 Functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      inventoryCode: "C1.5-D",
      kind: "definition",
      title: "C1.5-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. polynomial function; rational function. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.5 Polynomials and rational functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      inventoryCode: "C1.5-C",
      kind: "computation",
      title: "C1.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. identify domains, zeros, asymptotic restrictions, and basic graph features. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.5 Polynomials and rational functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      inventoryCode: "C1.6-T",
      kind: "definition",
      title: "C1.6-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.6 Trigonometric functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001624",
        "00000007-0000-4000-8000-000000001625"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      inventoryCode: "C1.6-H",
      kind: "theorem",
      title: "C1.6-H Theorem/formula family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. standard trig identities and transformations, with angles measured in radians for calculus. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.6 Trigonometric functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633",
        "00000007-0000-4000-8000-000000001634",
        "00000007-0000-4000-8000-000000001635"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      inventoryCode: "C1.6-C",
      kind: "computation",
      title: "C1.6-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute exact trig values; transform trig expressions; solve basic trig equations. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.6 Trigonometric functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643",
        "00000007-0000-4000-8000-000000001644",
        "00000007-0000-4000-8000-000000001645"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      inventoryCode: "C1.7-T",
      kind: "definition",
      title: "C1.7-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.7 Elementary functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      inventoryCode: "C1.8-D",
      kind: "definition",
      title: "C1.8-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. implicit relation and implicitly defined function. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.8 Implicitly defined functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      inventoryCode: "C1.8-C",
      kind: "computation",
      title: "C1.8-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. interpret curves defined by equations; identify when a relation locally acts as a function. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.8 Implicitly defined functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      inventoryCode: "C1.9-D",
      kind: "definition",
      title: "C1.9-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. intuitive and formal continuity at a point and on a domain. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.9 Continuous functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001684",
        "00000007-0000-4000-8000-000000001685"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      inventoryCode: "C1.9-C",
      kind: "computation",
      title: "C1.9-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. determine continuity of elementary and piecewise functions. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.9 Continuous functions and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001694",
        "00000007-0000-4000-8000-000000001695"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      inventoryCode: "C1.10-A",
      kind: "application",
      title: "C1.10-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple syntax for functions, inequalities, plotting, and symbolic manipulation. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.10 Maple notes and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      inventoryCode: "C1.P-Q",
      kind: "computation",
      title: "C1.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple. Core method: Identify the domain, algebraic restrictions, signs, and elementary-function rules. Formal anchor: $f:D\\to\\mathbb{R}$. Common trap: Solving an inequality without checking interval signs. Exam move: Write the domain and critical points before manipulating the expression. This lesson is tied to C1.P Problems for Chapter 1 and is included as an exam-ready study unit for C1. Sets, Inequalities and Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      inventoryCode: "C1.1-D",
      title: "Worked example for C1.1-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: natural, integer, rational, real intervals and set notation; subset relation.",
      stepsMarkdown: [
        "Identify the item as a definition task from C1.1 Sets of numbers.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      inventoryCode: "C1.1-C",
      title: "Worked example for C1.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: classify numbers; use interval and set-builder notation.",
      stepsMarkdown: [
        "Identify the item as a computation task from C1.1 Sets of numbers.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      inventoryCode: "C1.2-T",
      title: "Worked example for C1.2-T",
      promptMarkdown:
        "Use the notes' topic material to handle: algebraic inequalities, sign charts, rational inequalities, and interval solutions.",
      stepsMarkdown: [
        "Identify the item as a definition task from C1.2 Solving inequalities.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      inventoryCode: "C1.2-C",
      title: "Worked example for C1.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: solve polynomial and rational inequalities; express solution sets.",
      stepsMarkdown: [
        "Identify the item as a computation task from C1.2 Solving inequalities.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      inventoryCode: "C1.3-D",
      title: "Worked example for C1.3-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: absolute value as distance and piecewise rule.",
      stepsMarkdown: [
        "Identify the item as a definition task from C1.3 Absolute values.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      inventoryCode: "C1.3-H",
      title: "Worked example for C1.3-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: absolute-value algebra and inequality properties used to solve absolute-value problems.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C1.3 Absolute values.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      inventoryCode: "C1.3-C",
      title: "Worked example for C1.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: solve absolute-value inequalities and equations.",
      stepsMarkdown: [
        "Identify the item as a computation task from C1.3 Absolute values.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      inventoryCode: "C1.4-D",
      title: "Worked example for C1.4-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: function, domain, codomain, range, real-valued function, composition.",
      stepsMarkdown: [
        "Identify the item as a definition task from C1.4 Functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      inventoryCode: "C1.4-C",
      title: "Worked example for C1.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: determine domains/ranges; compose functions; evaluate and sketch functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C1.4 Functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      inventoryCode: "C1.5-D",
      title: "Worked example for C1.5-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: polynomial function; rational function.",
      stepsMarkdown: [
        "Identify the item as a definition task from C1.5 Polynomials and rational functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      inventoryCode: "C1.5-C",
      title: "Worked example for C1.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: identify domains, zeros, asymptotic restrictions, and basic graph features.",
      stepsMarkdown: [
        "Identify the item as a computation task from C1.5 Polynomials and rational functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      inventoryCode: "C1.6-T",
      title: "Worked example for C1.6-T",
      promptMarkdown:
        "Use the notes' topic material to handle: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values.",
      stepsMarkdown: [
        "Identify the item as a definition task from C1.6 Trigonometric functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      inventoryCode: "C1.6-H",
      title: "Worked example for C1.6-H",
      promptMarkdown:
        "Use the notes' theorem/formula family material to handle: standard trig identities and transformations, with angles measured in radians for calculus.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C1.6 Trigonometric functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      inventoryCode: "C1.6-C",
      title: "Worked example for C1.6-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: compute exact trig values; transform trig expressions; solve basic trig equations.",
      stepsMarkdown: [
        "Identify the item as a computation task from C1.6 Trigonometric functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      inventoryCode: "C1.7-T",
      title: "Worked example for C1.7-T",
      promptMarkdown:
        "Use the notes' topic material to handle: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions.",
      stepsMarkdown: [
        "Identify the item as a definition task from C1.7 Elementary functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      inventoryCode: "C1.8-D",
      title: "Worked example for C1.8-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: implicit relation and implicitly defined function.",
      stepsMarkdown: [
        "Identify the item as a definition task from C1.8 Implicitly defined functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      inventoryCode: "C1.8-C",
      title: "Worked example for C1.8-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: interpret curves defined by equations; identify when a relation locally acts as a function.",
      stepsMarkdown: [
        "Identify the item as a computation task from C1.8 Implicitly defined functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      inventoryCode: "C1.9-D",
      title: "Worked example for C1.9-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: intuitive and formal continuity at a point and on a domain.",
      stepsMarkdown: [
        "Identify the item as a definition task from C1.9 Continuous functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      inventoryCode: "C1.9-C",
      title: "Worked example for C1.9-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: determine continuity of elementary and piecewise functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C1.9 Continuous functions.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      inventoryCode: "C1.10-A",
      title: "Worked example for C1.10-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple syntax for functions, inequalities, plotting, and symbolic manipulation.",
      stepsMarkdown: [
        "Identify the item as a application task from C1.10 Maple notes.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      inventoryCode: "C1.P-Q",
      title: "Worked example for C1.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from C1.P Problems for Chapter 1.",
        "Write the formal anchor first: $f:D\\to\\mathbb{R}$.",
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Write the domain and critical points before manipulating the expression."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      inventoryCode: "C1.1-D",
      title: "Practice set: C1.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      inventoryCode: "C1.1-C",
      title: "Practice set: C1.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      inventoryCode: "C1.2-T",
      title: "Practice set: C1.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      inventoryCode: "C1.2-C",
      title: "Practice set: C1.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000156",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      inventoryCode: "C1.3-D",
      title: "Practice set: C1.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001554",
        "00000007-0000-4000-8000-000000001555"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000157",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      inventoryCode: "C1.3-H",
      title: "Practice set: C1.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001564",
        "00000007-0000-4000-8000-000000001565"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000158",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      inventoryCode: "C1.3-C",
      title: "Practice set: C1.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001574",
        "00000007-0000-4000-8000-000000001575"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000159",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      inventoryCode: "C1.4-D",
      title: "Practice set: C1.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000160",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      inventoryCode: "C1.4-C",
      title: "Practice set: C1.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      inventoryCode: "C1.5-D",
      title: "Practice set: C1.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      inventoryCode: "C1.5-C",
      title: "Practice set: C1.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      inventoryCode: "C1.6-T",
      title: "Practice set: C1.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001624",
        "00000007-0000-4000-8000-000000001625"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      inventoryCode: "C1.6-H",
      title: "Practice set: C1.6-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633",
        "00000007-0000-4000-8000-000000001634",
        "00000007-0000-4000-8000-000000001635"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      inventoryCode: "C1.6-C",
      title: "Practice set: C1.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643",
        "00000007-0000-4000-8000-000000001644",
        "00000007-0000-4000-8000-000000001645"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000166",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      inventoryCode: "C1.7-T",
      title: "Practice set: C1.7-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000167",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      inventoryCode: "C1.8-D",
      title: "Practice set: C1.8-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000168",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      inventoryCode: "C1.8-C",
      title: "Practice set: C1.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000169",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      inventoryCode: "C1.9-D",
      title: "Practice set: C1.9-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001684",
        "00000007-0000-4000-8000-000000001685"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000170",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      inventoryCode: "C1.9-C",
      title: "Practice set: C1.9-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001694",
        "00000007-0000-4000-8000-000000001695"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      inventoryCode: "C1.10-A",
      title: "Practice set: C1.10-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000008",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      inventoryCode: "C1.P-Q",
      title: "Practice set: C1.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.1-D: natural, integer, rational, real intervals and set notation; subset relation. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.1 Sets of numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.1-D as a definition study unit: natural, integer, rational, real intervals and set notation; subset relation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      tags: ["C1", "C1.1", "definition", "C1.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.1-D: natural, integer, rational, real intervals and set notation; subset relation. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C1.1 Sets of numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.1-D as a definition study unit: natural, integer, rational, real intervals and set notation; subset relation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      tags: ["C1", "C1.1", "definition", "C1.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.1-D: natural, integer, rational, real intervals and set notation; subset relation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001513-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001513-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001513-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001513-3"]
      },
      hints: [
        "Use the definition role and the section C1.1 Sets of numbers.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.1-D as a definition study unit: natural, integer, rational, real intervals and set notation; subset relation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      tags: ["C1", "C1.1", "definition", "C1.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.1-D: natural, integer, rational, real intervals and set notation; subset relation. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.1 Sets of numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.1-D as a definition study unit: natural, integer, rational, real intervals and set notation; subset relation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      tags: ["C1", "C1.1", "definition", "C1.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000152",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.1-D: natural, integer, rational, real intervals and set notation; subset relation. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.1 Sets of numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.1-D as a definition study unit: natural, integer, rational, real intervals and set notation; subset relation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ],
      tags: ["C1", "C1.1", "definition", "C1.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.1-C: classify numbers; use interval and set-builder notation. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.1 Sets of numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.1-C as a computation study unit: classify numbers; use interval and set-builder notation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      tags: ["C1", "C1.1", "computation", "C1.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.1-C: classify numbers; use interval and set-builder notation. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C1.1 Sets of numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.1-C as a computation study unit: classify numbers; use interval and set-builder notation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      tags: ["C1", "C1.1", "computation", "C1.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.1-C: classify numbers; use interval and set-builder notation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001523-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001523-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001523-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001523-3"]
      },
      hints: [
        "Use the computation role and the section C1.1 Sets of numbers.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.1-C as a computation study unit: classify numbers; use interval and set-builder notation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      tags: ["C1", "C1.1", "computation", "C1.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.1-C: classify numbers; use interval and set-builder notation. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.1 Sets of numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.1-C as a computation study unit: classify numbers; use interval and set-builder notation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      tags: ["C1", "C1.1", "computation", "C1.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000153",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.1-C: classify numbers; use interval and set-builder notation. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.1 Sets of numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.1-C as a computation study unit: classify numbers; use interval and set-builder notation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ],
      tags: ["C1", "C1.1", "computation", "C1.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.2-T: algebraic inequalities, sign charts, rational inequalities, and interval solutions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.2 Solving inequalities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.2-T as a definition study unit: algebraic inequalities, sign charts, rational inequalities, and interval solutions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      tags: ["C1", "C1.2", "definition", "C1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.2-T: algebraic inequalities, sign charts, rational inequalities, and interval solutions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C1.2 Solving inequalities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.2-T as a definition study unit: algebraic inequalities, sign charts, rational inequalities, and interval solutions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      tags: ["C1", "C1.2", "definition", "C1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.2-T: algebraic inequalities, sign charts, rational inequalities, and interval solutions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001533-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001533-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001533-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001533-3"]
      },
      hints: [
        "Use the definition role and the section C1.2 Solving inequalities.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.2-T as a definition study unit: algebraic inequalities, sign charts, rational inequalities, and interval solutions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      tags: ["C1", "C1.2", "definition", "C1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.2-T: algebraic inequalities, sign charts, rational inequalities, and interval solutions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.2 Solving inequalities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.2-T as a definition study unit: algebraic inequalities, sign charts, rational inequalities, and interval solutions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      tags: ["C1", "C1.2", "definition", "C1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000154",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.2-T: algebraic inequalities, sign charts, rational inequalities, and interval solutions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.2 Solving inequalities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.2-T as a definition study unit: algebraic inequalities, sign charts, rational inequalities, and interval solutions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ],
      tags: ["C1", "C1.2", "definition", "C1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.2-C: solve polynomial and rational inequalities; express solution sets. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.2 Solving inequalities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.2-C as a computation study unit: solve polynomial and rational inequalities; express solution sets. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      tags: ["C1", "C1.2", "computation", "C1.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.2-C: solve polynomial and rational inequalities; express solution sets. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C1.2 Solving inequalities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.2-C as a computation study unit: solve polynomial and rational inequalities; express solution sets. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      tags: ["C1", "C1.2", "computation", "C1.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.2-C: solve polynomial and rational inequalities; express solution sets. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001543-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001543-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001543-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001543-3"]
      },
      hints: [
        "Use the computation role and the section C1.2 Solving inequalities.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.2-C as a computation study unit: solve polynomial and rational inequalities; express solution sets. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      tags: ["C1", "C1.2", "computation", "C1.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.2-C: solve polynomial and rational inequalities; express solution sets. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.2 Solving inequalities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.2-C as a computation study unit: solve polynomial and rational inequalities; express solution sets. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      tags: ["C1", "C1.2", "computation", "C1.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000155",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.2-C: solve polynomial and rational inequalities; express solution sets. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.2 Solving inequalities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.2-C as a computation study unit: solve polynomial and rational inequalities; express solution sets. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ],
      tags: ["C1", "C1.2", "computation", "C1.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.3-D: absolute value as distance and piecewise rule. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-D as a definition study unit: absolute value as distance and piecewise rule. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      tags: ["C1", "C1.3", "definition", "C1.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.3-D: absolute value as distance and piecewise rule. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-D as a definition study unit: absolute value as distance and piecewise rule. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      tags: ["C1", "C1.3", "definition", "C1.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.3-D: absolute value as distance and piecewise rule. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001553-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001553-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001553-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001553-3"]
      },
      hints: [
        "Use the definition role and the section C1.3 Absolute values.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.3-D as a definition study unit: absolute value as distance and piecewise rule. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      tags: ["C1", "C1.3", "definition", "C1.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.3-D: absolute value as distance and piecewise rule. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-D as a definition study unit: absolute value as distance and piecewise rule. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      tags: ["C1", "C1.3", "definition", "C1.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000156",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.3-D: absolute value as distance and piecewise rule. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-D as a definition study unit: absolute value as distance and piecewise rule. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ],
      tags: ["C1", "C1.3", "definition", "C1.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.3-H: absolute-value algebra and inequality properties used to solve absolute-value problems. Write the domain and critical points before manipulating the expression.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-H as a theorem study unit: absolute-value algebra and inequality properties used to solve absolute-value problems. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      tags: ["C1", "C1.3", "theorem", "C1.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.3-H: absolute-value algebra and inequality properties used to solve absolute-value problems. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-H as a theorem study unit: absolute-value algebra and inequality properties used to solve absolute-value problems. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      tags: ["C1", "C1.3", "theorem", "C1.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.3-H: absolute-value algebra and inequality properties used to solve absolute-value problems. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001563-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001563-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001563-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001563-3"]
      },
      hints: [
        "Use the theorem role and the section C1.3 Absolute values.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.3-H as a theorem study unit: absolute-value algebra and inequality properties used to solve absolute-value problems. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      tags: ["C1", "C1.3", "theorem", "C1.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.3-H: absolute-value algebra and inequality properties used to solve absolute-value problems. Write the domain and critical points before manipulating the expression.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-H as a theorem study unit: absolute-value algebra and inequality properties used to solve absolute-value problems. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      tags: ["C1", "C1.3", "theorem", "C1.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000157",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.3-H: absolute-value algebra and inequality properties used to solve absolute-value problems. Write the domain and critical points before manipulating the expression.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-H as a theorem study unit: absolute-value algebra and inequality properties used to solve absolute-value problems. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ],
      tags: ["C1", "C1.3", "theorem", "C1.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.3-C: solve absolute-value inequalities and equations. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-C as a computation study unit: solve absolute-value inequalities and equations. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      tags: ["C1", "C1.3", "computation", "C1.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.3-C: solve absolute-value inequalities and equations. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-C as a computation study unit: solve absolute-value inequalities and equations. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      tags: ["C1", "C1.3", "computation", "C1.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.3-C: solve absolute-value inequalities and equations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001573-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001573-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001573-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001573-3"]
      },
      hints: [
        "Use the computation role and the section C1.3 Absolute values.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.3-C as a computation study unit: solve absolute-value inequalities and equations. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      tags: ["C1", "C1.3", "computation", "C1.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.3-C: solve absolute-value inequalities and equations. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-C as a computation study unit: solve absolute-value inequalities and equations. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      tags: ["C1", "C1.3", "computation", "C1.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000158",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.3-C: solve absolute-value inequalities and equations. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.3 Absolute values.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.3-C as a computation study unit: solve absolute-value inequalities and equations. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ],
      tags: ["C1", "C1.3", "computation", "C1.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.4-D: function, domain, codomain, range, real-valued function, composition. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.4 Functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.4-D as a definition study unit: function, domain, codomain, range, real-valued function, composition. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      tags: ["C1", "C1.4", "definition", "C1.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.4-D: function, domain, codomain, range, real-valued function, composition. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C1.4 Functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.4-D as a definition study unit: function, domain, codomain, range, real-valued function, composition. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      tags: ["C1", "C1.4", "definition", "C1.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.4-D: function, domain, codomain, range, real-valued function, composition. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001583-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001583-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001583-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001583-3"]
      },
      hints: [
        "Use the definition role and the section C1.4 Functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.4-D as a definition study unit: function, domain, codomain, range, real-valued function, composition. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      tags: ["C1", "C1.4", "definition", "C1.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.4-D: function, domain, codomain, range, real-valued function, composition. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.4 Functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.4-D as a definition study unit: function, domain, codomain, range, real-valued function, composition. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      tags: ["C1", "C1.4", "definition", "C1.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000159",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.4-D: function, domain, codomain, range, real-valued function, composition. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.4 Functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.4-D as a definition study unit: function, domain, codomain, range, real-valued function, composition. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ],
      tags: ["C1", "C1.4", "definition", "C1.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.4-C: determine domains/ranges; compose functions; evaluate and sketch functions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.4 Functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.4-C as a computation study unit: determine domains/ranges; compose functions; evaluate and sketch functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      tags: ["C1", "C1.4", "computation", "C1.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.4-C: determine domains/ranges; compose functions; evaluate and sketch functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C1.4 Functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.4-C as a computation study unit: determine domains/ranges; compose functions; evaluate and sketch functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      tags: ["C1", "C1.4", "computation", "C1.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.4-C: determine domains/ranges; compose functions; evaluate and sketch functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001593-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001593-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001593-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001593-3"]
      },
      hints: [
        "Use the computation role and the section C1.4 Functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.4-C as a computation study unit: determine domains/ranges; compose functions; evaluate and sketch functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      tags: ["C1", "C1.4", "computation", "C1.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.4-C: determine domains/ranges; compose functions; evaluate and sketch functions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.4 Functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.4-C as a computation study unit: determine domains/ranges; compose functions; evaluate and sketch functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      tags: ["C1", "C1.4", "computation", "C1.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000160",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.4-C: determine domains/ranges; compose functions; evaluate and sketch functions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.4 Functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.4-C as a computation study unit: determine domains/ranges; compose functions; evaluate and sketch functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ],
      tags: ["C1", "C1.4", "computation", "C1.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.5-D: polynomial function; rational function. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.5 Polynomials and rational functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.5-D as a definition study unit: polynomial function; rational function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      tags: ["C1", "C1.5", "definition", "C1.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.5-D: polynomial function; rational function. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C1.5 Polynomials and rational functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.5-D as a definition study unit: polynomial function; rational function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      tags: ["C1", "C1.5", "definition", "C1.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.5-D: polynomial function; rational function. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001603-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001603-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001603-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001603-3"]
      },
      hints: [
        "Use the definition role and the section C1.5 Polynomials and rational functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.5-D as a definition study unit: polynomial function; rational function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      tags: ["C1", "C1.5", "definition", "C1.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.5-D: polynomial function; rational function. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.5 Polynomials and rational functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.5-D as a definition study unit: polynomial function; rational function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      tags: ["C1", "C1.5", "definition", "C1.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000161",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.5-D: polynomial function; rational function. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.5 Polynomials and rational functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.5-D as a definition study unit: polynomial function; rational function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ],
      tags: ["C1", "C1.5", "definition", "C1.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.5-C: identify domains, zeros, asymptotic restrictions, and basic graph features. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.5 Polynomials and rational functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.5-C as a computation study unit: identify domains, zeros, asymptotic restrictions, and basic graph features. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      tags: ["C1", "C1.5", "computation", "C1.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.5-C: identify domains, zeros, asymptotic restrictions, and basic graph features. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C1.5 Polynomials and rational functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.5-C as a computation study unit: identify domains, zeros, asymptotic restrictions, and basic graph features. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      tags: ["C1", "C1.5", "computation", "C1.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.5-C: identify domains, zeros, asymptotic restrictions, and basic graph features. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001613-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001613-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001613-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001613-3"]
      },
      hints: [
        "Use the computation role and the section C1.5 Polynomials and rational functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.5-C as a computation study unit: identify domains, zeros, asymptotic restrictions, and basic graph features. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      tags: ["C1", "C1.5", "computation", "C1.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.5-C: identify domains, zeros, asymptotic restrictions, and basic graph features. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.5 Polynomials and rational functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.5-C as a computation study unit: identify domains, zeros, asymptotic restrictions, and basic graph features. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      tags: ["C1", "C1.5", "computation", "C1.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000162",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.5-C: identify domains, zeros, asymptotic restrictions, and basic graph features. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.5 Polynomials and rational functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.5-C as a computation study unit: identify domains, zeros, asymptotic restrictions, and basic graph features. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ],
      tags: ["C1", "C1.5", "computation", "C1.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.6-T: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-T as a definition study unit: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      tags: ["C1", "C1.6", "definition", "C1.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.6-T: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-T as a definition study unit: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      tags: ["C1", "C1.6", "definition", "C1.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.6-T: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001623-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001623-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001623-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001623-3"]
      },
      hints: [
        "Use the definition role and the section C1.6 Trigonometric functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.6-T as a definition study unit: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      tags: ["C1", "C1.6", "definition", "C1.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.6-T: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-T as a definition study unit: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      tags: ["C1", "C1.6", "definition", "C1.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000163",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.6-T: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-T as a definition study unit: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ],
      tags: ["C1", "C1.6", "definition", "C1.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.6-H: standard trig identities and transformations, with angles measured in radians for calculus. Write the domain and critical points before manipulating the expression.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-H as a theorem study unit: standard trig identities and transformations, with angles measured in radians for calculus. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      tags: ["C1", "C1.6", "theorem", "C1.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.6-H: standard trig identities and transformations, with angles measured in radians for calculus. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-H as a theorem study unit: standard trig identities and transformations, with angles measured in radians for calculus. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      tags: ["C1", "C1.6", "theorem", "C1.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.6-H: standard trig identities and transformations, with angles measured in radians for calculus. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001633-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001633-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001633-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001633-3"]
      },
      hints: [
        "Use the theorem role and the section C1.6 Trigonometric functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.6-H as a theorem study unit: standard trig identities and transformations, with angles measured in radians for calculus. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      tags: ["C1", "C1.6", "theorem", "C1.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C1.6-H: standard trig identities and transformations, with angles measured in radians for calculus. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000008031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000008032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-H as a theorem study unit: standard trig identities and transformations, with angles measured in radians for calculus. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      tags: ["C1", "C1.6", "theorem", "C1.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000164",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C1.6-H: standard trig identities and transformations, with angles measured in radians for calculus. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000008041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000008042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-H as a theorem study unit: standard trig identities and transformations, with angles measured in radians for calculus. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ],
      tags: ["C1", "C1.6", "theorem", "C1.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.6-C: compute exact trig values; transform trig expressions; solve basic trig equations. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-C as a computation study unit: compute exact trig values; transform trig expressions; solve basic trig equations. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      tags: ["C1", "C1.6", "computation", "C1.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.6-C: compute exact trig values; transform trig expressions; solve basic trig equations. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-C as a computation study unit: compute exact trig values; transform trig expressions; solve basic trig equations. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      tags: ["C1", "C1.6", "computation", "C1.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.6-C: compute exact trig values; transform trig expressions; solve basic trig equations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001643-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001643-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001643-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001643-3"]
      },
      hints: [
        "Use the computation role and the section C1.6 Trigonometric functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.6-C as a computation study unit: compute exact trig values; transform trig expressions; solve basic trig equations. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      tags: ["C1", "C1.6", "computation", "C1.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.6-C: compute exact trig values; transform trig expressions; solve basic trig equations. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-C as a computation study unit: compute exact trig values; transform trig expressions; solve basic trig equations. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      tags: ["C1", "C1.6", "computation", "C1.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000165",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.6-C: compute exact trig values; transform trig expressions; solve basic trig equations. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.6 Trigonometric functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.6-C as a computation study unit: compute exact trig values; transform trig expressions; solve basic trig equations. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ],
      tags: ["C1", "C1.6", "computation", "C1.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.7-T: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.7 Elementary functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.7-T as a definition study unit: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      tags: ["C1", "C1.7", "definition", "C1.7-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.7-T: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C1.7 Elementary functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.7-T as a definition study unit: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      tags: ["C1", "C1.7", "definition", "C1.7-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.7-T: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001653-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001653-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001653-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001653-3"]
      },
      hints: [
        "Use the definition role and the section C1.7 Elementary functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.7-T as a definition study unit: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      tags: ["C1", "C1.7", "definition", "C1.7-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.7-T: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.7 Elementary functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.7-T as a definition study unit: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      tags: ["C1", "C1.7", "definition", "C1.7-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000166",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.7-T: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.7 Elementary functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.7-T as a definition study unit: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ],
      tags: ["C1", "C1.7", "definition", "C1.7-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.8-D: implicit relation and implicitly defined function. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.8 Implicitly defined functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.8-D as a definition study unit: implicit relation and implicitly defined function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      tags: ["C1", "C1.8", "definition", "C1.8-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.8-D: implicit relation and implicitly defined function. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C1.8 Implicitly defined functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.8-D as a definition study unit: implicit relation and implicitly defined function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      tags: ["C1", "C1.8", "definition", "C1.8-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.8-D: implicit relation and implicitly defined function. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001663-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001663-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001663-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001663-3"]
      },
      hints: [
        "Use the definition role and the section C1.8 Implicitly defined functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.8-D as a definition study unit: implicit relation and implicitly defined function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      tags: ["C1", "C1.8", "definition", "C1.8-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001664",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.8-D: implicit relation and implicitly defined function. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.8 Implicitly defined functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.8-D as a definition study unit: implicit relation and implicitly defined function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      tags: ["C1", "C1.8", "definition", "C1.8-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001665",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000167",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.8-D: implicit relation and implicitly defined function. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.8 Implicitly defined functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.8-D as a definition study unit: implicit relation and implicitly defined function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ],
      tags: ["C1", "C1.8", "definition", "C1.8-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.8-C: interpret curves defined by equations; identify when a relation locally acts as a function. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.8 Implicitly defined functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.8-C as a computation study unit: interpret curves defined by equations; identify when a relation locally acts as a function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      tags: ["C1", "C1.8", "computation", "C1.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.8-C: interpret curves defined by equations; identify when a relation locally acts as a function. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C1.8 Implicitly defined functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.8-C as a computation study unit: interpret curves defined by equations; identify when a relation locally acts as a function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      tags: ["C1", "C1.8", "computation", "C1.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.8-C: interpret curves defined by equations; identify when a relation locally acts as a function. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001673-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001673-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001673-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001673-3"]
      },
      hints: [
        "Use the computation role and the section C1.8 Implicitly defined functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.8-C as a computation study unit: interpret curves defined by equations; identify when a relation locally acts as a function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      tags: ["C1", "C1.8", "computation", "C1.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.8-C: interpret curves defined by equations; identify when a relation locally acts as a function. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.8 Implicitly defined functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.8-C as a computation study unit: interpret curves defined by equations; identify when a relation locally acts as a function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      tags: ["C1", "C1.8", "computation", "C1.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000168",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.8-C: interpret curves defined by equations; identify when a relation locally acts as a function. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.8 Implicitly defined functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.8-C as a computation study unit: interpret curves defined by equations; identify when a relation locally acts as a function. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ],
      tags: ["C1", "C1.8", "computation", "C1.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.9-D: intuitive and formal continuity at a point and on a domain. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.9 Continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.9-D as a definition study unit: intuitive and formal continuity at a point and on a domain. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      tags: ["C1", "C1.9", "definition", "C1.9-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.9-D: intuitive and formal continuity at a point and on a domain. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C1.9 Continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.9-D as a definition study unit: intuitive and formal continuity at a point and on a domain. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      tags: ["C1", "C1.9", "definition", "C1.9-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.9-D: intuitive and formal continuity at a point and on a domain. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001683-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001683-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001683-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001683-3"]
      },
      hints: [
        "Use the definition role and the section C1.9 Continuous functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.9-D as a definition study unit: intuitive and formal continuity at a point and on a domain. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      tags: ["C1", "C1.9", "definition", "C1.9-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.9-D: intuitive and formal continuity at a point and on a domain. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.9 Continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.9-D as a definition study unit: intuitive and formal continuity at a point and on a domain. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      tags: ["C1", "C1.9", "definition", "C1.9-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000169",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.9-D: intuitive and formal continuity at a point and on a domain. Write the domain and critical points before manipulating the expression.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C1.9 Continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.9-D as a definition study unit: intuitive and formal continuity at a point and on a domain. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ],
      tags: ["C1", "C1.9", "definition", "C1.9-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.9-C: determine continuity of elementary and piecewise functions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.9 Continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.9-C as a computation study unit: determine continuity of elementary and piecewise functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      tags: ["C1", "C1.9", "computation", "C1.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C1.9-C: determine continuity of elementary and piecewise functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C1.9 Continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.9-C as a computation study unit: determine continuity of elementary and piecewise functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      tags: ["C1", "C1.9", "computation", "C1.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C1.9-C: determine continuity of elementary and piecewise functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001693-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001693-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001693-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001693-3"]
      },
      hints: [
        "Use the computation role and the section C1.9 Continuous functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.9-C as a computation study unit: determine continuity of elementary and piecewise functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      tags: ["C1", "C1.9", "computation", "C1.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.9-C: determine continuity of elementary and piecewise functions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.9 Continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.9-C as a computation study unit: determine continuity of elementary and piecewise functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      tags: ["C1", "C1.9", "computation", "C1.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000170",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C1.9-C: determine continuity of elementary and piecewise functions. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.9 Continuous functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.9-C as a computation study unit: determine continuity of elementary and piecewise functions. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ],
      tags: ["C1", "C1.9", "computation", "C1.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C1.10-A: Maple syntax for functions, inequalities, plotting, and symbolic manipulation. Write the domain and critical points before manipulating the expression.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C1.10 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.10-A as a application study unit: Maple syntax for functions, inequalities, plotting, and symbolic manipulation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ],
      tags: ["C1", "C1.10", "application", "C1.10-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C1.10-A: Maple syntax for functions, inequalities, plotting, and symbolic manipulation. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C1.10 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.10-A as a application study unit: Maple syntax for functions, inequalities, plotting, and symbolic manipulation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ],
      tags: ["C1", "C1.10", "application", "C1.10-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000171",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C1.10-A: Maple syntax for functions, inequalities, plotting, and symbolic manipulation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001703-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001703-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001703-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001703-3"]
      },
      hints: [
        "Use the application role and the section C1.10 Maple notes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.10-A as a application study unit: Maple syntax for functions, inequalities, plotting, and symbolic manipulation. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ],
      tags: ["C1", "C1.10", "application", "C1.10-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C1.P-Q: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple. Write the domain and critical points before manipulating the expression.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C1.P Problems for Chapter 1.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.P-Q as a computation study unit: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ],
      tags: ["C1", "C1.P", "computation", "C1.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C1.P-Q: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "11",
      validation: {
        kind: "numeric",
        expected: 11,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C1.P Problems for Chapter 1.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C1.P-Q as a computation study unit: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "11",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ],
      tags: ["C1", "C1.P", "computation", "C1.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000008",
      subTopicId: "00000003-0000-4000-8000-000000000172",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C1.P-Q: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001713-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Identify the domain, algebraic restrictions, signs, and elementary-function rules."
        },
        {
          id: "00000007-0000-4000-8000-000000001713-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001713-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001713-3"]
      },
      hints: [
        "Use the computation role and the section C1.P Problems for Chapter 1.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C1.P-Q as a computation study unit: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple. Start from $f:D\\to\\mathbb{R}$, apply the chapter method (Identify the domain, algebraic restrictions, signs, and elementary-function rules.), and avoid the common trap: Solving an inequality without checking interval signs.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ],
      tags: ["C1", "C1.P", "computation", "C1.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000008",
      title: "C1 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515",
        "00000007-0000-4000-8000-000000001521"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ],
      tags: ["C1", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000008",
      widgetKey: "function-inequality-refresher",
      title: "C1: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C1",
      topicId: "00000002-0000-4000-8000-000000000008",
      widgetKey: "maple-sandbox",
      title: "C1: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1",
          note: "C1"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000001511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001511",
      title: "C1.1-D answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001512",
      title: "C1.1-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001513",
      title: "C1.1-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001514",
      title: "C1.1-D answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001515",
      title: "C1.1-D answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001521",
      title: "C1.1-C answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001522",
      title: "C1.1-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001523",
      title: "C1.1-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001524",
      title: "C1.1-C answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001525",
      title: "C1.1-C answer help",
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
          sectionCode: "C1.1",
          note: "C1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001531",
      title: "C1.2-T answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001532",
      title: "C1.2-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001533",
      title: "C1.2-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001534",
      title: "C1.2-T answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001535",
      title: "C1.2-T answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001541",
      title: "C1.2-C answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001542",
      title: "C1.2-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001543",
      title: "C1.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001544",
      title: "C1.2-C answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001545",
      title: "C1.2-C answer help",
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
          sectionCode: "C1.2",
          note: "C1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001551",
      title: "C1.3-D answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001552",
      title: "C1.3-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001553",
      title: "C1.3-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001554",
      title: "C1.3-D answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001555",
      title: "C1.3-D answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001561",
      title: "C1.3-H answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001562",
      title: "C1.3-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001563",
      title: "C1.3-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001564",
      title: "C1.3-H answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001565",
      title: "C1.3-H answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001571",
      title: "C1.3-C answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001572",
      title: "C1.3-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001573",
      title: "C1.3-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001574",
      title: "C1.3-C answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001575",
      title: "C1.3-C answer help",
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
          sectionCode: "C1.3",
          note: "C1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001581",
      title: "C1.4-D answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001582",
      title: "C1.4-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001583",
      title: "C1.4-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001584",
      title: "C1.4-D answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001585",
      title: "C1.4-D answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001591",
      title: "C1.4-C answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001592",
      title: "C1.4-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001593",
      title: "C1.4-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001594",
      title: "C1.4-C answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001595",
      title: "C1.4-C answer help",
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
          sectionCode: "C1.4",
          note: "C1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001601",
      title: "C1.5-D answer help",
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
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001602",
      title: "C1.5-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001603",
      title: "C1.5-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001604",
      title: "C1.5-D answer help",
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
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001605",
      title: "C1.5-D answer help",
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
          sectionCode: "C1.5",
          note: "C1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001611",
      title: "C1.5-C answer help",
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
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001612",
      title: "C1.5-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001613",
      title: "C1.5-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001614",
      title: "C1.5-C answer help",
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
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001615",
      title: "C1.5-C answer help",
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
          sectionCode: "C1.5",
          note: "C1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001621",
      title: "C1.6-T answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001622",
      title: "C1.6-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001623",
      title: "C1.6-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001624",
      title: "C1.6-T answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001625",
      title: "C1.6-T answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001631",
      title: "C1.6-H answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001632",
      title: "C1.6-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001633",
      title: "C1.6-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001634",
      title: "C1.6-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001635",
      title: "C1.6-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001641",
      title: "C1.6-C answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001642",
      title: "C1.6-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001643",
      title: "C1.6-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001644",
      title: "C1.6-C answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001645",
      title: "C1.6-C answer help",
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
          sectionCode: "C1.6",
          note: "C1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001651",
      title: "C1.7-T answer help",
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
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001652",
      title: "C1.7-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001653",
      title: "C1.7-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001654",
      title: "C1.7-T answer help",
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
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001655",
      title: "C1.7-T answer help",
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
          sectionCode: "C1.7",
          note: "C1.7-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001661",
      title: "C1.8-D answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001662",
      title: "C1.8-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001663",
      title: "C1.8-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001664",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001664",
      title: "C1.8-D answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001665",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001665",
      title: "C1.8-D answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001671",
      title: "C1.8-C answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001672",
      title: "C1.8-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001673",
      title: "C1.8-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001674",
      title: "C1.8-C answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001675",
      title: "C1.8-C answer help",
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
          sectionCode: "C1.8",
          note: "C1.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001681",
      title: "C1.9-D answer help",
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
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001682",
      title: "C1.9-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001683",
      title: "C1.9-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001684",
      title: "C1.9-D answer help",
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
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001685",
      title: "C1.9-D answer help",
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
          sectionCode: "C1.9",
          note: "C1.9-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001691",
      title: "C1.9-C answer help",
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
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001692",
      title: "C1.9-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001693",
      title: "C1.9-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001694",
      title: "C1.9-C answer help",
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
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001695",
      title: "C1.9-C answer help",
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
          sectionCode: "C1.9",
          note: "C1.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001701",
      title: "C1.10-A answer help",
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
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001702",
      title: "C1.10-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001703",
      title: "C1.10-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.10",
          note: "C1.10-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001711",
      title: "C1.P-Q answer help",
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
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001712",
      title: "C1.P-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001713",
      title: "C1.P-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C1.P",
          note: "C1.P-Q"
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
    id: "00000008-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c1-boss",
    title: "C1 Boss Fight: Sets, Inequalities and Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000008",
    questionIds: [
      "00000007-0000-4000-8000-000000001511",
      "00000007-0000-4000-8000-000000001512",
      "00000007-0000-4000-8000-000000001513",
      "00000007-0000-4000-8000-000000001514",
      "00000007-0000-4000-8000-000000001515",
      "00000007-0000-4000-8000-000000001521",
      "00000007-0000-4000-8000-000000001522",
      "00000007-0000-4000-8000-000000001523",
      "00000007-0000-4000-8000-000000001524",
      "00000007-0000-4000-8000-000000001525"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000009"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C1",
        note: "C1"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C1.1-D#152",
      code: "C1.1-D",
      chapterCode: "C1",
      sectionCode: "C1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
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
        "00000007-0000-4000-8000-000000001511",
        "00000007-0000-4000-8000-000000001512",
        "00000007-0000-4000-8000-000000001513",
        "00000007-0000-4000-8000-000000001514",
        "00000007-0000-4000-8000-000000001515"
      ]
    },
    {
      leafKey: "C1.1-C#153",
      code: "C1.1-C",
      chapterCode: "C1",
      sectionCode: "C1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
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
        "00000007-0000-4000-8000-000000001521",
        "00000007-0000-4000-8000-000000001522",
        "00000007-0000-4000-8000-000000001523",
        "00000007-0000-4000-8000-000000001524",
        "00000007-0000-4000-8000-000000001525"
      ]
    },
    {
      leafKey: "C1.2-T#154",
      code: "C1.2-T",
      chapterCode: "C1",
      sectionCode: "C1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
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
        "00000007-0000-4000-8000-000000001531",
        "00000007-0000-4000-8000-000000001532",
        "00000007-0000-4000-8000-000000001533",
        "00000007-0000-4000-8000-000000001534",
        "00000007-0000-4000-8000-000000001535"
      ]
    },
    {
      leafKey: "C1.2-C#155",
      code: "C1.2-C",
      chapterCode: "C1",
      sectionCode: "C1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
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
        "00000007-0000-4000-8000-000000001541",
        "00000007-0000-4000-8000-000000001542",
        "00000007-0000-4000-8000-000000001543",
        "00000007-0000-4000-8000-000000001544",
        "00000007-0000-4000-8000-000000001545"
      ]
    },
    {
      leafKey: "C1.3-D#156",
      code: "C1.3-D",
      chapterCode: "C1",
      sectionCode: "C1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001554",
        "00000007-0000-4000-8000-000000001555"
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
        "00000007-0000-4000-8000-000000001551",
        "00000007-0000-4000-8000-000000001552",
        "00000007-0000-4000-8000-000000001553",
        "00000007-0000-4000-8000-000000001554",
        "00000007-0000-4000-8000-000000001555"
      ]
    },
    {
      leafKey: "C1.3-H#157",
      code: "C1.3-H",
      chapterCode: "C1",
      sectionCode: "C1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001564",
        "00000007-0000-4000-8000-000000001565"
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
        "00000007-0000-4000-8000-000000001561",
        "00000007-0000-4000-8000-000000001562",
        "00000007-0000-4000-8000-000000001563",
        "00000007-0000-4000-8000-000000001564",
        "00000007-0000-4000-8000-000000001565"
      ]
    },
    {
      leafKey: "C1.3-C#158",
      code: "C1.3-C",
      chapterCode: "C1",
      sectionCode: "C1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001574",
        "00000007-0000-4000-8000-000000001575"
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
        "00000007-0000-4000-8000-000000001571",
        "00000007-0000-4000-8000-000000001572",
        "00000007-0000-4000-8000-000000001573",
        "00000007-0000-4000-8000-000000001574",
        "00000007-0000-4000-8000-000000001575"
      ]
    },
    {
      leafKey: "C1.4-D#159",
      code: "C1.4-D",
      chapterCode: "C1",
      sectionCode: "C1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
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
        "00000007-0000-4000-8000-000000001581",
        "00000007-0000-4000-8000-000000001582",
        "00000007-0000-4000-8000-000000001583",
        "00000007-0000-4000-8000-000000001584",
        "00000007-0000-4000-8000-000000001585"
      ]
    },
    {
      leafKey: "C1.4-C#160",
      code: "C1.4-C",
      chapterCode: "C1",
      sectionCode: "C1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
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
        "00000007-0000-4000-8000-000000001591",
        "00000007-0000-4000-8000-000000001592",
        "00000007-0000-4000-8000-000000001593",
        "00000007-0000-4000-8000-000000001594",
        "00000007-0000-4000-8000-000000001595"
      ]
    },
    {
      leafKey: "C1.5-D#161",
      code: "C1.5-D",
      chapterCode: "C1",
      sectionCode: "C1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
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
        "00000007-0000-4000-8000-000000001601",
        "00000007-0000-4000-8000-000000001602",
        "00000007-0000-4000-8000-000000001603",
        "00000007-0000-4000-8000-000000001604",
        "00000007-0000-4000-8000-000000001605"
      ]
    },
    {
      leafKey: "C1.5-C#162",
      code: "C1.5-C",
      chapterCode: "C1",
      sectionCode: "C1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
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
        "00000007-0000-4000-8000-000000001611",
        "00000007-0000-4000-8000-000000001612",
        "00000007-0000-4000-8000-000000001613",
        "00000007-0000-4000-8000-000000001614",
        "00000007-0000-4000-8000-000000001615"
      ]
    },
    {
      leafKey: "C1.6-T#163",
      code: "C1.6-T",
      chapterCode: "C1",
      sectionCode: "C1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001624",
        "00000007-0000-4000-8000-000000001625"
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
        "00000007-0000-4000-8000-000000001621",
        "00000007-0000-4000-8000-000000001622",
        "00000007-0000-4000-8000-000000001623",
        "00000007-0000-4000-8000-000000001624",
        "00000007-0000-4000-8000-000000001625"
      ]
    },
    {
      leafKey: "C1.6-H#164",
      code: "C1.6-H",
      chapterCode: "C1",
      sectionCode: "C1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633",
        "00000007-0000-4000-8000-000000001634",
        "00000007-0000-4000-8000-000000001635"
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
        "00000007-0000-4000-8000-000000001631",
        "00000007-0000-4000-8000-000000001632",
        "00000007-0000-4000-8000-000000001633"
      ]
    },
    {
      leafKey: "C1.6-C#165",
      code: "C1.6-C",
      chapterCode: "C1",
      sectionCode: "C1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643",
        "00000007-0000-4000-8000-000000001644",
        "00000007-0000-4000-8000-000000001645"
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
        "00000007-0000-4000-8000-000000001641",
        "00000007-0000-4000-8000-000000001642",
        "00000007-0000-4000-8000-000000001643",
        "00000007-0000-4000-8000-000000001644",
        "00000007-0000-4000-8000-000000001645"
      ]
    },
    {
      leafKey: "C1.7-T#166",
      code: "C1.7-T",
      chapterCode: "C1",
      sectionCode: "C1.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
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
        "00000007-0000-4000-8000-000000001651",
        "00000007-0000-4000-8000-000000001652",
        "00000007-0000-4000-8000-000000001653",
        "00000007-0000-4000-8000-000000001654",
        "00000007-0000-4000-8000-000000001655"
      ]
    },
    {
      leafKey: "C1.8-D#167",
      code: "C1.8-D",
      chapterCode: "C1",
      sectionCode: "C1.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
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
        "00000007-0000-4000-8000-000000001661",
        "00000007-0000-4000-8000-000000001662",
        "00000007-0000-4000-8000-000000001663",
        "00000007-0000-4000-8000-000000001664",
        "00000007-0000-4000-8000-000000001665"
      ]
    },
    {
      leafKey: "C1.8-C#168",
      code: "C1.8-C",
      chapterCode: "C1",
      sectionCode: "C1.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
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
        "00000007-0000-4000-8000-000000001671",
        "00000007-0000-4000-8000-000000001672",
        "00000007-0000-4000-8000-000000001673",
        "00000007-0000-4000-8000-000000001674",
        "00000007-0000-4000-8000-000000001675"
      ]
    },
    {
      leafKey: "C1.9-D#169",
      code: "C1.9-D",
      chapterCode: "C1",
      sectionCode: "C1.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001684",
        "00000007-0000-4000-8000-000000001685"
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
        "00000007-0000-4000-8000-000000001681",
        "00000007-0000-4000-8000-000000001682",
        "00000007-0000-4000-8000-000000001683",
        "00000007-0000-4000-8000-000000001684",
        "00000007-0000-4000-8000-000000001685"
      ]
    },
    {
      leafKey: "C1.9-C#170",
      code: "C1.9-C",
      chapterCode: "C1",
      sectionCode: "C1.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001694",
        "00000007-0000-4000-8000-000000001695"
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
        "00000007-0000-4000-8000-000000001691",
        "00000007-0000-4000-8000-000000001692",
        "00000007-0000-4000-8000-000000001693",
        "00000007-0000-4000-8000-000000001694",
        "00000007-0000-4000-8000-000000001695"
      ]
    },
    {
      leafKey: "C1.10-A#171",
      code: "C1.10-A",
      chapterCode: "C1",
      sectionCode: "C1.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001701",
        "00000007-0000-4000-8000-000000001702",
        "00000007-0000-4000-8000-000000001703"
      ]
    },
    {
      leafKey: "C1.P-Q#172",
      code: "C1.P-Q",
      chapterCode: "C1",
      sectionCode: "C1.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001711",
        "00000007-0000-4000-8000-000000001712",
        "00000007-0000-4000-8000-000000001713"
      ]
    }
  ]
};
