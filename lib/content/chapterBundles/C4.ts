import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C4",
    strand: "calculus",
    title: "Differentiable Functions",
    order: 11,
    topicIds: ["00000002-0000-4000-8000-000000000011"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C4",
        note: "C4"
      }
    ],
    summary: "Full-course study track for Differentiable Functions."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C4",
    strand: "calculus",
    course: "shared",
    title: "Differentiable Functions",
    summary:
      "gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. compute derivatives from first principles; interpret tangent slopes. constant, power, sum, product, quotient, and cha...",
    order: 11,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000010"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000204",
      "00000003-0000-4000-8000-000000000205",
      "00000003-0000-4000-8000-000000000206",
      "00000003-0000-4000-8000-000000000207",
      "00000003-0000-4000-8000-000000000208",
      "00000003-0000-4000-8000-000000000209",
      "00000003-0000-4000-8000-000000000210",
      "00000003-0000-4000-8000-000000000211",
      "00000003-0000-4000-8000-000000000212",
      "00000003-0000-4000-8000-000000000213",
      "00000003-0000-4000-8000-000000000214",
      "00000003-0000-4000-8000-000000000215",
      "00000003-0000-4000-8000-000000000216",
      "00000003-0000-4000-8000-000000000217",
      "00000003-0000-4000-8000-000000000218",
      "00000003-0000-4000-8000-000000000219",
      "00000003-0000-4000-8000-000000000220",
      "00000003-0000-4000-8000-000000000221",
      "00000003-0000-4000-8000-000000000222"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C4",
        note: "C4"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.1-D",
      title: "Definitions: gradients of tangents and derivatives",
      order: 204,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.1 Tangents and derivatives and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.1-C",
      title: "Worked examples: compute derivatives from first principles",
      order: 205,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute derivatives from first principles; interpret tangent slopes. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.1 Tangents and derivatives and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.2-H",
      title:
        "Theorems/formula family: constant, power, sum, product, quotient, and chain rules",
      order: 206,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002054",
        "00000007-0000-4000-8000-000000002055"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. constant, power, sum, product, quotient, and chain rules. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.2 Rules for differentiation and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.2-C",
      title:
        "Worked examples: differentiate algebraic, trig, composite, product, and quotient expressions",
      order: 207,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. differentiate algebraic, trig, composite, product, and quotient expressions. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.2 Rules for differentiation and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.3-P",
      title: "Proof topic: proofs of results in Section 4",
      order: 208,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073"
      ],
      lessonMarkdown:
        "Track the logical structure: assumption, transformation, and conclusion. proofs of results in Section 4.2; derivations of rules from the derivative definition. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.3 Proofs of differentiation rules and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.3-H",
      title:
        "Theorem/proposition family: derivative of sin x from first principles and rational-power derivative rules whe...",
      order: 209,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. derivative of sin x from first principles and rational-power derivative rules where proved. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.3 Proofs of differentiation rules and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.4-T",
      title: "Topic: differentiating implicitly defined relations",
      order: 210,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. differentiating implicitly defined relations. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.4 Implicit differentiation and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.4-C",
      title: "Worked examples: find dy/dx from implicit equations",
      order: 211,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. find dy/dx from implicit equations; tangent lines to implicit curves. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.4 Implicit differentiation and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.5-H",
      title: "Theorem/corollary family: differentiability implies continuity",
      order: 212,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113",
        "00000007-0000-4000-8000-000000002114",
        "00000007-0000-4000-8000-000000002115"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.5 Differentiation, continuity and split functions and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.5-C",
      title:
        "Worked examples: test differentiability and continuity of piecewise/split functions",
      order: 213,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. test differentiability and continuity of piecewise/split functions. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.5 Differentiation, continuity and split functions and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.6-T",
      title: "Topic: derivatives and function approximation",
      order: 214,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133",
        "00000007-0000-4000-8000-000000002134",
        "00000007-0000-4000-8000-000000002135"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. derivatives and function approximation; linear approximation and local tangent-line approximation. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.6 Function approximation and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.6-C",
      title: "Worked examples: approximate function values using derivatives",
      order: 215,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143",
        "00000007-0000-4000-8000-000000002144",
        "00000007-0000-4000-8000-000000002145"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. approximate function values using derivatives. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.6 Function approximation and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000216",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.7-A",
      title:
        "Application: derivatives and rates of change, including related-rate style interpretations",
      order: 216,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002151",
        "00000007-0000-4000-8000-000000002152",
        "00000007-0000-4000-8000-000000002153",
        "00000007-0000-4000-8000-000000002154",
        "00000007-0000-4000-8000-000000002155"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. derivatives and rates of change, including related-rate style interpretations. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.7 Rates of change and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000217",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.7-C",
      title:
        "Worked examples: translate physical/geometric rate statements into derivative equations",
      order: 217,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002161",
        "00000007-0000-4000-8000-000000002162",
        "00000007-0000-4000-8000-000000002163",
        "00000007-0000-4000-8000-000000002164",
        "00000007-0000-4000-8000-000000002165"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. translate physical/geometric rate statements into derivative equations. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.7 Rates of change and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000218",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.8-D",
      title: "Definitions: local maximum, local minimum and stationary points",
      order: 218,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002171",
        "00000007-0000-4000-8000-000000002172",
        "00000007-0000-4000-8000-000000002173",
        "00000007-0000-4000-8000-000000002174",
        "00000007-0000-4000-8000-000000002175"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. local maximum, local minimum and stationary points; critical point where introduced. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.8 Stationary points and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000219",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.8-H",
      title:
        "Theorem/formula family: derivative-zero necessary condition for interior extrema",
      order: 219,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002181",
        "00000007-0000-4000-8000-000000002182",
        "00000007-0000-4000-8000-000000002183"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. derivative-zero necessary condition for interior extrema. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.8 Stationary points and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000220",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.8-C",
      title:
        "Worked examples: find and classify stationary points at an introductory level",
      order: 220,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002191",
        "00000007-0000-4000-8000-000000002192",
        "00000007-0000-4000-8000-000000002193",
        "00000007-0000-4000-8000-000000002194",
        "00000007-0000-4000-8000-000000002195"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. find and classify stationary points at an introductory level. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.8 Stationary points and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.9-A",
      title:
        "Application: Maple derivative syntax, implicit differentiation, and plotting derivatives",
      order: 221,
      contentType: "application",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002201",
        "00000007-0000-4000-8000-000000002202",
        "00000007-0000-4000-8000-000000002203"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple derivative syntax, implicit differentiation, and plotting derivatives. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.9 Maple notes and is included as an exam-ready study unit for C4. Differentiable Functions."
    },
    {
      id: "00000003-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C4.P-Q",
      title:
        "Practice categories: derivatives, rules, implicit differentiation, split functions, approximations, ra...",
      order: 222,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002211",
        "00000007-0000-4000-8000-000000002212",
        "00000007-0000-4000-8000-000000002213"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.P Problems for Chapter 4 and is included as an exam-ready study unit for C4. Differentiable Functions."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      inventoryCode: "C4.1-D",
      kind: "definition",
      title: "C4.1-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.1 Tangents and derivatives and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "limit-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      inventoryCode: "C4.1-C",
      kind: "computation",
      title: "C4.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute derivatives from first principles; interpret tangent slopes. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.1 Tangents and derivatives and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      inventoryCode: "C4.2-H",
      kind: "theorem",
      title: "C4.2-H Theorems/formula family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. constant, power, sum, product, quotient, and chain rules. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.2 Rules for differentiation and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002054",
        "00000007-0000-4000-8000-000000002055"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      inventoryCode: "C4.2-C",
      kind: "computation",
      title: "C4.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. differentiate algebraic, trig, composite, product, and quotient expressions. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.2 Rules for differentiation and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      inventoryCode: "C4.3-P",
      kind: "proof",
      title: "C4.3-P Proof topic",
      bodyMarkdown:
        "Track the logical structure: assumption, transformation, and conclusion. proofs of results in Section 4.2; derivations of rules from the derivative definition. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.3 Proofs of differentiation rules and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "\\therefore Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      inventoryCode: "C4.3-H",
      kind: "theorem",
      title: "C4.3-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. derivative of sin x from first principles and rational-power derivative rules where proved. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.3 Proofs of differentiation rules and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      inventoryCode: "C4.4-T",
      kind: "definition",
      title: "C4.4-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. differentiating implicitly defined relations. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.4 Implicit differentiation and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "implicit-differentiation",
      questionIds: [
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      inventoryCode: "C4.4-C",
      kind: "computation",
      title: "C4.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. find dy/dx from implicit equations; tangent lines to implicit curves. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.4 Implicit differentiation and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      inventoryCode: "C4.5-H",
      kind: "theorem",
      title: "C4.5-H Theorem/corollary family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.5 Differentiation, continuity and split functions and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113",
        "00000007-0000-4000-8000-000000002114",
        "00000007-0000-4000-8000-000000002115"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      inventoryCode: "C4.5-C",
      kind: "computation",
      title: "C4.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. test differentiability and continuity of piecewise/split functions. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.5 Differentiation, continuity and split functions and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      inventoryCode: "C4.6-T",
      kind: "definition",
      title: "C4.6-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. derivatives and function approximation; linear approximation and local tangent-line approximation. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.6 Function approximation and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133",
        "00000007-0000-4000-8000-000000002134",
        "00000007-0000-4000-8000-000000002135"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      inventoryCode: "C4.6-C",
      kind: "computation",
      title: "C4.6-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. approximate function values using derivatives. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.6 Function approximation and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143",
        "00000007-0000-4000-8000-000000002144",
        "00000007-0000-4000-8000-000000002145"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000216",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      inventoryCode: "C4.7-A",
      kind: "application",
      title: "C4.7-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. derivatives and rates of change, including related-rate style interpretations. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.7 Rates of change and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002151",
        "00000007-0000-4000-8000-000000002152",
        "00000007-0000-4000-8000-000000002153",
        "00000007-0000-4000-8000-000000002154",
        "00000007-0000-4000-8000-000000002155"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000217",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      inventoryCode: "C4.7-C",
      kind: "computation",
      title: "C4.7-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. translate physical/geometric rate statements into derivative equations. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.7 Rates of change and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002161",
        "00000007-0000-4000-8000-000000002162",
        "00000007-0000-4000-8000-000000002163",
        "00000007-0000-4000-8000-000000002164",
        "00000007-0000-4000-8000-000000002165"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000218",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      inventoryCode: "C4.8-D",
      kind: "definition",
      title: "C4.8-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. local maximum, local minimum and stationary points; critical point where introduced. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.8 Stationary points and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002171",
        "00000007-0000-4000-8000-000000002172",
        "00000007-0000-4000-8000-000000002173",
        "00000007-0000-4000-8000-000000002174",
        "00000007-0000-4000-8000-000000002175"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000219",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      inventoryCode: "C4.8-H",
      kind: "theorem",
      title: "C4.8-H Theorem/formula family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. derivative-zero necessary condition for interior extrema. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.8 Stationary points and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002181",
        "00000007-0000-4000-8000-000000002182",
        "00000007-0000-4000-8000-000000002183"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000220",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      inventoryCode: "C4.8-C",
      kind: "computation",
      title: "C4.8-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. find and classify stationary points at an introductory level. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.8 Stationary points and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "mvt-optimization",
      questionIds: [
        "00000007-0000-4000-8000-000000002191",
        "00000007-0000-4000-8000-000000002192",
        "00000007-0000-4000-8000-000000002193",
        "00000007-0000-4000-8000-000000002194",
        "00000007-0000-4000-8000-000000002195"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      inventoryCode: "C4.9-A",
      kind: "application",
      title: "C4.9-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple derivative syntax, implicit differentiation, and plotting derivatives. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.9 Maple notes and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002201",
        "00000007-0000-4000-8000-000000002202",
        "00000007-0000-4000-8000-000000002203"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      inventoryCode: "C4.P-Q",
      kind: "computation",
      title: "C4.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple. Core method: Choose the derivative rule, compute cleanly, and interpret the derivative in context. Formal anchor: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. Common trap: Differentiating a composite function without the chain rule. Exam move: State the rule and simplify before evaluating at a point. This lesson is tied to C4.P Problems for Chapter 4 and is included as an exam-ready study unit for C4. Differentiable Functions.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002211",
        "00000007-0000-4000-8000-000000002212",
        "00000007-0000-4000-8000-000000002213"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      inventoryCode: "C4.1-D",
      title: "Worked example for C4.1-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability.",
      stepsMarkdown: [
        "Identify the item as a definition task from C4.1 Tangents and derivatives.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      inventoryCode: "C4.1-C",
      title: "Worked example for C4.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: compute derivatives from first principles; interpret tangent slopes.",
      stepsMarkdown: [
        "Identify the item as a computation task from C4.1 Tangents and derivatives.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      inventoryCode: "C4.2-H",
      title: "Worked example for C4.2-H",
      promptMarkdown:
        "Use the notes' theorems/formula family material to handle: constant, power, sum, product, quotient, and chain rules.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C4.2 Rules for differentiation.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      inventoryCode: "C4.2-C",
      title: "Worked example for C4.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: differentiate algebraic, trig, composite, product, and quotient expressions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C4.2 Rules for differentiation.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      inventoryCode: "C4.3-P",
      title: "Worked example for C4.3-P",
      promptMarkdown:
        "Use the notes' proof topic material to handle: proofs of results in Section 4.2; derivations of rules from the derivative definition.",
      stepsMarkdown: [
        "Identify the item as a proof task from C4.3 Proofs of differentiation rules.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant proof, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      inventoryCode: "C4.3-H",
      title: "Worked example for C4.3-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: derivative of sin x from first principles and rational-power derivative rules where proved.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C4.3 Proofs of differentiation rules.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      inventoryCode: "C4.4-T",
      title: "Worked example for C4.4-T",
      promptMarkdown:
        "Use the notes' topic material to handle: differentiating implicitly defined relations.",
      stepsMarkdown: [
        "Identify the item as a definition task from C4.4 Implicit differentiation.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      inventoryCode: "C4.4-C",
      title: "Worked example for C4.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: find dy/dx from implicit equations; tangent lines to implicit curves.",
      stepsMarkdown: [
        "Identify the item as a computation task from C4.4 Implicit differentiation.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      inventoryCode: "C4.5-H",
      title: "Worked example for C4.5-H",
      promptMarkdown:
        "Use the notes' theorem/corollary family material to handle: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C4.5 Differentiation, continuity and split functions.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      inventoryCode: "C4.5-C",
      title: "Worked example for C4.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: test differentiability and continuity of piecewise/split functions.",
      stepsMarkdown: [
        "Identify the item as a computation task from C4.5 Differentiation, continuity and split functions.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      inventoryCode: "C4.6-T",
      title: "Worked example for C4.6-T",
      promptMarkdown:
        "Use the notes' topic material to handle: derivatives and function approximation; linear approximation and local tangent-line approximation.",
      stepsMarkdown: [
        "Identify the item as a definition task from C4.6 Function approximation.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      inventoryCode: "C4.6-C",
      title: "Worked example for C4.6-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: approximate function values using derivatives.",
      stepsMarkdown: [
        "Identify the item as a computation task from C4.6 Function approximation.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000216",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      inventoryCode: "C4.7-A",
      title: "Worked example for C4.7-A",
      promptMarkdown:
        "Use the notes' application material to handle: derivatives and rates of change, including related-rate style interpretations.",
      stepsMarkdown: [
        "Identify the item as a application task from C4.7 Rates of change.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000217",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      inventoryCode: "C4.7-C",
      title: "Worked example for C4.7-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: translate physical/geometric rate statements into derivative equations.",
      stepsMarkdown: [
        "Identify the item as a computation task from C4.7 Rates of change.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000218",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      inventoryCode: "C4.8-D",
      title: "Worked example for C4.8-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: local maximum, local minimum and stationary points; critical point where introduced.",
      stepsMarkdown: [
        "Identify the item as a definition task from C4.8 Stationary points.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000219",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      inventoryCode: "C4.8-H",
      title: "Worked example for C4.8-H",
      promptMarkdown:
        "Use the notes' theorem/formula family material to handle: derivative-zero necessary condition for interior extrema.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C4.8 Stationary points.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000220",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      inventoryCode: "C4.8-C",
      title: "Worked example for C4.8-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: find and classify stationary points at an introductory level.",
      stepsMarkdown: [
        "Identify the item as a computation task from C4.8 Stationary points.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      inventoryCode: "C4.9-A",
      title: "Worked example for C4.9-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple derivative syntax, implicit differentiation, and plotting derivatives.",
      stepsMarkdown: [
        "Identify the item as a application task from C4.9 Maple notes.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      inventoryCode: "C4.P-Q",
      title: "Worked example for C4.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from C4.P Problems for Chapter 4.",
        "Write the formal anchor first: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$.",
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the rule and simplify before evaluating at a point."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      inventoryCode: "C4.1-D",
      title: "Practice set: C4.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      inventoryCode: "C4.1-C",
      title: "Practice set: C4.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000206",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      inventoryCode: "C4.2-H",
      title: "Practice set: C4.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002054",
        "00000007-0000-4000-8000-000000002055"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000207",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      inventoryCode: "C4.2-C",
      title: "Practice set: C4.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000208",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      inventoryCode: "C4.3-P",
      title: "Practice set: C4.3-P",
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000209",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      inventoryCode: "C4.3-H",
      title: "Practice set: C4.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000210",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      inventoryCode: "C4.4-T",
      title: "Practice set: C4.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      inventoryCode: "C4.4-C",
      title: "Practice set: C4.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      inventoryCode: "C4.5-H",
      title: "Practice set: C4.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113",
        "00000007-0000-4000-8000-000000002114",
        "00000007-0000-4000-8000-000000002115"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      inventoryCode: "C4.5-C",
      title: "Practice set: C4.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      inventoryCode: "C4.6-T",
      title: "Practice set: C4.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133",
        "00000007-0000-4000-8000-000000002134",
        "00000007-0000-4000-8000-000000002135"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      inventoryCode: "C4.6-C",
      title: "Practice set: C4.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143",
        "00000007-0000-4000-8000-000000002144",
        "00000007-0000-4000-8000-000000002145"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000216",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      inventoryCode: "C4.7-A",
      title: "Practice set: C4.7-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002151",
        "00000007-0000-4000-8000-000000002152",
        "00000007-0000-4000-8000-000000002153",
        "00000007-0000-4000-8000-000000002154",
        "00000007-0000-4000-8000-000000002155"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000217",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      inventoryCode: "C4.7-C",
      title: "Practice set: C4.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002161",
        "00000007-0000-4000-8000-000000002162",
        "00000007-0000-4000-8000-000000002163",
        "00000007-0000-4000-8000-000000002164",
        "00000007-0000-4000-8000-000000002165"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000218",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      inventoryCode: "C4.8-D",
      title: "Practice set: C4.8-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002171",
        "00000007-0000-4000-8000-000000002172",
        "00000007-0000-4000-8000-000000002173",
        "00000007-0000-4000-8000-000000002174",
        "00000007-0000-4000-8000-000000002175"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000219",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      inventoryCode: "C4.8-H",
      title: "Practice set: C4.8-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002181",
        "00000007-0000-4000-8000-000000002182",
        "00000007-0000-4000-8000-000000002183"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000220",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      inventoryCode: "C4.8-C",
      title: "Practice set: C4.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002191",
        "00000007-0000-4000-8000-000000002192",
        "00000007-0000-4000-8000-000000002193",
        "00000007-0000-4000-8000-000000002194",
        "00000007-0000-4000-8000-000000002195"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      inventoryCode: "C4.9-A",
      title: "Practice set: C4.9-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002201",
        "00000007-0000-4000-8000-000000002202",
        "00000007-0000-4000-8000-000000002203"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      inventoryCode: "C4.P-Q",
      title: "Practice set: C4.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002211",
        "00000007-0000-4000-8000-000000002212",
        "00000007-0000-4000-8000-000000002213"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.1-D: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C4.1 Tangents and derivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.1-D as a definition study unit: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      tags: ["C4", "C4.1", "definition", "C4.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.1-D: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C4.1 Tangents and derivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.1-D as a definition study unit: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      tags: ["C4", "C4.1", "definition", "C4.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.1-D: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002033-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002033-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002033-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002033-3"]
      },
      hints: [
        "Use the definition role and the section C4.1 Tangents and derivatives.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.1-D as a definition study unit: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      tags: ["C4", "C4.1", "definition", "C4.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.1-D: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C4.1 Tangents and derivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.1-D as a definition study unit: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      tags: ["C4", "C4.1", "definition", "C4.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000204",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.1-D: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C4.1 Tangents and derivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.1-D as a definition study unit: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ],
      tags: ["C4", "C4.1", "definition", "C4.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.1-C: compute derivatives from first principles; interpret tangent slopes. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.1 Tangents and derivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.1-C as a computation study unit: compute derivatives from first principles; interpret tangent slopes. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      tags: ["C4", "C4.1", "computation", "C4.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.1-C: compute derivatives from first principles; interpret tangent slopes. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C4.1 Tangents and derivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.1-C as a computation study unit: compute derivatives from first principles; interpret tangent slopes. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      tags: ["C4", "C4.1", "computation", "C4.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.1-C: compute derivatives from first principles; interpret tangent slopes. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002043-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002043-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002043-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002043-3"]
      },
      hints: [
        "Use the computation role and the section C4.1 Tangents and derivatives.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.1-C as a computation study unit: compute derivatives from first principles; interpret tangent slopes. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      tags: ["C4", "C4.1", "computation", "C4.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.1-C: compute derivatives from first principles; interpret tangent slopes. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.1 Tangents and derivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.1-C as a computation study unit: compute derivatives from first principles; interpret tangent slopes. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      tags: ["C4", "C4.1", "computation", "C4.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000205",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.1-C: compute derivatives from first principles; interpret tangent slopes. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.1 Tangents and derivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.1-C as a computation study unit: compute derivatives from first principles; interpret tangent slopes. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ],
      tags: ["C4", "C4.1", "computation", "C4.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.2-H: constant, power, sum, product, quotient, and chain rules. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C4.2 Rules for differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.2-H as a theorem study unit: constant, power, sum, product, quotient, and chain rules. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      tags: ["C4", "C4.2", "theorem", "C4.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.2-H: constant, power, sum, product, quotient, and chain rules. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C4.2 Rules for differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.2-H as a theorem study unit: constant, power, sum, product, quotient, and chain rules. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      tags: ["C4", "C4.2", "theorem", "C4.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.2-H: constant, power, sum, product, quotient, and chain rules. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002053-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002053-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002053-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002053-3"]
      },
      hints: [
        "Use the theorem role and the section C4.2 Rules for differentiation.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.2-H as a theorem study unit: constant, power, sum, product, quotient, and chain rules. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      tags: ["C4", "C4.2", "theorem", "C4.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C4.2-H: constant, power, sum, product, quotient, and chain rules. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000011032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C4.2 Rules for differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.2-H as a theorem study unit: constant, power, sum, product, quotient, and chain rules. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      tags: ["C4", "C4.2", "theorem", "C4.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000206",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C4.2-H: constant, power, sum, product, quotient, and chain rules. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000011042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C4.2 Rules for differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.2-H as a theorem study unit: constant, power, sum, product, quotient, and chain rules. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ],
      tags: ["C4", "C4.2", "theorem", "C4.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.2-C: differentiate algebraic, trig, composite, product, and quotient expressions. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.2 Rules for differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.2-C as a computation study unit: differentiate algebraic, trig, composite, product, and quotient expressions. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      tags: ["C4", "C4.2", "computation", "C4.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.2-C: differentiate algebraic, trig, composite, product, and quotient expressions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C4.2 Rules for differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.2-C as a computation study unit: differentiate algebraic, trig, composite, product, and quotient expressions. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      tags: ["C4", "C4.2", "computation", "C4.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.2-C: differentiate algebraic, trig, composite, product, and quotient expressions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002063-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002063-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002063-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002063-3"]
      },
      hints: [
        "Use the computation role and the section C4.2 Rules for differentiation.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.2-C as a computation study unit: differentiate algebraic, trig, composite, product, and quotient expressions. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      tags: ["C4", "C4.2", "computation", "C4.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.2-C: differentiate algebraic, trig, composite, product, and quotient expressions. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.2 Rules for differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.2-C as a computation study unit: differentiate algebraic, trig, composite, product, and quotient expressions. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      tags: ["C4", "C4.2", "computation", "C4.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000207",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.2-C: differentiate algebraic, trig, composite, product, and quotient expressions. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.2 Rules for differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.2-C as a computation study unit: differentiate algebraic, trig, composite, product, and quotient expressions. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ],
      tags: ["C4", "C4.2", "computation", "C4.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C4.3-P: proofs of results in Section 4.2; derivations of rules from the derivative definition. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the proof role and the section C4.3 Proofs of differentiation rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.3-P as a proof study unit: proofs of results in Section 4.2; derivations of rules from the derivative definition. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      tags: ["C4", "C4.3", "proof", "C4.3-P", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C4.3-P: proofs of results in Section 4.2; derivations of rules from the derivative definition. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the proof role and the section C4.3 Proofs of differentiation rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.3-P as a proof study unit: proofs of results in Section 4.2; derivations of rules from the derivative definition. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      tags: ["C4", "C4.3", "proof", "C4.3-P", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000208",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C4.3-P: proofs of results in Section 4.2; derivations of rules from the derivative definition. Choose the statement that matches the notes and the exam move.",
      promptLatex: "\\therefore Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002073-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002073-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002073-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002073-3"]
      },
      hints: [
        "Use the proof role and the section C4.3 Proofs of differentiation rules.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.3-P as a proof study unit: proofs of results in Section 4.2; derivations of rules from the derivative definition. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ],
      tags: ["C4", "C4.3", "proof", "C4.3-P", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C4.3-H: derivative of sin x from first principles and rational-power derivative rules where proved. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C4.3 Proofs of differentiation rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.3-H as a theorem study unit: derivative of sin x from first principles and rational-power derivative rules where proved. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      tags: ["C4", "C4.3", "theorem", "C4.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C4.3-H: derivative of sin x from first principles and rational-power derivative rules where proved. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C4.3 Proofs of differentiation rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.3-H as a theorem study unit: derivative of sin x from first principles and rational-power derivative rules where proved. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      tags: ["C4", "C4.3", "theorem", "C4.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000209",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C4.3-H: derivative of sin x from first principles and rational-power derivative rules where proved. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002083-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002083-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002083-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002083-3"]
      },
      hints: [
        "Use the theorem role and the section C4.3 Proofs of differentiation rules.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.3-H as a theorem study unit: derivative of sin x from first principles and rational-power derivative rules where proved. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ],
      tags: ["C4", "C4.3", "theorem", "C4.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.4-T: differentiating implicitly defined relations. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C4.4 Implicit differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.4-T as a definition study unit: differentiating implicitly defined relations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      tags: ["C4", "C4.4", "definition", "C4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.4-T: differentiating implicitly defined relations. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C4.4 Implicit differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.4-T as a definition study unit: differentiating implicitly defined relations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      tags: ["C4", "C4.4", "definition", "C4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.4-T: differentiating implicitly defined relations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002093-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002093-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002093-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002093-3"]
      },
      hints: [
        "Use the definition role and the section C4.4 Implicit differentiation.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.4-T as a definition study unit: differentiating implicitly defined relations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      tags: ["C4", "C4.4", "definition", "C4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.4-T: differentiating implicitly defined relations. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C4.4 Implicit differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.4-T as a definition study unit: differentiating implicitly defined relations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      tags: ["C4", "C4.4", "definition", "C4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000210",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.4-T: differentiating implicitly defined relations. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C4.4 Implicit differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.4-T as a definition study unit: differentiating implicitly defined relations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ],
      tags: ["C4", "C4.4", "definition", "C4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.4-C: find dy/dx from implicit equations; tangent lines to implicit curves. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.4 Implicit differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.4-C as a computation study unit: find dy/dx from implicit equations; tangent lines to implicit curves. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      tags: ["C4", "C4.4", "computation", "C4.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C4.4-C: find dy/dx from implicit equations; tangent lines to implicit curves. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 11],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C4.4 Implicit differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.4-C as a computation study unit: find dy/dx from implicit equations; tangent lines to implicit curves. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      tags: ["C4", "C4.4", "computation", "C4.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.4-C: find dy/dx from implicit equations; tangent lines to implicit curves. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002103-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002103-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002103-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002103-3"]
      },
      hints: [
        "Use the computation role and the section C4.4 Implicit differentiation.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.4-C as a computation study unit: find dy/dx from implicit equations; tangent lines to implicit curves. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      tags: ["C4", "C4.4", "computation", "C4.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C4.4-C: find dy/dx from implicit equations; tangent lines to implicit curves. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 11],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C4.4 Implicit differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.4-C as a computation study unit: find dy/dx from implicit equations; tangent lines to implicit curves. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      tags: ["C4", "C4.4", "computation", "C4.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000211",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C4.4-C: find dy/dx from implicit equations; tangent lines to implicit curves. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 11],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C4.4 Implicit differentiation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.4-C as a computation study unit: find dy/dx from implicit equations; tangent lines to implicit curves. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ],
      tags: ["C4", "C4.4", "computation", "C4.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.5-H: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C4.5 Differentiation, continuity and split functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.5-H as a theorem study unit: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      tags: ["C4", "C4.5", "theorem", "C4.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C4.5-H: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 11],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C4.5 Differentiation, continuity and split functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.5-H as a theorem study unit: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      tags: ["C4", "C4.5", "theorem", "C4.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.5-H: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002113-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002113-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002113-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002113-3"]
      },
      hints: [
        "Use the theorem role and the section C4.5 Differentiation, continuity and split functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.5-H as a theorem study unit: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      tags: ["C4", "C4.5", "theorem", "C4.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C4.5-H: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000011032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C4.5 Differentiation, continuity and split functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.5-H as a theorem study unit: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      tags: ["C4", "C4.5", "theorem", "C4.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000212",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C4.5-H: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000011042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C4.5 Differentiation, continuity and split functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.5-H as a theorem study unit: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ],
      tags: ["C4", "C4.5", "theorem", "C4.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.5-C: test differentiability and continuity of piecewise/split functions. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.5 Differentiation, continuity and split functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.5-C as a computation study unit: test differentiability and continuity of piecewise/split functions. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      tags: ["C4", "C4.5", "computation", "C4.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.5-C: test differentiability and continuity of piecewise/split functions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C4.5 Differentiation, continuity and split functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.5-C as a computation study unit: test differentiability and continuity of piecewise/split functions. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      tags: ["C4", "C4.5", "computation", "C4.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.5-C: test differentiability and continuity of piecewise/split functions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002123-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002123-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002123-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002123-3"]
      },
      hints: [
        "Use the computation role and the section C4.5 Differentiation, continuity and split functions.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.5-C as a computation study unit: test differentiability and continuity of piecewise/split functions. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      tags: ["C4", "C4.5", "computation", "C4.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.5-C: test differentiability and continuity of piecewise/split functions. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.5 Differentiation, continuity and split functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.5-C as a computation study unit: test differentiability and continuity of piecewise/split functions. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      tags: ["C4", "C4.5", "computation", "C4.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000213",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.5-C: test differentiability and continuity of piecewise/split functions. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.5 Differentiation, continuity and split functions.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.5-C as a computation study unit: test differentiability and continuity of piecewise/split functions. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ],
      tags: ["C4", "C4.5", "computation", "C4.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.6-T: derivatives and function approximation; linear approximation and local tangent-line approximation. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C4.6 Function approximation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.6-T as a definition study unit: derivatives and function approximation; linear approximation and local tangent-line approximation. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      tags: ["C4", "C4.6", "definition", "C4.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C4.6-T: derivatives and function approximation; linear approximation and local tangent-line approximation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 11],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C4.6 Function approximation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.6-T as a definition study unit: derivatives and function approximation; linear approximation and local tangent-line approximation. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      tags: ["C4", "C4.6", "definition", "C4.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.6-T: derivatives and function approximation; linear approximation and local tangent-line approximation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002133-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002133-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002133-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002133-3"]
      },
      hints: [
        "Use the definition role and the section C4.6 Function approximation.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.6-T as a definition study unit: derivatives and function approximation; linear approximation and local tangent-line approximation. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      tags: ["C4", "C4.6", "definition", "C4.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C4.6-T: derivatives and function approximation; linear approximation and local tangent-line approximation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 11],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C4.6 Function approximation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.6-T as a definition study unit: derivatives and function approximation; linear approximation and local tangent-line approximation. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      tags: ["C4", "C4.6", "definition", "C4.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000214",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C4.6-T: derivatives and function approximation; linear approximation and local tangent-line approximation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 11],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C4.6 Function approximation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.6-T as a definition study unit: derivatives and function approximation; linear approximation and local tangent-line approximation. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,11)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ],
      tags: ["C4", "C4.6", "definition", "C4.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.6-C: approximate function values using derivatives. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.6 Function approximation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.6-C as a computation study unit: approximate function values using derivatives. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      tags: ["C4", "C4.6", "computation", "C4.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.6-C: approximate function values using derivatives. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C4.6 Function approximation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.6-C as a computation study unit: approximate function values using derivatives. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      tags: ["C4", "C4.6", "computation", "C4.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.6-C: approximate function values using derivatives. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002143-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002143-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002143-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002143-3"]
      },
      hints: [
        "Use the computation role and the section C4.6 Function approximation.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.6-C as a computation study unit: approximate function values using derivatives. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      tags: ["C4", "C4.6", "computation", "C4.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.6-C: approximate function values using derivatives. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.6 Function approximation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.6-C as a computation study unit: approximate function values using derivatives. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      tags: ["C4", "C4.6", "computation", "C4.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000215",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.6-C: approximate function values using derivatives. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.6 Function approximation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.6-C as a computation study unit: approximate function values using derivatives. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ],
      tags: ["C4", "C4.6", "computation", "C4.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.7-A: derivatives and rates of change, including related-rate style interpretations. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C4.7 Rates of change.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.7-A as a application study unit: derivatives and rates of change, including related-rate style interpretations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      tags: ["C4", "C4.7", "application", "C4.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.7-A: derivatives and rates of change, including related-rate style interpretations. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C4.7 Rates of change.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.7-A as a application study unit: derivatives and rates of change, including related-rate style interpretations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      tags: ["C4", "C4.7", "application", "C4.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.7-A: derivatives and rates of change, including related-rate style interpretations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002153-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002153-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002153-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002153-3"]
      },
      hints: [
        "Use the application role and the section C4.7 Rates of change.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.7-A as a application study unit: derivatives and rates of change, including related-rate style interpretations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      tags: ["C4", "C4.7", "application", "C4.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.7-A: derivatives and rates of change, including related-rate style interpretations. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C4.7 Rates of change.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.7-A as a application study unit: derivatives and rates of change, including related-rate style interpretations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      tags: ["C4", "C4.7", "application", "C4.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000216",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.7-A: derivatives and rates of change, including related-rate style interpretations. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C4.7 Rates of change.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.7-A as a application study unit: derivatives and rates of change, including related-rate style interpretations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ],
      tags: ["C4", "C4.7", "application", "C4.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.7-C: translate physical/geometric rate statements into derivative equations. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.7 Rates of change.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.7-C as a computation study unit: translate physical/geometric rate statements into derivative equations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      tags: ["C4", "C4.7", "computation", "C4.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.7-C: translate physical/geometric rate statements into derivative equations. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C4.7 Rates of change.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.7-C as a computation study unit: translate physical/geometric rate statements into derivative equations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      tags: ["C4", "C4.7", "computation", "C4.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.7-C: translate physical/geometric rate statements into derivative equations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002163-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002163-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002163-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002163-3"]
      },
      hints: [
        "Use the computation role and the section C4.7 Rates of change.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.7-C as a computation study unit: translate physical/geometric rate statements into derivative equations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      tags: ["C4", "C4.7", "computation", "C4.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.7-C: translate physical/geometric rate statements into derivative equations. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.7 Rates of change.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.7-C as a computation study unit: translate physical/geometric rate statements into derivative equations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      tags: ["C4", "C4.7", "computation", "C4.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000217",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.7-C: translate physical/geometric rate statements into derivative equations. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.7 Rates of change.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.7-C as a computation study unit: translate physical/geometric rate statements into derivative equations. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ],
      tags: ["C4", "C4.7", "computation", "C4.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.8-D: local maximum, local minimum and stationary points; critical point where introduced. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C4.8 Stationary points.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.8-D as a definition study unit: local maximum, local minimum and stationary points; critical point where introduced. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      tags: ["C4", "C4.8", "definition", "C4.8-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.8-D: local maximum, local minimum and stationary points; critical point where introduced. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C4.8 Stationary points.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.8-D as a definition study unit: local maximum, local minimum and stationary points; critical point where introduced. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      tags: ["C4", "C4.8", "definition", "C4.8-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.8-D: local maximum, local minimum and stationary points; critical point where introduced. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002173-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002173-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002173-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002173-3"]
      },
      hints: [
        "Use the definition role and the section C4.8 Stationary points.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.8-D as a definition study unit: local maximum, local minimum and stationary points; critical point where introduced. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      tags: ["C4", "C4.8", "definition", "C4.8-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.8-D: local maximum, local minimum and stationary points; critical point where introduced. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C4.8 Stationary points.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.8-D as a definition study unit: local maximum, local minimum and stationary points; critical point where introduced. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      tags: ["C4", "C4.8", "definition", "C4.8-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000218",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.8-D: local maximum, local minimum and stationary points; critical point where introduced. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C4.8 Stationary points.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.8-D as a definition study unit: local maximum, local minimum and stationary points; critical point where introduced. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ],
      tags: ["C4", "C4.8", "definition", "C4.8-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C4.8-H: derivative-zero necessary condition for interior extrema. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C4.8 Stationary points.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.8-H as a theorem study unit: derivative-zero necessary condition for interior extrema. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      tags: ["C4", "C4.8", "theorem", "C4.8-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C4.8-H: derivative-zero necessary condition for interior extrema. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C4.8 Stationary points.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.8-H as a theorem study unit: derivative-zero necessary condition for interior extrema. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      tags: ["C4", "C4.8", "theorem", "C4.8-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000219",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C4.8-H: derivative-zero necessary condition for interior extrema. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002183-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002183-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002183-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002183-3"]
      },
      hints: [
        "Use the theorem role and the section C4.8 Stationary points.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.8-H as a theorem study unit: derivative-zero necessary condition for interior extrema. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ],
      tags: ["C4", "C4.8", "theorem", "C4.8-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.8-C: find and classify stationary points at an introductory level. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.8 Stationary points.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.8-C as a computation study unit: find and classify stationary points at an introductory level. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      tags: ["C4", "C4.8", "computation", "C4.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C4.8-C: find and classify stationary points at an introductory level. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "13",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C4.8 Stationary points.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.8-C as a computation study unit: find and classify stationary points at an introductory level. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      tags: ["C4", "C4.8", "computation", "C4.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C4.8-C: find and classify stationary points at an introductory level. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002193-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002193-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002193-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002193-3"]
      },
      hints: [
        "Use the computation role and the section C4.8 Stationary points.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.8-C as a computation study unit: find and classify stationary points at an introductory level. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      tags: ["C4", "C4.8", "computation", "C4.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.8-C: find and classify stationary points at an introductory level. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.8 Stationary points.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.8-C as a computation study unit: find and classify stationary points at an introductory level. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      tags: ["C4", "C4.8", "computation", "C4.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000220",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C4.8-C: find and classify stationary points at an introductory level. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.8 Stationary points.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.8-C as a computation study unit: find and classify stationary points at an introductory level. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ],
      tags: ["C4", "C4.8", "computation", "C4.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C4.9-A: Maple derivative syntax, implicit differentiation, and plotting derivatives. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C4.9 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.9-A as a application study unit: Maple derivative syntax, implicit differentiation, and plotting derivatives. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ],
      tags: ["C4", "C4.9", "application", "C4.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C4.9-A: Maple derivative syntax, implicit differentiation, and plotting derivatives. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C4.9 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.9-A as a application study unit: Maple derivative syntax, implicit differentiation, and plotting derivatives. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ],
      tags: ["C4", "C4.9", "application", "C4.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000221",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C4.9-A: Maple derivative syntax, implicit differentiation, and plotting derivatives. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002203-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002203-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002203-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002203-3"]
      },
      hints: [
        "Use the application role and the section C4.9 Maple notes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.9-A as a application study unit: Maple derivative syntax, implicit differentiation, and plotting derivatives. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ],
      tags: ["C4", "C4.9", "application", "C4.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C4.P-Q: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple. State the rule and simplify before evaluating at a point.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C4.P Problems for Chapter 4.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.P-Q as a computation study unit: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ],
      tags: ["C4", "C4.P", "computation", "C4.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C4.P-Q: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C4.P Problems for Chapter 4.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C4.P-Q as a computation study unit: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ],
      tags: ["C4", "C4.P", "computation", "C4.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000222",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C4.P-Q: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002213-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose the derivative rule, compute cleanly, and interpret the derivative in context."
        },
        {
          id: "00000007-0000-4000-8000-000000002213-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002213-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002213-3"]
      },
      hints: [
        "Use the computation role and the section C4.P Problems for Chapter 4.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C4.P-Q as a computation study unit: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple. Start from $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, apply the chapter method (Choose the derivative rule, compute cleanly, and interpret the derivative in context.), and avoid the common trap: Differentiating a composite function without the chain rule.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ],
      tags: ["C4", "C4.P", "computation", "C4.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      title: "C4 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035",
        "00000007-0000-4000-8000-000000002041"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ],
      tags: ["C4", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "secant-tangent",
      title: "C4: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "implicit-differentiation",
      title: "C4: Implicit Differentiation Walk-through",
      promptMarkdown:
        "Use the implicit differentiation walk-through to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "limit-explorer",
      title: "C4: Limit Explorer",
      promptMarkdown:
        "Use the limit explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "proof-step-fill",
      title: "C4: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "function-inequality-refresher",
      title: "C4: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "line-plane-explorer",
      title: "C4: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "mvt-optimization",
      title: "C4: MVT and Optimisation Explorer",
      promptMarkdown:
        "Use the mvt and optimisation explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C4",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "maple-sandbox",
      title: "C4: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4",
          note: "C4"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002031",
      title: "C4.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002032",
      title: "C4.1-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002033",
      title: "C4.1-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002034",
      title: "C4.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002035",
      title: "C4.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002041",
      title: "C4.1-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002042",
      title: "C4.1-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002043",
      title: "C4.1-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002044",
      title: "C4.1-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002045",
      title: "C4.1-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.1",
          note: "C4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002051",
      title: "C4.2-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002052",
      title: "C4.2-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002053",
      title: "C4.2-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002054",
      title: "C4.2-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002055",
      title: "C4.2-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002061",
      title: "C4.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002062",
      title: "C4.2-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002063",
      title: "C4.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002064",
      title: "C4.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002065",
      title: "C4.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.2",
          note: "C4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002071",
      title: "C4.3-P answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002072",
      title: "C4.3-P answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002073",
      title: "C4.3-P answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002081",
      title: "C4.3-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002082",
      title: "C4.3-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002083",
      title: "C4.3-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.3",
          note: "C4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002091",
      title: "C4.4-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002092",
      title: "C4.4-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002093",
      title: "C4.4-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002094",
      title: "C4.4-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002095",
      title: "C4.4-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.4",
          note: "C4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002101",
      title: "C4.4-C answer help",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002102",
      title: "C4.4-C answer help",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002103",
      title: "C4.4-C answer help",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002104",
      title: "C4.4-C answer help",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002105",
      title: "C4.4-C answer help",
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
          sectionCode: "C4.4",
          note: "C4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002111",
      title: "C4.5-H answer help",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002112",
      title: "C4.5-H answer help",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002113",
      title: "C4.5-H answer help",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002114",
      title: "C4.5-H answer help",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002115",
      title: "C4.5-H answer help",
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
          sectionCode: "C4.5",
          note: "C4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002121",
      title: "C4.5-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002122",
      title: "C4.5-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002123",
      title: "C4.5-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002124",
      title: "C4.5-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002125",
      title: "C4.5-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.5",
          note: "C4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002131",
      title: "C4.6-T answer help",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002132",
      title: "C4.6-T answer help",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002133",
      title: "C4.6-T answer help",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002134",
      title: "C4.6-T answer help",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002135",
      title: "C4.6-T answer help",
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
          sectionCode: "C4.6",
          note: "C4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002141",
      title: "C4.6-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002142",
      title: "C4.6-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002143",
      title: "C4.6-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002144",
      title: "C4.6-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002145",
      title: "C4.6-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.6",
          note: "C4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002151",
      title: "C4.7-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002152",
      title: "C4.7-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002153",
      title: "C4.7-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002154",
      title: "C4.7-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002155",
      title: "C4.7-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002161",
      title: "C4.7-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002162",
      title: "C4.7-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002163",
      title: "C4.7-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002164",
      title: "C4.7-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002165",
      title: "C4.7-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.7",
          note: "C4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002171",
      title: "C4.8-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002172",
      title: "C4.8-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002173",
      title: "C4.8-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002174",
      title: "C4.8-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002175",
      title: "C4.8-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002181",
      title: "C4.8-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002182",
      title: "C4.8-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002183",
      title: "C4.8-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002191",
      title: "C4.8-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002192",
      title: "C4.8-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002193",
      title: "C4.8-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002194",
      title: "C4.8-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002195",
      title: "C4.8-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.8",
          note: "C4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002201",
      title: "C4.9-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002202",
      title: "C4.9-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002203",
      title: "C4.9-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.9",
          note: "C4.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002211",
      title: "C4.P-Q answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002212",
      title: "C4.P-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002213",
      title: "C4.P-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C4.P",
          note: "C4.P-Q"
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
    id: "00000008-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c4-boss",
    title: "C4 Boss Fight: Differentiable Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000011",
    questionIds: [
      "00000007-0000-4000-8000-000000002031",
      "00000007-0000-4000-8000-000000002032",
      "00000007-0000-4000-8000-000000002033",
      "00000007-0000-4000-8000-000000002034",
      "00000007-0000-4000-8000-000000002035",
      "00000007-0000-4000-8000-000000002041",
      "00000007-0000-4000-8000-000000002042",
      "00000007-0000-4000-8000-000000002043",
      "00000007-0000-4000-8000-000000002044",
      "00000007-0000-4000-8000-000000002045"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000012"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C4",
        note: "C4"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C4.1-D#204",
      code: "C4.1-D",
      chapterCode: "C4",
      sectionCode: "C4.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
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
        "00000007-0000-4000-8000-000000002031",
        "00000007-0000-4000-8000-000000002032",
        "00000007-0000-4000-8000-000000002033",
        "00000007-0000-4000-8000-000000002034",
        "00000007-0000-4000-8000-000000002035"
      ]
    },
    {
      leafKey: "C4.1-C#205",
      code: "C4.1-C",
      chapterCode: "C4",
      sectionCode: "C4.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045"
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
        "00000007-0000-4000-8000-000000002041",
        "00000007-0000-4000-8000-000000002042",
        "00000007-0000-4000-8000-000000002043",
        "00000007-0000-4000-8000-000000002044",
        "00000007-0000-4000-8000-000000002045"
      ]
    },
    {
      leafKey: "C4.2-H#206",
      code: "C4.2-H",
      chapterCode: "C4",
      sectionCode: "C4.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053",
        "00000007-0000-4000-8000-000000002054",
        "00000007-0000-4000-8000-000000002055"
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
        "00000007-0000-4000-8000-000000002051",
        "00000007-0000-4000-8000-000000002052",
        "00000007-0000-4000-8000-000000002053"
      ]
    },
    {
      leafKey: "C4.2-C#207",
      code: "C4.2-C",
      chapterCode: "C4",
      sectionCode: "C4.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065"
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
        "00000007-0000-4000-8000-000000002061",
        "00000007-0000-4000-8000-000000002062",
        "00000007-0000-4000-8000-000000002063",
        "00000007-0000-4000-8000-000000002064",
        "00000007-0000-4000-8000-000000002065"
      ]
    },
    {
      leafKey: "C4.3-P#208",
      code: "C4.3-P",
      chapterCode: "C4",
      sectionCode: "C4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002071",
        "00000007-0000-4000-8000-000000002072",
        "00000007-0000-4000-8000-000000002073"
      ]
    },
    {
      leafKey: "C4.3-H#209",
      code: "C4.3-H",
      chapterCode: "C4",
      sectionCode: "C4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002081",
        "00000007-0000-4000-8000-000000002082",
        "00000007-0000-4000-8000-000000002083"
      ]
    },
    {
      leafKey: "C4.4-T#210",
      code: "C4.4-T",
      chapterCode: "C4",
      sectionCode: "C4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "implicit-differentiation",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002091",
        "00000007-0000-4000-8000-000000002092",
        "00000007-0000-4000-8000-000000002093",
        "00000007-0000-4000-8000-000000002094",
        "00000007-0000-4000-8000-000000002095"
      ]
    },
    {
      leafKey: "C4.4-C#211",
      code: "C4.4-C",
      chapterCode: "C4",
      sectionCode: "C4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002101",
        "00000007-0000-4000-8000-000000002102",
        "00000007-0000-4000-8000-000000002103",
        "00000007-0000-4000-8000-000000002104",
        "00000007-0000-4000-8000-000000002105"
      ]
    },
    {
      leafKey: "C4.5-H#212",
      code: "C4.5-H",
      chapterCode: "C4",
      sectionCode: "C4.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113",
        "00000007-0000-4000-8000-000000002114",
        "00000007-0000-4000-8000-000000002115"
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
        "00000007-0000-4000-8000-000000002111",
        "00000007-0000-4000-8000-000000002112",
        "00000007-0000-4000-8000-000000002113"
      ]
    },
    {
      leafKey: "C4.5-C#213",
      code: "C4.5-C",
      chapterCode: "C4",
      sectionCode: "C4.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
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
        "00000007-0000-4000-8000-000000002121",
        "00000007-0000-4000-8000-000000002122",
        "00000007-0000-4000-8000-000000002123",
        "00000007-0000-4000-8000-000000002124",
        "00000007-0000-4000-8000-000000002125"
      ]
    },
    {
      leafKey: "C4.6-T#214",
      code: "C4.6-T",
      chapterCode: "C4",
      sectionCode: "C4.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133",
        "00000007-0000-4000-8000-000000002134",
        "00000007-0000-4000-8000-000000002135"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002131",
        "00000007-0000-4000-8000-000000002132",
        "00000007-0000-4000-8000-000000002133",
        "00000007-0000-4000-8000-000000002134",
        "00000007-0000-4000-8000-000000002135"
      ]
    },
    {
      leafKey: "C4.6-C#215",
      code: "C4.6-C",
      chapterCode: "C4",
      sectionCode: "C4.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143",
        "00000007-0000-4000-8000-000000002144",
        "00000007-0000-4000-8000-000000002145"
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
        "00000007-0000-4000-8000-000000002141",
        "00000007-0000-4000-8000-000000002142",
        "00000007-0000-4000-8000-000000002143",
        "00000007-0000-4000-8000-000000002144",
        "00000007-0000-4000-8000-000000002145"
      ]
    },
    {
      leafKey: "C4.7-A#216",
      code: "C4.7-A",
      chapterCode: "C4",
      sectionCode: "C4.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002151",
        "00000007-0000-4000-8000-000000002152",
        "00000007-0000-4000-8000-000000002153",
        "00000007-0000-4000-8000-000000002154",
        "00000007-0000-4000-8000-000000002155"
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
        "00000007-0000-4000-8000-000000002151",
        "00000007-0000-4000-8000-000000002152",
        "00000007-0000-4000-8000-000000002153",
        "00000007-0000-4000-8000-000000002154",
        "00000007-0000-4000-8000-000000002155"
      ]
    },
    {
      leafKey: "C4.7-C#217",
      code: "C4.7-C",
      chapterCode: "C4",
      sectionCode: "C4.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002161",
        "00000007-0000-4000-8000-000000002162",
        "00000007-0000-4000-8000-000000002163",
        "00000007-0000-4000-8000-000000002164",
        "00000007-0000-4000-8000-000000002165"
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
        "00000007-0000-4000-8000-000000002161",
        "00000007-0000-4000-8000-000000002162",
        "00000007-0000-4000-8000-000000002163",
        "00000007-0000-4000-8000-000000002164",
        "00000007-0000-4000-8000-000000002165"
      ]
    },
    {
      leafKey: "C4.8-D#218",
      code: "C4.8-D",
      chapterCode: "C4",
      sectionCode: "C4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002171",
        "00000007-0000-4000-8000-000000002172",
        "00000007-0000-4000-8000-000000002173",
        "00000007-0000-4000-8000-000000002174",
        "00000007-0000-4000-8000-000000002175"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002171",
        "00000007-0000-4000-8000-000000002172",
        "00000007-0000-4000-8000-000000002173",
        "00000007-0000-4000-8000-000000002174",
        "00000007-0000-4000-8000-000000002175"
      ]
    },
    {
      leafKey: "C4.8-H#219",
      code: "C4.8-H",
      chapterCode: "C4",
      sectionCode: "C4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002181",
        "00000007-0000-4000-8000-000000002182",
        "00000007-0000-4000-8000-000000002183"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002181",
        "00000007-0000-4000-8000-000000002182",
        "00000007-0000-4000-8000-000000002183"
      ]
    },
    {
      leafKey: "C4.8-C#220",
      code: "C4.8-C",
      chapterCode: "C4",
      sectionCode: "C4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002191",
        "00000007-0000-4000-8000-000000002192",
        "00000007-0000-4000-8000-000000002193",
        "00000007-0000-4000-8000-000000002194",
        "00000007-0000-4000-8000-000000002195"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002191",
        "00000007-0000-4000-8000-000000002192",
        "00000007-0000-4000-8000-000000002193",
        "00000007-0000-4000-8000-000000002194",
        "00000007-0000-4000-8000-000000002195"
      ]
    },
    {
      leafKey: "C4.9-A#221",
      code: "C4.9-A",
      chapterCode: "C4",
      sectionCode: "C4.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002201",
        "00000007-0000-4000-8000-000000002202",
        "00000007-0000-4000-8000-000000002203"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002201",
        "00000007-0000-4000-8000-000000002202",
        "00000007-0000-4000-8000-000000002203"
      ]
    },
    {
      leafKey: "C4.P-Q#222",
      code: "C4.P-Q",
      chapterCode: "C4",
      sectionCode: "C4.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002211",
        "00000007-0000-4000-8000-000000002212",
        "00000007-0000-4000-8000-000000002213"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002211",
        "00000007-0000-4000-8000-000000002212",
        "00000007-0000-4000-8000-000000002213"
      ]
    }
  ]
};
