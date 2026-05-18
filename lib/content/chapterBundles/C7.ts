import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000014",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C7",
    strand: "calculus",
    title: "Curve Sketching",
    order: 14,
    topicIds: ["00000002-0000-4000-8000-000000000014"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C7",
        note: "C7"
      }
    ],
    summary: "Full-course study track for Curve Sketching."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000014",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C7",
    strand: "calculus",
    course: "shared",
    title: "Curve Sketching",
    summary:
      "graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. checklist for sketching curves from a ...",
    order: 14,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000013"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000261",
      "00000003-0000-4000-8000-000000000262",
      "00000003-0000-4000-8000-000000000263",
      "00000003-0000-4000-8000-000000000264",
      "00000003-0000-4000-8000-000000000265",
      "00000003-0000-4000-8000-000000000266",
      "00000003-0000-4000-8000-000000000267",
      "00000003-0000-4000-8000-000000000268",
      "00000003-0000-4000-8000-000000000269",
      "00000003-0000-4000-8000-000000000270",
      "00000003-0000-4000-8000-000000000271",
      "00000003-0000-4000-8000-000000000272",
      "00000003-0000-4000-8000-000000000273",
      "00000003-0000-4000-8000-000000000274",
      "00000003-0000-4000-8000-000000000275",
      "00000003-0000-4000-8000-000000000276",
      "00000003-0000-4000-8000-000000000277",
      "00000003-0000-4000-8000-000000000278"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C7",
        note: "C7"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.1-T",
      title:
        "Topic: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concav...",
      order: 261,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.1 Cartesian curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.1-D",
      title: "Definitions: vertical/horizontal/oblique asymptote",
      order: 262,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.1 Cartesian curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.1-T",
      title: "Subtopic: checklist for sketching curves from a Cartesian equation",
      order: 263,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. checklist for sketching curves from a Cartesian equation. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.1 Cartesian curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.1-T",
      title: "Subtopic: oblique asymptotes and long-run linear behaviour",
      order: 264,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. oblique asymptotes and long-run linear behaviour. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.1 Cartesian curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.1-C",
      title: "Worked examples: sketch Cartesian curves from calculus data",
      order: 265,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sketch Cartesian curves from calculus data. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.1 Cartesian curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-D",
      title: "Definitions: parametric curve",
      order: 266,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. parametric curve; parameter; parametrisation of conics. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-T",
      title: "Subtopic: parametrisation of conic sections",
      order: 267,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. parametrisation of conic sections. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-T",
      title: "Subtopic: calculus and parametric curves",
      order: 268,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. calculus and parametric curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-H",
      title:
        "Theorem/proposition family: dy/dx and higher derivative relationships for parametric curves",
      order: 269,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002684",
        "00000007-0000-4000-8000-000000002685"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. dy/dx and higher derivative relationships for parametric curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-A",
      title: "Application: cycloid and curve of fastest descent context",
      order: 270,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693",
        "00000007-0000-4000-8000-000000002694",
        "00000007-0000-4000-8000-000000002695"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. cycloid and curve of fastest descent context. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.2-C",
      title: "Worked examples: sketch parametric curves",
      order: 271,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703",
        "00000007-0000-4000-8000-000000002704",
        "00000007-0000-4000-8000-000000002705"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.3-D",
      title: "Definitions: polar coordinates",
      order: 272,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002714",
        "00000007-0000-4000-8000-000000002715"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. polar coordinates; polar curve r=f(theta). Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.3 Polar curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.3-T",
      title: "Subtopic: basic sketches of polar curves",
      order: 273,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002724",
        "00000007-0000-4000-8000-000000002725"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. basic sketches of polar curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.3 Polar curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.3-T",
      title: "Subtopic: sketching polar curves using calculus",
      order: 274,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002734",
        "00000007-0000-4000-8000-000000002735"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. sketching polar curves using calculus. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.3 Polar curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.3-H",
      title:
        "Theorem/formula family: Cartesian-polar conversion and calculus features for polar curves",
      order: 275,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743",
        "00000007-0000-4000-8000-000000002744",
        "00000007-0000-4000-8000-000000002745"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. Cartesian-polar conversion and calculus features for polar curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.3 Polar curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.3-C",
      title: "Worked examples: sketch basic polar curves",
      order: 276,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002754",
        "00000007-0000-4000-8000-000000002755"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sketch basic polar curves; use calculus to analyze polar curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.3 Polar curves and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.4-A",
      title: "Application: Maple plotting for Cartesian, parametric, and polar curves",
      order: 277,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple plotting for Cartesian, parametric, and polar curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.4 Maple notes and is included as an exam-ready study unit for C7. Curve Sketching."
    },
    {
      id: "00000003-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      code: "C7.P-Q",
      title:
        "Practice categories: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordi...",
      order: 278,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.P Problems for Chapter 7 and is included as an exam-ready study unit for C7. Curve Sketching."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      inventoryCode: "C7.1-T",
      kind: "application",
      title: "C7.1-T Topic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.1 Cartesian curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      inventoryCode: "C7.1-D",
      kind: "definition",
      title: "C7.1-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.1 Cartesian curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      inventoryCode: "C7.1-T",
      kind: "application",
      title: "C7.1-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. checklist for sketching curves from a Cartesian equation. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.1 Cartesian curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      inventoryCode: "C7.1-T",
      kind: "definition",
      title: "C7.1-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. oblique asymptotes and long-run linear behaviour. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.1 Cartesian curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      inventoryCode: "C7.1-C",
      kind: "computation",
      title: "C7.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sketch Cartesian curves from calculus data. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.1 Cartesian curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      inventoryCode: "C7.2-D",
      kind: "definition",
      title: "C7.2-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. parametric curve; parameter; parametrisation of conics. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "parameter-gaussian-trainer",
      questionIds: [
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      inventoryCode: "C7.2-T",
      kind: "definition",
      title: "C7.2-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. parametrisation of conic sections. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      inventoryCode: "C7.2-T",
      kind: "application",
      title: "C7.2-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. calculus and parametric curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      inventoryCode: "C7.2-H",
      kind: "theorem",
      title: "C7.2-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. dy/dx and higher derivative relationships for parametric curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002684",
        "00000007-0000-4000-8000-000000002685"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      inventoryCode: "C7.2-A",
      kind: "application",
      title: "C7.2-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. cycloid and curve of fastest descent context. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693",
        "00000007-0000-4000-8000-000000002694",
        "00000007-0000-4000-8000-000000002695"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      inventoryCode: "C7.2-C",
      kind: "computation",
      title: "C7.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.2 Parametric curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "secant-tangent",
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703",
        "00000007-0000-4000-8000-000000002704",
        "00000007-0000-4000-8000-000000002705"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      inventoryCode: "C7.3-D",
      kind: "definition",
      title: "C7.3-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. polar coordinates; polar curve r=f(theta). Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.3 Polar curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002714",
        "00000007-0000-4000-8000-000000002715"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      inventoryCode: "C7.3-T",
      kind: "application",
      title: "C7.3-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. basic sketches of polar curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.3 Polar curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002724",
        "00000007-0000-4000-8000-000000002725"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      inventoryCode: "C7.3-T",
      kind: "application",
      title: "C7.3-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. sketching polar curves using calculus. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.3 Polar curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002734",
        "00000007-0000-4000-8000-000000002735"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      inventoryCode: "C7.3-H",
      kind: "theorem",
      title: "C7.3-H Theorem/formula family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. Cartesian-polar conversion and calculus features for polar curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.3 Polar curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743",
        "00000007-0000-4000-8000-000000002744",
        "00000007-0000-4000-8000-000000002745"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      inventoryCode: "C7.3-C",
      kind: "computation",
      title: "C7.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sketch basic polar curves; use calculus to analyze polar curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.3 Polar curves and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002754",
        "00000007-0000-4000-8000-000000002755"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      inventoryCode: "C7.4-A",
      kind: "application",
      title: "C7.4-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple plotting for Cartesian, parametric, and polar curves. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.4 Maple notes and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      inventoryCode: "C7.P-Q",
      kind: "computation",
      title: "C7.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple. Core method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch. Formal anchor: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Common trap: Sketching from a graph shape without derivative evidence. Exam move: Build a sign/feature table before drawing the curve. This lesson is tied to C7.P Problems for Chapter 7 and is included as an exam-ready study unit for C7. Curve Sketching.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      inventoryCode: "C7.1-T",
      title: "Worked example for C7.1-T",
      promptMarkdown:
        "Use the notes' topic material to handle: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes.",
      stepsMarkdown: [
        "Identify the item as a application task from C7.1 Cartesian curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      inventoryCode: "C7.1-D",
      title: "Worked example for C7.1-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features.",
      stepsMarkdown: [
        "Identify the item as a definition task from C7.1 Cartesian curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      inventoryCode: "C7.1-T",
      title: "Worked example for C7.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: checklist for sketching curves from a Cartesian equation.",
      stepsMarkdown: [
        "Identify the item as a application task from C7.1 Cartesian curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      inventoryCode: "C7.1-T",
      title: "Worked example for C7.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: oblique asymptotes and long-run linear behaviour.",
      stepsMarkdown: [
        "Identify the item as a definition task from C7.1 Cartesian curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      inventoryCode: "C7.1-C",
      title: "Worked example for C7.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: sketch Cartesian curves from calculus data.",
      stepsMarkdown: [
        "Identify the item as a computation task from C7.1 Cartesian curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      inventoryCode: "C7.2-D",
      title: "Worked example for C7.2-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: parametric curve; parameter; parametrisation of conics.",
      stepsMarkdown: [
        "Identify the item as a definition task from C7.2 Parametric curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      inventoryCode: "C7.2-T",
      title: "Worked example for C7.2-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: parametrisation of conic sections.",
      stepsMarkdown: [
        "Identify the item as a definition task from C7.2 Parametric curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      inventoryCode: "C7.2-T",
      title: "Worked example for C7.2-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: calculus and parametric curves.",
      stepsMarkdown: [
        "Identify the item as a application task from C7.2 Parametric curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      inventoryCode: "C7.2-H",
      title: "Worked example for C7.2-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: dy/dx and higher derivative relationships for parametric curves.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C7.2 Parametric curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      inventoryCode: "C7.2-A",
      title: "Worked example for C7.2-A",
      promptMarkdown:
        "Use the notes' application material to handle: cycloid and curve of fastest descent context.",
      stepsMarkdown: [
        "Identify the item as a application task from C7.2 Parametric curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      inventoryCode: "C7.2-C",
      title: "Worked example for C7.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids.",
      stepsMarkdown: [
        "Identify the item as a computation task from C7.2 Parametric curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      inventoryCode: "C7.3-D",
      title: "Worked example for C7.3-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: polar coordinates; polar curve r=f(theta).",
      stepsMarkdown: [
        "Identify the item as a definition task from C7.3 Polar curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      inventoryCode: "C7.3-T",
      title: "Worked example for C7.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: basic sketches of polar curves.",
      stepsMarkdown: [
        "Identify the item as a application task from C7.3 Polar curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      inventoryCode: "C7.3-T",
      title: "Worked example for C7.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: sketching polar curves using calculus.",
      stepsMarkdown: [
        "Identify the item as a application task from C7.3 Polar curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      inventoryCode: "C7.3-H",
      title: "Worked example for C7.3-H",
      promptMarkdown:
        "Use the notes' theorem/formula family material to handle: Cartesian-polar conversion and calculus features for polar curves.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C7.3 Polar curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      inventoryCode: "C7.3-C",
      title: "Worked example for C7.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: sketch basic polar curves; use calculus to analyze polar curves.",
      stepsMarkdown: [
        "Identify the item as a computation task from C7.3 Polar curves.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      inventoryCode: "C7.4-A",
      title: "Worked example for C7.4-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple plotting for Cartesian, parametric, and polar curves.",
      stepsMarkdown: [
        "Identify the item as a application task from C7.4 Maple notes.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      inventoryCode: "C7.P-Q",
      title: "Worked example for C7.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from C7.P Problems for Chapter 7.",
        "Write the formal anchor first: $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$.",
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Build a sign/feature table before drawing the curve."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      inventoryCode: "C7.1-T",
      title: "Practice set: C7.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      inventoryCode: "C7.1-D",
      title: "Practice set: C7.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      inventoryCode: "C7.1-T",
      title: "Practice set: C7.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      inventoryCode: "C7.1-T",
      title: "Practice set: C7.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      inventoryCode: "C7.1-C",
      title: "Practice set: C7.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000266",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      inventoryCode: "C7.2-D",
      title: "Practice set: C7.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000267",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      inventoryCode: "C7.2-T",
      title: "Practice set: C7.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000268",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      inventoryCode: "C7.2-T",
      title: "Practice set: C7.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000269",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      inventoryCode: "C7.2-H",
      title: "Practice set: C7.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002684",
        "00000007-0000-4000-8000-000000002685"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000270",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      inventoryCode: "C7.2-A",
      title: "Practice set: C7.2-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693",
        "00000007-0000-4000-8000-000000002694",
        "00000007-0000-4000-8000-000000002695"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      inventoryCode: "C7.2-C",
      title: "Practice set: C7.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703",
        "00000007-0000-4000-8000-000000002704",
        "00000007-0000-4000-8000-000000002705"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      inventoryCode: "C7.3-D",
      title: "Practice set: C7.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002714",
        "00000007-0000-4000-8000-000000002715"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      inventoryCode: "C7.3-T",
      title: "Practice set: C7.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002724",
        "00000007-0000-4000-8000-000000002725"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      inventoryCode: "C7.3-T",
      title: "Practice set: C7.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002734",
        "00000007-0000-4000-8000-000000002735"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      inventoryCode: "C7.3-H",
      title: "Practice set: C7.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743",
        "00000007-0000-4000-8000-000000002744",
        "00000007-0000-4000-8000-000000002745"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      inventoryCode: "C7.3-C",
      title: "Practice set: C7.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002754",
        "00000007-0000-4000-8000-000000002755"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      inventoryCode: "C7.4-A",
      title: "Practice set: C7.4-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000014",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      inventoryCode: "C7.P-Q",
      title: "Practice set: C7.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-T: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-T as a application study unit: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "application", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C7.1-T: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-T as a application study unit: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "application", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000261",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C7.1-T: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002603-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002603-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002603-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002603-3"]
      },
      hints: [
        "Use the application role and the section C7.1 Cartesian curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.1-T as a application study unit: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "application", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-D: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-D as a definition study unit: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      tags: ["C7", "C7.1", "definition", "C7.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.1-D: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-D as a definition study unit: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      tags: ["C7", "C7.1", "definition", "C7.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.1-D: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002613-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002613-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002613-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002613-3"]
      },
      hints: [
        "Use the definition role and the section C7.1 Cartesian curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.1-D as a definition study unit: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      tags: ["C7", "C7.1", "definition", "C7.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-D: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-D as a definition study unit: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      tags: ["C7", "C7.1", "definition", "C7.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000262",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-D: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-D as a definition study unit: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ],
      tags: ["C7", "C7.1", "definition", "C7.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-T: checklist for sketching curves from a Cartesian equation. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-T as a application study unit: checklist for sketching curves from a Cartesian equation. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "application", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.1-T: checklist for sketching curves from a Cartesian equation. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-T as a application study unit: checklist for sketching curves from a Cartesian equation. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "application", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.1-T: checklist for sketching curves from a Cartesian equation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002623-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002623-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002623-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002623-3"]
      },
      hints: [
        "Use the application role and the section C7.1 Cartesian curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.1-T as a application study unit: checklist for sketching curves from a Cartesian equation. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "application", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-T: checklist for sketching curves from a Cartesian equation. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-T as a application study unit: checklist for sketching curves from a Cartesian equation. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "application", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000263",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-T: checklist for sketching curves from a Cartesian equation. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-T as a application study unit: checklist for sketching curves from a Cartesian equation. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "application", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-T: oblique asymptotes and long-run linear behaviour. Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-T as a definition study unit: oblique asymptotes and long-run linear behaviour. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "definition", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C7.1-T: oblique asymptotes and long-run linear behaviour. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 14],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-T as a definition study unit: oblique asymptotes and long-run linear behaviour. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,14)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "definition", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.1-T: oblique asymptotes and long-run linear behaviour. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002633-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002633-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002633-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002633-3"]
      },
      hints: [
        "Use the definition role and the section C7.1 Cartesian curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.1-T as a definition study unit: oblique asymptotes and long-run linear behaviour. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "definition", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C7.1-T: oblique asymptotes and long-run linear behaviour. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 14],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-T as a definition study unit: oblique asymptotes and long-run linear behaviour. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,14)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "definition", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000264",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. C7.1-T: oblique asymptotes and long-run linear behaviour. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 14],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-T as a definition study unit: oblique asymptotes and long-run linear behaviour. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,14)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ],
      tags: ["C7", "C7.1", "definition", "C7.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-C: sketch Cartesian curves from calculus data. Build a sign/feature table before drawing the curve.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-C as a computation study unit: sketch Cartesian curves from calculus data. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      tags: ["C7", "C7.1", "computation", "C7.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.1-C: sketch Cartesian curves from calculus data. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-C as a computation study unit: sketch Cartesian curves from calculus data. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      tags: ["C7", "C7.1", "computation", "C7.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.1-C: sketch Cartesian curves from calculus data. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002643-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002643-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002643-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002643-3"]
      },
      hints: [
        "Use the computation role and the section C7.1 Cartesian curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.1-C as a computation study unit: sketch Cartesian curves from calculus data. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      tags: ["C7", "C7.1", "computation", "C7.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-C: sketch Cartesian curves from calculus data. Build a sign/feature table before drawing the curve.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-C as a computation study unit: sketch Cartesian curves from calculus data. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      tags: ["C7", "C7.1", "computation", "C7.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000265",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.1-C: sketch Cartesian curves from calculus data. Build a sign/feature table before drawing the curve.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C7.1 Cartesian curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.1-C as a computation study unit: sketch Cartesian curves from calculus data. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ],
      tags: ["C7", "C7.1", "computation", "C7.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-D: parametric curve; parameter; parametrisation of conics. Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-D as a definition study unit: parametric curve; parameter; parametrisation of conics. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      tags: ["C7", "C7.2", "definition", "C7.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.2-D: parametric curve; parameter; parametrisation of conics. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-D as a definition study unit: parametric curve; parameter; parametrisation of conics. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      tags: ["C7", "C7.2", "definition", "C7.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.2-D: parametric curve; parameter; parametrisation of conics. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002653-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002653-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002653-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002653-3"]
      },
      hints: [
        "Use the definition role and the section C7.2 Parametric curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.2-D as a definition study unit: parametric curve; parameter; parametrisation of conics. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      tags: ["C7", "C7.2", "definition", "C7.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-D: parametric curve; parameter; parametrisation of conics. Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-D as a definition study unit: parametric curve; parameter; parametrisation of conics. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      tags: ["C7", "C7.2", "definition", "C7.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000266",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-D: parametric curve; parameter; parametrisation of conics. Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-D as a definition study unit: parametric curve; parameter; parametrisation of conics. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ],
      tags: ["C7", "C7.2", "definition", "C7.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-T: parametrisation of conic sections. Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-T as a definition study unit: parametrisation of conic sections. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: ["C7", "C7.2", "definition", "C7.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C7.2-T: parametrisation of conic sections. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-T as a definition study unit: parametrisation of conic sections. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: ["C7", "C7.2", "definition", "C7.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000267",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C7.2-T: parametrisation of conic sections. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002663-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002663-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002663-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002663-3"]
      },
      hints: [
        "Use the definition role and the section C7.2 Parametric curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.2-T as a definition study unit: parametrisation of conic sections. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: ["C7", "C7.2", "definition", "C7.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-T: calculus and parametric curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-T as a application study unit: calculus and parametric curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: ["C7", "C7.2", "application", "C7.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.2-T: calculus and parametric curves. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-T as a application study unit: calculus and parametric curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: ["C7", "C7.2", "application", "C7.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.2-T: calculus and parametric curves. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002673-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002673-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002673-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002673-3"]
      },
      hints: [
        "Use the application role and the section C7.2 Parametric curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.2-T as a application study unit: calculus and parametric curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: ["C7", "C7.2", "application", "C7.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-T: calculus and parametric curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-T as a application study unit: calculus and parametric curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: ["C7", "C7.2", "application", "C7.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000268",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-T: calculus and parametric curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-T as a application study unit: calculus and parametric curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ],
      tags: ["C7", "C7.2", "application", "C7.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-H: dy/dx and higher derivative relationships for parametric curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-H as a theorem study unit: dy/dx and higher derivative relationships for parametric curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      tags: ["C7", "C7.2", "theorem", "C7.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.2-H: dy/dx and higher derivative relationships for parametric curves. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-H as a theorem study unit: dy/dx and higher derivative relationships for parametric curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      tags: ["C7", "C7.2", "theorem", "C7.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.2-H: dy/dx and higher derivative relationships for parametric curves. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002683-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002683-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002683-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002683-3"]
      },
      hints: [
        "Use the theorem role and the section C7.2 Parametric curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.2-H as a theorem study unit: dy/dx and higher derivative relationships for parametric curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      tags: ["C7", "C7.2", "theorem", "C7.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C7.2-H: dy/dx and higher derivative relationships for parametric curves. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000014032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-H as a theorem study unit: dy/dx and higher derivative relationships for parametric curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      tags: ["C7", "C7.2", "theorem", "C7.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000269",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C7.2-H: dy/dx and higher derivative relationships for parametric curves. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000014042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-H as a theorem study unit: dy/dx and higher derivative relationships for parametric curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ],
      tags: ["C7", "C7.2", "theorem", "C7.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-A: cycloid and curve of fastest descent context. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-A as a application study unit: cycloid and curve of fastest descent context. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      tags: ["C7", "C7.2", "application", "C7.2-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.2-A: cycloid and curve of fastest descent context. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-A as a application study unit: cycloid and curve of fastest descent context. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      tags: ["C7", "C7.2", "application", "C7.2-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.2-A: cycloid and curve of fastest descent context. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002693-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002693-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002693-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002693-3"]
      },
      hints: [
        "Use the application role and the section C7.2 Parametric curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.2-A as a application study unit: cycloid and curve of fastest descent context. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      tags: ["C7", "C7.2", "application", "C7.2-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-A: cycloid and curve of fastest descent context. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-A as a application study unit: cycloid and curve of fastest descent context. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      tags: ["C7", "C7.2", "application", "C7.2-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000270",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-A: cycloid and curve of fastest descent context. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-A as a application study unit: cycloid and curve of fastest descent context. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ],
      tags: ["C7", "C7.2", "application", "C7.2-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-C: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Build a sign/feature table before drawing the curve.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-C as a computation study unit: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      tags: ["C7", "C7.2", "computation", "C7.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.2-C: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-C as a computation study unit: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      tags: ["C7", "C7.2", "computation", "C7.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.2-C: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002703-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002703-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002703-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002703-3"]
      },
      hints: [
        "Use the computation role and the section C7.2 Parametric curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.2-C as a computation study unit: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      tags: ["C7", "C7.2", "computation", "C7.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002704",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-C: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Build a sign/feature table before drawing the curve.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-C as a computation study unit: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      tags: ["C7", "C7.2", "computation", "C7.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002705",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000271",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.2-C: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Build a sign/feature table before drawing the curve.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C7.2 Parametric curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.2-C as a computation study unit: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ],
      tags: ["C7", "C7.2", "computation", "C7.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-D: polar coordinates; polar curve r=f(theta). Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-D as a definition study unit: polar coordinates; polar curve r=f(theta). Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      tags: ["C7", "C7.3", "definition", "C7.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.3-D: polar coordinates; polar curve r=f(theta). Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-D as a definition study unit: polar coordinates; polar curve r=f(theta). Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      tags: ["C7", "C7.3", "definition", "C7.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.3-D: polar coordinates; polar curve r=f(theta). Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002713-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002713-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002713-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002713-3"]
      },
      hints: [
        "Use the definition role and the section C7.3 Polar curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.3-D as a definition study unit: polar coordinates; polar curve r=f(theta). Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      tags: ["C7", "C7.3", "definition", "C7.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-D: polar coordinates; polar curve r=f(theta). Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-D as a definition study unit: polar coordinates; polar curve r=f(theta). Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      tags: ["C7", "C7.3", "definition", "C7.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-D: polar coordinates; polar curve r=f(theta). Build a sign/feature table before drawing the curve.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\in\\mathbb{R}", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-D as a definition study unit: polar coordinates; polar curve r=f(theta). Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ],
      tags: ["C7", "C7.3", "definition", "C7.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-T: basic sketches of polar curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-T as a application study unit: basic sketches of polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: ["C7", "C7.3", "application", "C7.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.3-T: basic sketches of polar curves. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-T as a application study unit: basic sketches of polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: ["C7", "C7.3", "application", "C7.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.3-T: basic sketches of polar curves. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002723-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002723-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002723-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002723-3"]
      },
      hints: [
        "Use the application role and the section C7.3 Polar curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.3-T as a application study unit: basic sketches of polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: ["C7", "C7.3", "application", "C7.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-T: basic sketches of polar curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-T as a application study unit: basic sketches of polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: ["C7", "C7.3", "application", "C7.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-T: basic sketches of polar curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-T as a application study unit: basic sketches of polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: ["C7", "C7.3", "application", "C7.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-T: sketching polar curves using calculus. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-T as a application study unit: sketching polar curves using calculus. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: ["C7", "C7.3", "application", "C7.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.3-T: sketching polar curves using calculus. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-T as a application study unit: sketching polar curves using calculus. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: ["C7", "C7.3", "application", "C7.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.3-T: sketching polar curves using calculus. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002733-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002733-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002733-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002733-3"]
      },
      hints: [
        "Use the application role and the section C7.3 Polar curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.3-T as a application study unit: sketching polar curves using calculus. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: ["C7", "C7.3", "application", "C7.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-T: sketching polar curves using calculus. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-T as a application study unit: sketching polar curves using calculus. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: ["C7", "C7.3", "application", "C7.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-T: sketching polar curves using calculus. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-T as a application study unit: sketching polar curves using calculus. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ],
      tags: ["C7", "C7.3", "application", "C7.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-H: Cartesian-polar conversion and calculus features for polar curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["P\\Rightarrow Q", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-H as a theorem study unit: Cartesian-polar conversion and calculus features for polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      tags: ["C7", "C7.3", "theorem", "C7.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.3-H: Cartesian-polar conversion and calculus features for polar curves. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-H as a theorem study unit: Cartesian-polar conversion and calculus features for polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      tags: ["C7", "C7.3", "theorem", "C7.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.3-H: Cartesian-polar conversion and calculus features for polar curves. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002743-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002743-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002743-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002743-3"]
      },
      hints: [
        "Use the theorem role and the section C7.3 Polar curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.3-H as a theorem study unit: Cartesian-polar conversion and calculus features for polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      tags: ["C7", "C7.3", "theorem", "C7.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C7.3-H: Cartesian-polar conversion and calculus features for polar curves. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000014032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-H as a theorem study unit: Cartesian-polar conversion and calculus features for polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      tags: ["C7", "C7.3", "theorem", "C7.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C7.3-H: Cartesian-polar conversion and calculus features for polar curves. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000014042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-H as a theorem study unit: Cartesian-polar conversion and calculus features for polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ],
      tags: ["C7", "C7.3", "theorem", "C7.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-C: sketch basic polar curves; use calculus to analyze polar curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-C as a computation study unit: sketch basic polar curves; use calculus to analyze polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      tags: ["C7", "C7.3", "computation", "C7.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. C7.3-C: sketch basic polar curves; use calculus to analyze polar curves. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "16",
      validation: {
        kind: "numeric",
        expected: 16,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-C as a computation study unit: sketch basic polar curves; use calculus to analyze polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      tags: ["C7", "C7.3", "computation", "C7.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. C7.3-C: sketch basic polar curves; use calculus to analyze polar curves. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002753-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002753-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002753-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002753-3"]
      },
      hints: [
        "Use the computation role and the section C7.3 Polar curves.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.3-C as a computation study unit: sketch basic polar curves; use calculus to analyze polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      tags: ["C7", "C7.3", "computation", "C7.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-C: sketch basic polar curves; use calculus to analyze polar curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-C as a computation study unit: sketch basic polar curves; use calculus to analyze polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      tags: ["C7", "C7.3", "computation", "C7.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C7.3-C: sketch basic polar curves; use calculus to analyze polar curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C7.3 Polar curves.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.3-C as a computation study unit: sketch basic polar curves; use calculus to analyze polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ],
      tags: ["C7", "C7.3", "computation", "C7.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C7.4-A: Maple plotting for Cartesian, parametric, and polar curves. Build a sign/feature table before drawing the curve.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C7.4 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.4-A as a application study unit: Maple plotting for Cartesian, parametric, and polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ],
      tags: ["C7", "C7.4", "application", "C7.4-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C7.4-A: Maple plotting for Cartesian, parametric, and polar curves. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C7.4 Maple notes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.4-A as a application study unit: Maple plotting for Cartesian, parametric, and polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ],
      tags: ["C7", "C7.4", "application", "C7.4-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C7.4-A: Maple plotting for Cartesian, parametric, and polar curves. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002763-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002763-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002763-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002763-3"]
      },
      hints: [
        "Use the application role and the section C7.4 Maple notes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.4-A as a application study unit: Maple plotting for Cartesian, parametric, and polar curves. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ],
      tags: ["C7", "C7.4", "application", "C7.4-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. C7.P-Q: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple. Build a sign/feature table before drawing the curve.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C7.P Problems for Chapter 7.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.P-Q as a computation study unit: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ],
      tags: ["C7", "C7.P", "computation", "C7.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C7.P-Q: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "17",
      validation: {
        kind: "numeric",
        expected: 17,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C7.P Problems for Chapter 7.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C7.P-Q as a computation study unit: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "17",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ],
      tags: ["C7", "C7.P", "computation", "C7.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000014",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C7.P-Q: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002773-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch."
        },
        {
          id: "00000007-0000-4000-8000-000000002773-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002773-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002773-3"]
      },
      hints: [
        "Use the computation role and the section C7.P Problems for Chapter 7.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C7.P-Q as a computation study unit: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple. Start from $\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$, apply the chapter method (Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.), and avoid the common trap: Sketching from a graph shape without derivative evidence.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ],
      tags: ["C7", "C7.P", "computation", "C7.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
      title: "C7 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603",
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ],
      tags: ["C7", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "curve-sketching",
      title: "C7: Curve Sketching Lab",
      promptMarkdown:
        "Use the curve sketching lab to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "line-plane-explorer",
      title: "C7: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "parameter-gaussian-trainer",
      title: "C7: Parameter System and Gaussian Elimination Trainer",
      promptMarkdown:
        "Use the parameter system and gaussian elimination trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "secant-tangent",
      title: "C7: Secant to Tangent Explorer",
      promptMarkdown:
        "Use the secant to tangent explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C7",
      topicId: "00000002-0000-4000-8000-000000000014",
      widgetKey: "maple-sandbox",
      title: "C7: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7",
          note: "C7"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002601",
      title: "C7.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002602",
      title: "C7.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002603",
      title: "C7.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002611",
      title: "C7.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002612",
      title: "C7.1-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002613",
      title: "C7.1-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002614",
      title: "C7.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002615",
      title: "C7.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002621",
      title: "C7.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002622",
      title: "C7.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002623",
      title: "C7.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002624",
      title: "C7.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002625",
      title: "C7.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002631",
      title: "C7.1-T answer help",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002632",
      title: "C7.1-T answer help",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002633",
      title: "C7.1-T answer help",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002634",
      title: "C7.1-T answer help",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002635",
      title: "C7.1-T answer help",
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
          sectionCode: "C7.1",
          note: "C7.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002641",
      title: "C7.1-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002642",
      title: "C7.1-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002643",
      title: "C7.1-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002644",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002644",
      title: "C7.1-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002645",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002645",
      title: "C7.1-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.1",
          note: "C7.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002651",
      title: "C7.2-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002652",
      title: "C7.2-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002653",
      title: "C7.2-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002654",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002654",
      title: "C7.2-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002655",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002655",
      title: "C7.2-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002661",
      title: "C7.2-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002662",
      title: "C7.2-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002663",
      title: "C7.2-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002671",
      title: "C7.2-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002672",
      title: "C7.2-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002673",
      title: "C7.2-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002674",
      title: "C7.2-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002675",
      title: "C7.2-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002681",
      title: "C7.2-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002682",
      title: "C7.2-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002683",
      title: "C7.2-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002684",
      title: "C7.2-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002685",
      title: "C7.2-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002691",
      title: "C7.2-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002692",
      title: "C7.2-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002693",
      title: "C7.2-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002694",
      title: "C7.2-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002695",
      title: "C7.2-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002701",
      title: "C7.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002702",
      title: "C7.2-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002703",
      title: "C7.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002704",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002704",
      title: "C7.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002705",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002705",
      title: "C7.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.2",
          note: "C7.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002711",
      title: "C7.3-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002712",
      title: "C7.3-D answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002713",
      title: "C7.3-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002714",
      title: "C7.3-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002715",
      title: "C7.3-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002721",
      title: "C7.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002722",
      title: "C7.3-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002723",
      title: "C7.3-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002724",
      title: "C7.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002725",
      title: "C7.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002731",
      title: "C7.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002732",
      title: "C7.3-T answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002733",
      title: "C7.3-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002734",
      title: "C7.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002735",
      title: "C7.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002741",
      title: "C7.3-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002742",
      title: "C7.3-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002743",
      title: "C7.3-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002744",
      title: "C7.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002745",
      title: "C7.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002751",
      title: "C7.3-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002752",
      title: "C7.3-C answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002753",
      title: "C7.3-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002754",
      title: "C7.3-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002755",
      title: "C7.3-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.3",
          note: "C7.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002761",
      title: "C7.4-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002762",
      title: "C7.4-A answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002763",
      title: "C7.4-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.4",
          note: "C7.4-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002771",
      title: "C7.P-Q answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002772",
      title: "C7.P-Q answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002773",
      title: "C7.P-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C7.P",
          note: "C7.P-Q"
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
    id: "00000008-0000-4000-8000-000000000014",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c7-boss",
    title: "C7 Boss Fight: Curve Sketching",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000014",
    questionIds: [
      "00000007-0000-4000-8000-000000002601",
      "00000007-0000-4000-8000-000000002602",
      "00000007-0000-4000-8000-000000002603",
      "00000007-0000-4000-8000-000000002611",
      "00000007-0000-4000-8000-000000002612",
      "00000007-0000-4000-8000-000000002613",
      "00000007-0000-4000-8000-000000002614",
      "00000007-0000-4000-8000-000000002615",
      "00000007-0000-4000-8000-000000002621",
      "00000007-0000-4000-8000-000000002622"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000015"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C7",
        note: "C7"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C7.1-T#261",
      code: "C7.1-T",
      chapterCode: "C7",
      sectionCode: "C7.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "curve-sketching",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002601",
        "00000007-0000-4000-8000-000000002602",
        "00000007-0000-4000-8000-000000002603"
      ]
    },
    {
      leafKey: "C7.1-D#262",
      code: "C7.1-D",
      chapterCode: "C7",
      sectionCode: "C7.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615"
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
        "00000007-0000-4000-8000-000000002611",
        "00000007-0000-4000-8000-000000002612",
        "00000007-0000-4000-8000-000000002613",
        "00000007-0000-4000-8000-000000002614",
        "00000007-0000-4000-8000-000000002615"
      ]
    },
    {
      leafKey: "C7.1-T#263",
      code: "C7.1-T",
      chapterCode: "C7",
      sectionCode: "C7.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625"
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
        "00000007-0000-4000-8000-000000002621",
        "00000007-0000-4000-8000-000000002622",
        "00000007-0000-4000-8000-000000002623",
        "00000007-0000-4000-8000-000000002624",
        "00000007-0000-4000-8000-000000002625"
      ]
    },
    {
      leafKey: "C7.1-T#264",
      code: "C7.1-T",
      chapterCode: "C7",
      sectionCode: "C7.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002631",
        "00000007-0000-4000-8000-000000002632",
        "00000007-0000-4000-8000-000000002633",
        "00000007-0000-4000-8000-000000002634",
        "00000007-0000-4000-8000-000000002635"
      ]
    },
    {
      leafKey: "C7.1-C#265",
      code: "C7.1-C",
      chapterCode: "C7",
      sectionCode: "C7.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645"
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
        "00000007-0000-4000-8000-000000002641",
        "00000007-0000-4000-8000-000000002642",
        "00000007-0000-4000-8000-000000002643",
        "00000007-0000-4000-8000-000000002644",
        "00000007-0000-4000-8000-000000002645"
      ]
    },
    {
      leafKey: "C7.2-D#266",
      code: "C7.2-D",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002651",
        "00000007-0000-4000-8000-000000002652",
        "00000007-0000-4000-8000-000000002653",
        "00000007-0000-4000-8000-000000002654",
        "00000007-0000-4000-8000-000000002655"
      ]
    },
    {
      leafKey: "C7.2-T#267",
      code: "C7.2-T",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "curve-sketching",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002661",
        "00000007-0000-4000-8000-000000002662",
        "00000007-0000-4000-8000-000000002663"
      ]
    },
    {
      leafKey: "C7.2-T#268",
      code: "C7.2-T",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675"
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
        "00000007-0000-4000-8000-000000002671",
        "00000007-0000-4000-8000-000000002672",
        "00000007-0000-4000-8000-000000002673",
        "00000007-0000-4000-8000-000000002674",
        "00000007-0000-4000-8000-000000002675"
      ]
    },
    {
      leafKey: "C7.2-H#269",
      code: "C7.2-H",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683",
        "00000007-0000-4000-8000-000000002684",
        "00000007-0000-4000-8000-000000002685"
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
        "00000007-0000-4000-8000-000000002681",
        "00000007-0000-4000-8000-000000002682",
        "00000007-0000-4000-8000-000000002683"
      ]
    },
    {
      leafKey: "C7.2-A#270",
      code: "C7.2-A",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693",
        "00000007-0000-4000-8000-000000002694",
        "00000007-0000-4000-8000-000000002695"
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
        "00000007-0000-4000-8000-000000002691",
        "00000007-0000-4000-8000-000000002692",
        "00000007-0000-4000-8000-000000002693",
        "00000007-0000-4000-8000-000000002694",
        "00000007-0000-4000-8000-000000002695"
      ]
    },
    {
      leafKey: "C7.2-C#271",
      code: "C7.2-C",
      chapterCode: "C7",
      sectionCode: "C7.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703",
        "00000007-0000-4000-8000-000000002704",
        "00000007-0000-4000-8000-000000002705"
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
        "00000007-0000-4000-8000-000000002701",
        "00000007-0000-4000-8000-000000002702",
        "00000007-0000-4000-8000-000000002703",
        "00000007-0000-4000-8000-000000002704",
        "00000007-0000-4000-8000-000000002705"
      ]
    },
    {
      leafKey: "C7.3-D#272",
      code: "C7.3-D",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002714",
        "00000007-0000-4000-8000-000000002715"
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
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002714",
        "00000007-0000-4000-8000-000000002715"
      ]
    },
    {
      leafKey: "C7.3-T#273",
      code: "C7.3-T",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002724",
        "00000007-0000-4000-8000-000000002725"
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
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002724",
        "00000007-0000-4000-8000-000000002725"
      ]
    },
    {
      leafKey: "C7.3-T#274",
      code: "C7.3-T",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002734",
        "00000007-0000-4000-8000-000000002735"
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
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002734",
        "00000007-0000-4000-8000-000000002735"
      ]
    },
    {
      leafKey: "C7.3-H#275",
      code: "C7.3-H",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743",
        "00000007-0000-4000-8000-000000002744",
        "00000007-0000-4000-8000-000000002745"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "curve-sketching",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743"
      ]
    },
    {
      leafKey: "C7.3-C#276",
      code: "C7.3-C",
      chapterCode: "C7",
      sectionCode: "C7.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002754",
        "00000007-0000-4000-8000-000000002755"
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
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002754",
        "00000007-0000-4000-8000-000000002755"
      ]
    },
    {
      leafKey: "C7.4-A#277",
      code: "C7.4-A",
      chapterCode: "C7",
      sectionCode: "C7.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ]
    },
    {
      leafKey: "C7.P-Q#278",
      code: "C7.P-Q",
      chapterCode: "C7",
      sectionCode: "C7.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773"
      ]
    }
  ]
};
