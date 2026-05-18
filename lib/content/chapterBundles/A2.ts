import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000003",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A2",
    strand: "algebra",
    title: "Vector Geometry",
    order: 3,
    topicIds: ["00000002-0000-4000-8000-000000000003"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A2",
        note: "A2"
      }
    ],
    summary: "Full-course study track for Vector Geometry."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000003",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A2",
    strand: "algebra",
    course: "shared",
    title: "Vector Geometry",
    summary:
      "vector norm as length in R^n and geometric distance. compute vector lengths; interpret length geometrically. dot product definition, arithmetic properties, and angle interpretation.",
    order: 3,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000002"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000037",
      "00000003-0000-4000-8000-000000000038",
      "00000003-0000-4000-8000-000000000039",
      "00000003-0000-4000-8000-000000000040",
      "00000003-0000-4000-8000-000000000041",
      "00000003-0000-4000-8000-000000000042",
      "00000003-0000-4000-8000-000000000043",
      "00000003-0000-4000-8000-000000000044",
      "00000003-0000-4000-8000-000000000045",
      "00000003-0000-4000-8000-000000000046",
      "00000003-0000-4000-8000-000000000047",
      "00000003-0000-4000-8000-000000000048",
      "00000003-0000-4000-8000-000000000049",
      "00000003-0000-4000-8000-000000000050",
      "00000003-0000-4000-8000-000000000051",
      "00000003-0000-4000-8000-000000000052",
      "00000003-0000-4000-8000-000000000053",
      "00000003-0000-4000-8000-000000000054",
      "00000003-0000-4000-8000-000000000055",
      "00000003-0000-4000-8000-000000000056",
      "00000003-0000-4000-8000-000000000057",
      "00000003-0000-4000-8000-000000000058",
      "00000003-0000-4000-8000-000000000059",
      "00000003-0000-4000-8000-000000000060",
      "00000003-0000-4000-8000-000000000061",
      "00000003-0000-4000-8000-000000000062",
      "00000003-0000-4000-8000-000000000063",
      "00000003-0000-4000-8000-000000000064",
      "00000003-0000-4000-8000-000000000065",
      "00000003-0000-4000-8000-000000000066",
      "00000003-0000-4000-8000-000000000067"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A2",
        note: "A2"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.1-T",
      title: "Topic: vector norm as length in R^n and geometric distance",
      order: 37,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. vector norm as length in R^n and geometric distance. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.1 Lengths and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.1-C",
      title: "Worked examples: compute vector lengths",
      order: 38,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute vector lengths; interpret length geometrically. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.1 Lengths and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.2-T",
      title:
        "Topic: dot product definition, arithmetic properties, and angle interpretation",
      order: 39,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000384",
        "00000007-0000-4000-8000-000000000385"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. dot product definition, arithmetic properties, and angle interpretation. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.2 The dot product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.2-D",
      title: "Definitions: dot product of two vectors in R^n",
      order: 40,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. dot product of two vectors in R^n; angle between non-zero vectors. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.2 The dot product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.2-H",
      title: "Theorem/proposition family: dot product arithmetic laws",
      order: 41,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404",
        "00000007-0000-4000-8000-000000000405"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.2 The dot product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.2-C",
      title: "Worked examples: calculate dot products",
      order: 42,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. calculate dot products; use dot product to find angles; verify dot product identities. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.2 The dot product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-T",
      title:
        "Topic: orthogonal vectors, projections, resolving components, and distances to lines",
      order: 43,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424",
        "00000007-0000-4000-8000-000000000425"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. orthogonal vectors, projections, resolving components, and distances to lines. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-T",
      title:
        "Subtopic: applications of the dot product to orthogonality and projection",
      order: 44,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434",
        "00000007-0000-4000-8000-000000000435"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. applications of the dot product to orthogonality and projection. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-T",
      title: "Subtopic: orthogonality of vectors and basis-vector orthogonality",
      order: 45,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443",
        "00000007-0000-4000-8000-000000000444",
        "00000007-0000-4000-8000-000000000445"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. orthogonality of vectors and basis-vector orthogonality. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-T",
      title:
        "Subtopic: distance between a point and a line in R^3 via perpendicular components",
      order: 46,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454",
        "00000007-0000-4000-8000-000000000455"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. distance between a point and a line in R^3 via perpendicular components. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-D",
      title: "Definitions: orthogonality",
      order: 47,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. orthogonality; scalar projection; vector projection; point-line distance in R^3. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-H",
      title:
        "Theorem/proposition family: projection uniqueness as the vector parallel to b whose residual is orthogonal to b",
      order: 48,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. projection uniqueness as the vector parallel to b whose residual is orthogonal to b. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.3-C",
      title: "Worked examples: test orthogonality",
      order: 49,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-T",
      title:
        "Topic: cross product definition, properties, orientation, and geometric meaning",
      order: 50,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494",
        "00000007-0000-4000-8000-000000000495"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. cross product definition, properties, orientation, and geometric meaning. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-T",
      title: "Subtopic: arithmetic properties of the cross product",
      order: 51,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. arithmetic properties of the cross product. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-T",
      title:
        "Subtopic: geometric interpretation of the cross product as a perpendicular vector with magn...",
      order: 52,
      contentType: "theorem",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514",
        "00000007-0000-4000-8000-000000000515"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-T",
      title: "Subtopic: areas of parallelograms and triangles from cross products",
      order: 53,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524",
        "00000007-0000-4000-8000-000000000525"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. areas of parallelograms and triangles from cross products. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-D",
      title: "Definitions: cross product in R^3",
      order: 54,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. cross product in R^3; right-hand orientation; area vector. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-H",
      title: "Theorem/proposition family: cross product arithmetic properties",
      order: 55,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.4-C",
      title: "Worked examples: compute cross products",
      order: 56,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.5-T",
      title: "Topic: scalar triple product and signed/absolute volume",
      order: 57,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. scalar triple product and signed/absolute volume. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.5 Scalar triple product and volume and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.5-D",
      title: "Definitions: scalar triple product",
      order: 58,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. scalar triple product; parallelepiped volume. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.5 Scalar triple product and volume and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.5-C",
      title: "Worked examples: compute scalar triple products",
      order: 59,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.5 Scalar triple product and volume and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.6-T",
      title:
        "Topic: normal vectors, Cartesian plane equations, and point-plane distances",
      order: 60,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. normal vectors, Cartesian plane equations, and point-plane distances. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.6 Planes in R^3 and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.6-T",
      title:
        "Subtopic: equations of planes in R^3 from points, normal vectors, and spanning directions",
      order: 61,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. equations of planes in R^3 from points, normal vectors, and spanning directions. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.6 Planes in R^3 and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.6-T",
      title: "Subtopic: distance between a point and a plane in R^3",
      order: 62,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613",
        "00000007-0000-4000-8000-000000000614",
        "00000007-0000-4000-8000-000000000615"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. distance between a point and a plane in R^3. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.6 Planes in R^3 and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.6-D",
      title: "Definitions: plane equation via normal vector",
      order: 63,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623",
        "00000007-0000-4000-8000-000000000624",
        "00000007-0000-4000-8000-000000000625"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. plane equation via normal vector; distance from point to plane. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.6 Planes in R^3 and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.6-C",
      title: "Worked examples: construct plane equations from points/vectors",
      order: 64,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633",
        "00000007-0000-4000-8000-000000000634",
        "00000007-0000-4000-8000-000000000635"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. construct plane equations from points/vectors; convert plane data; compute point-plane distance. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.6 Planes in R^3 and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.7-A",
      title:
        "Application: Maple commands for dot products, cross products, projections, plane equations, an...",
      order: 65,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple commands for dot products, cross products, projections, plane equations, and distances. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.7 Geometry and Maple and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.7-C",
      title: "Worked examples: Maple-assisted vector geometry computations",
      order: 66,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. Maple-assisted vector geometry computations. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.7 Geometry and Maple and is included as an exam-ready study unit for A2. Vector Geometry."
    },
    {
      id: "00000003-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      code: "A2.P-Q",
      title:
        "Practice categories: lengths, dot products, projections, cross products, areas, scalar triple products...",
      order: 67,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.P Problems for Chapter 2 and is included as an exam-ready study unit for A2. Vector Geometry."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      inventoryCode: "A2.1-T",
      kind: "definition",
      title: "A2.1-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. vector norm as length in R^n and geometric distance. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.1 Lengths and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      inventoryCode: "A2.1-C",
      kind: "computation",
      title: "A2.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute vector lengths; interpret length geometrically. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.1 Lengths and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      inventoryCode: "A2.2-T",
      kind: "definition",
      title: "A2.2-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. dot product definition, arithmetic properties, and angle interpretation. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.2 The dot product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000384",
        "00000007-0000-4000-8000-000000000385"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      inventoryCode: "A2.2-D",
      kind: "definition",
      title: "A2.2-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. dot product of two vectors in R^n; angle between non-zero vectors. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.2 The dot product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      inventoryCode: "A2.2-H",
      kind: "theorem",
      title: "A2.2-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.2 The dot product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404",
        "00000007-0000-4000-8000-000000000405"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      inventoryCode: "A2.2-C",
      kind: "computation",
      title: "A2.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. calculate dot products; use dot product to find angles; verify dot product identities. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.2 The dot product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      inventoryCode: "A2.3-T",
      kind: "definition",
      title: "A2.3-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. orthogonal vectors, projections, resolving components, and distances to lines. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424",
        "00000007-0000-4000-8000-000000000425"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      inventoryCode: "A2.3-T",
      kind: "application",
      title: "A2.3-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. applications of the dot product to orthogonality and projection. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434",
        "00000007-0000-4000-8000-000000000435"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      inventoryCode: "A2.3-T",
      kind: "definition",
      title: "A2.3-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. orthogonality of vectors and basis-vector orthogonality. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443",
        "00000007-0000-4000-8000-000000000444",
        "00000007-0000-4000-8000-000000000445"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      inventoryCode: "A2.3-T",
      kind: "application",
      title: "A2.3-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. distance between a point and a line in R^3 via perpendicular components. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454",
        "00000007-0000-4000-8000-000000000455"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      inventoryCode: "A2.3-D",
      kind: "definition",
      title: "A2.3-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. orthogonality; scalar projection; vector projection; point-line distance in R^3. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      inventoryCode: "A2.3-H",
      kind: "theorem",
      title: "A2.3-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. projection uniqueness as the vector parallel to b whose residual is orthogonal to b. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      inventoryCode: "A2.3-C",
      kind: "computation",
      title: "A2.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.3 Orthogonality and projection and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      inventoryCode: "A2.4-T",
      kind: "definition",
      title: "A2.4-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. cross product definition, properties, orientation, and geometric meaning. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494",
        "00000007-0000-4000-8000-000000000495"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      inventoryCode: "A2.4-T",
      kind: "theorem",
      title: "A2.4-T Subtopic",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. arithmetic properties of the cross product. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      inventoryCode: "A2.4-T",
      kind: "theorem",
      title: "A2.4-T Subtopic",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514",
        "00000007-0000-4000-8000-000000000515"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      inventoryCode: "A2.4-T",
      kind: "application",
      title: "A2.4-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. areas of parallelograms and triangles from cross products. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524",
        "00000007-0000-4000-8000-000000000525"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      inventoryCode: "A2.4-D",
      kind: "definition",
      title: "A2.4-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. cross product in R^3; right-hand orientation; area vector. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      inventoryCode: "A2.4-H",
      kind: "theorem",
      title: "A2.4-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      inventoryCode: "A2.4-C",
      kind: "computation",
      title: "A2.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.4 The cross product and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      inventoryCode: "A2.5-T",
      kind: "application",
      title: "A2.5-T Topic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. scalar triple product and signed/absolute volume. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.5 Scalar triple product and volume and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "scalar-triple-volume",
      questionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      inventoryCode: "A2.5-D",
      kind: "definition",
      title: "A2.5-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. scalar triple product; parallelepiped volume. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.5 Scalar triple product and volume and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "scalar-triple-volume",
      questionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      inventoryCode: "A2.5-C",
      kind: "computation",
      title: "A2.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.5 Scalar triple product and volume and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "scalar-triple-volume",
      questionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      inventoryCode: "A2.6-T",
      kind: "definition",
      title: "A2.6-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. normal vectors, Cartesian plane equations, and point-plane distances. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.6 Planes in R^3 and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "point-plane-distance",
      questionIds: [
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      inventoryCode: "A2.6-T",
      kind: "definition",
      title: "A2.6-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. equations of planes in R^3 from points, normal vectors, and spanning directions. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.6 Planes in R^3 and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      inventoryCode: "A2.6-T",
      kind: "application",
      title: "A2.6-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. distance between a point and a plane in R^3. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.6 Planes in R^3 and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613",
        "00000007-0000-4000-8000-000000000614",
        "00000007-0000-4000-8000-000000000615"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      inventoryCode: "A2.6-D",
      kind: "definition",
      title: "A2.6-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. plane equation via normal vector; distance from point to plane. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.6 Planes in R^3 and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623",
        "00000007-0000-4000-8000-000000000624",
        "00000007-0000-4000-8000-000000000625"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      inventoryCode: "A2.6-C",
      kind: "computation",
      title: "A2.6-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. construct plane equations from points/vectors; convert plane data; compute point-plane distance. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.6 Planes in R^3 and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "point-plane-distance",
      questionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633",
        "00000007-0000-4000-8000-000000000634",
        "00000007-0000-4000-8000-000000000635"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      inventoryCode: "A2.7-A",
      kind: "application",
      title: "A2.7-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple commands for dot products, cross products, projections, plane equations, and distances. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.7 Geometry and Maple and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      inventoryCode: "A2.7-C",
      kind: "computation",
      title: "A2.7-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. Maple-assisted vector geometry computations. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.7 Geometry and Maple and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      inventoryCode: "A2.P-Q",
      kind: "computation",
      title: "A2.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple. Core method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation. Formal anchor: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$. Common trap: Using a line direction vector where a plane normal is required. Exam move: State the line or plane equation before substituting coordinates. This lesson is tied to A2.P Problems for Chapter 2 and is included as an exam-ready study unit for A2. Vector Geometry.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      inventoryCode: "A2.1-T",
      title: "Worked example for A2.1-T",
      promptMarkdown:
        "Use the notes' topic material to handle: vector norm as length in R^n and geometric distance.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.1 Lengths.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      inventoryCode: "A2.1-C",
      title: "Worked example for A2.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: compute vector lengths; interpret length geometrically.",
      stepsMarkdown: [
        "Identify the item as a computation task from A2.1 Lengths.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      inventoryCode: "A2.2-T",
      title: "Worked example for A2.2-T",
      promptMarkdown:
        "Use the notes' topic material to handle: dot product definition, arithmetic properties, and angle interpretation.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.2 The dot product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      inventoryCode: "A2.2-D",
      title: "Worked example for A2.2-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: dot product of two vectors in R^n; angle between non-zero vectors.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.2 The dot product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      inventoryCode: "A2.2-H",
      title: "Worked example for A2.2-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A2.2 The dot product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      inventoryCode: "A2.2-C",
      title: "Worked example for A2.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: calculate dot products; use dot product to find angles; verify dot product identities.",
      stepsMarkdown: [
        "Identify the item as a computation task from A2.2 The dot product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      inventoryCode: "A2.3-T",
      title: "Worked example for A2.3-T",
      promptMarkdown:
        "Use the notes' topic material to handle: orthogonal vectors, projections, resolving components, and distances to lines.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.3 Orthogonality and projection.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      inventoryCode: "A2.3-T",
      title: "Worked example for A2.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: applications of the dot product to orthogonality and projection.",
      stepsMarkdown: [
        "Identify the item as a application task from A2.3 Orthogonality and projection.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      inventoryCode: "A2.3-T",
      title: "Worked example for A2.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: orthogonality of vectors and basis-vector orthogonality.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.3 Orthogonality and projection.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      inventoryCode: "A2.3-T",
      title: "Worked example for A2.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: distance between a point and a line in R^3 via perpendicular components.",
      stepsMarkdown: [
        "Identify the item as a application task from A2.3 Orthogonality and projection.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      inventoryCode: "A2.3-D",
      title: "Worked example for A2.3-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: orthogonality; scalar projection; vector projection; point-line distance in R^3.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.3 Orthogonality and projection.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      inventoryCode: "A2.3-H",
      title: "Worked example for A2.3-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: projection uniqueness as the vector parallel to b whose residual is orthogonal to b.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A2.3 Orthogonality and projection.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      inventoryCode: "A2.3-C",
      title: "Worked example for A2.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line.",
      stepsMarkdown: [
        "Identify the item as a computation task from A2.3 Orthogonality and projection.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      inventoryCode: "A2.4-T",
      title: "Worked example for A2.4-T",
      promptMarkdown:
        "Use the notes' topic material to handle: cross product definition, properties, orientation, and geometric meaning.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.4 The cross product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      inventoryCode: "A2.4-T",
      title: "Worked example for A2.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: arithmetic properties of the cross product.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A2.4 The cross product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      inventoryCode: "A2.4-T",
      title: "Worked example for A2.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A2.4 The cross product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      inventoryCode: "A2.4-T",
      title: "Worked example for A2.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: areas of parallelograms and triangles from cross products.",
      stepsMarkdown: [
        "Identify the item as a application task from A2.4 The cross product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      inventoryCode: "A2.4-D",
      title: "Worked example for A2.4-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: cross product in R^3; right-hand orientation; area vector.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.4 The cross product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      inventoryCode: "A2.4-H",
      title: "Worked example for A2.4-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A2.4 The cross product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      inventoryCode: "A2.4-C",
      title: "Worked example for A2.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas.",
      stepsMarkdown: [
        "Identify the item as a computation task from A2.4 The cross product.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      inventoryCode: "A2.5-T",
      title: "Worked example for A2.5-T",
      promptMarkdown:
        "Use the notes' topic material to handle: scalar triple product and signed/absolute volume.",
      stepsMarkdown: [
        "Identify the item as a application task from A2.5 Scalar triple product and volume.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      inventoryCode: "A2.5-D",
      title: "Worked example for A2.5-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: scalar triple product; parallelepiped volume.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.5 Scalar triple product and volume.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      inventoryCode: "A2.5-C",
      title: "Worked example for A2.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity.",
      stepsMarkdown: [
        "Identify the item as a computation task from A2.5 Scalar triple product and volume.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      inventoryCode: "A2.6-T",
      title: "Worked example for A2.6-T",
      promptMarkdown:
        "Use the notes' topic material to handle: normal vectors, Cartesian plane equations, and point-plane distances.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.6 Planes in R^3.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      inventoryCode: "A2.6-T",
      title: "Worked example for A2.6-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: equations of planes in R^3 from points, normal vectors, and spanning directions.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.6 Planes in R^3.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      inventoryCode: "A2.6-T",
      title: "Worked example for A2.6-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: distance between a point and a plane in R^3.",
      stepsMarkdown: [
        "Identify the item as a application task from A2.6 Planes in R^3.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      inventoryCode: "A2.6-D",
      title: "Worked example for A2.6-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: plane equation via normal vector; distance from point to plane.",
      stepsMarkdown: [
        "Identify the item as a definition task from A2.6 Planes in R^3.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      inventoryCode: "A2.6-C",
      title: "Worked example for A2.6-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: construct plane equations from points/vectors; convert plane data; compute point-plane distance.",
      stepsMarkdown: [
        "Identify the item as a computation task from A2.6 Planes in R^3.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      inventoryCode: "A2.7-A",
      title: "Worked example for A2.7-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple commands for dot products, cross products, projections, plane equations, and distances.",
      stepsMarkdown: [
        "Identify the item as a application task from A2.7 Geometry and Maple.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      inventoryCode: "A2.7-C",
      title: "Worked example for A2.7-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: Maple-assisted vector geometry computations.",
      stepsMarkdown: [
        "Identify the item as a computation task from A2.7 Geometry and Maple.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      inventoryCode: "A2.P-Q",
      title: "Worked example for A2.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from A2.P Problems for Chapter 2.",
        "Write the formal anchor first: $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$.",
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: State the line or plane equation before substituting coordinates."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      inventoryCode: "A2.1-T",
      title: "Practice set: A2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      inventoryCode: "A2.1-C",
      title: "Practice set: A2.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      inventoryCode: "A2.2-T",
      title: "Practice set: A2.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000384",
        "00000007-0000-4000-8000-000000000385"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      inventoryCode: "A2.2-D",
      title: "Practice set: A2.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      inventoryCode: "A2.2-H",
      title: "Practice set: A2.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404",
        "00000007-0000-4000-8000-000000000405"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      inventoryCode: "A2.2-C",
      title: "Practice set: A2.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424",
        "00000007-0000-4000-8000-000000000425"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434",
        "00000007-0000-4000-8000-000000000435"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443",
        "00000007-0000-4000-8000-000000000444",
        "00000007-0000-4000-8000-000000000445"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454",
        "00000007-0000-4000-8000-000000000455"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      inventoryCode: "A2.3-D",
      title: "Practice set: A2.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      inventoryCode: "A2.3-H",
      title: "Practice set: A2.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      inventoryCode: "A2.3-C",
      title: "Practice set: A2.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494",
        "00000007-0000-4000-8000-000000000495"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514",
        "00000007-0000-4000-8000-000000000515"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524",
        "00000007-0000-4000-8000-000000000525"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      inventoryCode: "A2.4-D",
      title: "Practice set: A2.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      inventoryCode: "A2.4-H",
      title: "Practice set: A2.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      inventoryCode: "A2.4-C",
      title: "Practice set: A2.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      inventoryCode: "A2.5-T",
      title: "Practice set: A2.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      inventoryCode: "A2.5-D",
      title: "Practice set: A2.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      inventoryCode: "A2.5-C",
      title: "Practice set: A2.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      inventoryCode: "A2.6-T",
      title: "Practice set: A2.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      inventoryCode: "A2.6-T",
      title: "Practice set: A2.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      inventoryCode: "A2.6-T",
      title: "Practice set: A2.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613",
        "00000007-0000-4000-8000-000000000614",
        "00000007-0000-4000-8000-000000000615"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      inventoryCode: "A2.6-D",
      title: "Practice set: A2.6-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623",
        "00000007-0000-4000-8000-000000000624",
        "00000007-0000-4000-8000-000000000625"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      inventoryCode: "A2.6-C",
      title: "Practice set: A2.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633",
        "00000007-0000-4000-8000-000000000634",
        "00000007-0000-4000-8000-000000000635"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      inventoryCode: "A2.7-A",
      title: "Practice set: A2.7-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000066",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      inventoryCode: "A2.7-C",
      title: "Practice set: A2.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000067",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000003",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      inventoryCode: "A2.P-Q",
      title: "Practice set: A2.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000000361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.1-T: vector norm as length in R^n and geometric distance. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.1 Lengths.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.1-T as a definition study unit: vector norm as length in R^n and geometric distance. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: ["A2", "A2.1", "definition", "A2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.1-T: vector norm as length in R^n and geometric distance. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.1 Lengths.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.1-T as a definition study unit: vector norm as length in R^n and geometric distance. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: ["A2", "A2.1", "definition", "A2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.1-T: vector norm as length in R^n and geometric distance. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000363-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000363-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000363-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000363-3"]
      },
      hints: [
        "Use the definition role and the section A2.1 Lengths.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.1-T as a definition study unit: vector norm as length in R^n and geometric distance. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: ["A2", "A2.1", "definition", "A2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.1-T: vector norm as length in R^n and geometric distance. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.1 Lengths.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.1-T as a definition study unit: vector norm as length in R^n and geometric distance. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: ["A2", "A2.1", "definition", "A2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.1-T: vector norm as length in R^n and geometric distance. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.1 Lengths.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.1-T as a definition study unit: vector norm as length in R^n and geometric distance. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: ["A2", "A2.1", "definition", "A2.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.1-C: compute vector lengths; interpret length geometrically. State the line or plane equation before substituting coordinates.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A2.1 Lengths.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.1-C as a computation study unit: compute vector lengths; interpret length geometrically. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: ["A2", "A2.1", "computation", "A2.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.1-C: compute vector lengths; interpret length geometrically. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.1 Lengths.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.1-C as a computation study unit: compute vector lengths; interpret length geometrically. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: ["A2", "A2.1", "computation", "A2.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.1-C: compute vector lengths; interpret length geometrically. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000373-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000373-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000373-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000373-3"]
      },
      hints: [
        "Use the computation role and the section A2.1 Lengths.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.1-C as a computation study unit: compute vector lengths; interpret length geometrically. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: ["A2", "A2.1", "computation", "A2.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.1-C: compute vector lengths; interpret length geometrically. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.1 Lengths.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.1-C as a computation study unit: compute vector lengths; interpret length geometrically. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: ["A2", "A2.1", "computation", "A2.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.1-C: compute vector lengths; interpret length geometrically. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.1 Lengths.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.1-C as a computation study unit: compute vector lengths; interpret length geometrically. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: ["A2", "A2.1", "computation", "A2.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.2-T: dot product definition, arithmetic properties, and angle interpretation. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-T as a definition study unit: dot product definition, arithmetic properties, and angle interpretation. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: ["A2", "A2.2", "definition", "A2.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.2-T: dot product definition, arithmetic properties, and angle interpretation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-T as a definition study unit: dot product definition, arithmetic properties, and angle interpretation. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: ["A2", "A2.2", "definition", "A2.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.2-T: dot product definition, arithmetic properties, and angle interpretation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000383-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000383-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000383-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000383-3"]
      },
      hints: [
        "Use the definition role and the section A2.2 The dot product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.2-T as a definition study unit: dot product definition, arithmetic properties, and angle interpretation. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: ["A2", "A2.2", "definition", "A2.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.2-T: dot product definition, arithmetic properties, and angle interpretation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-T as a definition study unit: dot product definition, arithmetic properties, and angle interpretation. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: ["A2", "A2.2", "definition", "A2.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.2-T: dot product definition, arithmetic properties, and angle interpretation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-T as a definition study unit: dot product definition, arithmetic properties, and angle interpretation. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: ["A2", "A2.2", "definition", "A2.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.2-D: dot product of two vectors in R^n; angle between non-zero vectors. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-D as a definition study unit: dot product of two vectors in R^n; angle between non-zero vectors. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: ["A2", "A2.2", "definition", "A2.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.2-D: dot product of two vectors in R^n; angle between non-zero vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-D as a definition study unit: dot product of two vectors in R^n; angle between non-zero vectors. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: ["A2", "A2.2", "definition", "A2.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.2-D: dot product of two vectors in R^n; angle between non-zero vectors. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000393-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000393-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000393-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000393-3"]
      },
      hints: [
        "Use the definition role and the section A2.2 The dot product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.2-D as a definition study unit: dot product of two vectors in R^n; angle between non-zero vectors. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: ["A2", "A2.2", "definition", "A2.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.2-D: dot product of two vectors in R^n; angle between non-zero vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-D as a definition study unit: dot product of two vectors in R^n; angle between non-zero vectors. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: ["A2", "A2.2", "definition", "A2.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.2-D: dot product of two vectors in R^n; angle between non-zero vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-D as a definition study unit: dot product of two vectors in R^n; angle between non-zero vectors. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: ["A2", "A2.2", "definition", "A2.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.2-H: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. State the line or plane equation before substituting coordinates.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-H as a theorem study unit: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.2-H: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-H as a theorem study unit: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.2-H: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000403-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000403-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000403-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000403-3"]
      },
      hints: [
        "Use the theorem role and the section A2.2 The dot product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.2-H as a theorem study unit: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A2.2-H: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000003031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000003032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-H as a theorem study unit: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A2.2-H: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000003041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000003042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-H as a theorem study unit: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.2-C: calculate dot products; use dot product to find angles; verify dot product identities. State the line or plane equation before substituting coordinates.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-C as a computation study unit: calculate dot products; use dot product to find angles; verify dot product identities. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: ["A2", "A2.2", "computation", "A2.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.2-C: calculate dot products; use dot product to find angles; verify dot product identities. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-C as a computation study unit: calculate dot products; use dot product to find angles; verify dot product identities. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: ["A2", "A2.2", "computation", "A2.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.2-C: calculate dot products; use dot product to find angles; verify dot product identities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000413-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000413-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000413-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000413-3"]
      },
      hints: [
        "Use the computation role and the section A2.2 The dot product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.2-C as a computation study unit: calculate dot products; use dot product to find angles; verify dot product identities. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: ["A2", "A2.2", "computation", "A2.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.2-C: calculate dot products; use dot product to find angles; verify dot product identities. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-C as a computation study unit: calculate dot products; use dot product to find angles; verify dot product identities. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: ["A2", "A2.2", "computation", "A2.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.2-C: calculate dot products; use dot product to find angles; verify dot product identities. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.2 The dot product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.2-C as a computation study unit: calculate dot products; use dot product to find angles; verify dot product identities. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: ["A2", "A2.2", "computation", "A2.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.3-T: orthogonal vectors, projections, resolving components, and distances to lines. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a definition study unit: orthogonal vectors, projections, resolving components, and distances to lines. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: orthogonal vectors, projections, resolving components, and distances to lines. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a definition study unit: orthogonal vectors, projections, resolving components, and distances to lines. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.3-T: orthogonal vectors, projections, resolving components, and distances to lines. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000423-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000423-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000423-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000423-3"]
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.3-T as a definition study unit: orthogonal vectors, projections, resolving components, and distances to lines. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: orthogonal vectors, projections, resolving components, and distances to lines. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a definition study unit: orthogonal vectors, projections, resolving components, and distances to lines. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: orthogonal vectors, projections, resolving components, and distances to lines. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a definition study unit: orthogonal vectors, projections, resolving components, and distances to lines. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.3-T: applications of the dot product to orthogonality and projection. State the line or plane equation before substituting coordinates.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a application study unit: applications of the dot product to orthogonality and projection. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "application", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: applications of the dot product to orthogonality and projection. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a application study unit: applications of the dot product to orthogonality and projection. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "application", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.3-T: applications of the dot product to orthogonality and projection. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000433-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000433-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000433-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000433-3"]
      },
      hints: [
        "Use the application role and the section A2.3 Orthogonality and projection.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.3-T as a application study unit: applications of the dot product to orthogonality and projection. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "application", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: applications of the dot product to orthogonality and projection. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a application study unit: applications of the dot product to orthogonality and projection. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "application", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: applications of the dot product to orthogonality and projection. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a application study unit: applications of the dot product to orthogonality and projection. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "application", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.3-T: orthogonality of vectors and basis-vector orthogonality. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a definition study unit: orthogonality of vectors and basis-vector orthogonality. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: orthogonality of vectors and basis-vector orthogonality. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a definition study unit: orthogonality of vectors and basis-vector orthogonality. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.3-T: orthogonality of vectors and basis-vector orthogonality. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000443-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000443-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000443-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000443-3"]
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.3-T as a definition study unit: orthogonality of vectors and basis-vector orthogonality. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: orthogonality of vectors and basis-vector orthogonality. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a definition study unit: orthogonality of vectors and basis-vector orthogonality. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: orthogonality of vectors and basis-vector orthogonality. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a definition study unit: orthogonality of vectors and basis-vector orthogonality. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.3-T: distance between a point and a line in R^3 via perpendicular components. State the line or plane equation before substituting coordinates.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a application study unit: distance between a point and a line in R^3 via perpendicular components. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "application", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: distance between a point and a line in R^3 via perpendicular components. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a application study unit: distance between a point and a line in R^3 via perpendicular components. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "application", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.3-T: distance between a point and a line in R^3 via perpendicular components. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000453-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000453-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000453-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000453-3"]
      },
      hints: [
        "Use the application role and the section A2.3 Orthogonality and projection.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.3-T as a application study unit: distance between a point and a line in R^3 via perpendicular components. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "application", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: distance between a point and a line in R^3 via perpendicular components. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a application study unit: distance between a point and a line in R^3 via perpendicular components. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "application", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-T: distance between a point and a line in R^3 via perpendicular components. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-T as a application study unit: distance between a point and a line in R^3 via perpendicular components. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: ["A2", "A2.3", "application", "A2.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.3-D: orthogonality; scalar projection; vector projection; point-line distance in R^3. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-D as a definition study unit: orthogonality; scalar projection; vector projection; point-line distance in R^3. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-D: orthogonality; scalar projection; vector projection; point-line distance in R^3. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-D as a definition study unit: orthogonality; scalar projection; vector projection; point-line distance in R^3. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.3-D: orthogonality; scalar projection; vector projection; point-line distance in R^3. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000463-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000463-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000463-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000463-3"]
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.3-D as a definition study unit: orthogonality; scalar projection; vector projection; point-line distance in R^3. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-D: orthogonality; scalar projection; vector projection; point-line distance in R^3. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-D as a definition study unit: orthogonality; scalar projection; vector projection; point-line distance in R^3. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-D: orthogonality; scalar projection; vector projection; point-line distance in R^3. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-D as a definition study unit: orthogonality; scalar projection; vector projection; point-line distance in R^3. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: ["A2", "A2.3", "definition", "A2.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A2.3-H: projection uniqueness as the vector parallel to b whose residual is orthogonal to b. State the line or plane equation before substituting coordinates.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-H as a theorem study unit: projection uniqueness as the vector parallel to b whose residual is orthogonal to b. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      tags: ["A2", "A2.3", "theorem", "A2.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. A2.3-H: projection uniqueness as the vector parallel to b whose residual is orthogonal to b. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-H as a theorem study unit: projection uniqueness as the vector parallel to b whose residual is orthogonal to b. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      tags: ["A2", "A2.3", "theorem", "A2.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A2.3-H: projection uniqueness as the vector parallel to b whose residual is orthogonal to b. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000473-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000473-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000473-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000473-3"]
      },
      hints: [
        "Use the theorem role and the section A2.3 Orthogonality and projection.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.3-H as a theorem study unit: projection uniqueness as the vector parallel to b whose residual is orthogonal to b. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      tags: ["A2", "A2.3", "theorem", "A2.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.3-C: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. State the line or plane equation before substituting coordinates.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-C as a computation study unit: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: ["A2", "A2.3", "computation", "A2.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-C: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-C as a computation study unit: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: ["A2", "A2.3", "computation", "A2.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.3-C: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000483-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000483-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000483-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000483-3"]
      },
      hints: [
        "Use the computation role and the section A2.3 Orthogonality and projection.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.3-C as a computation study unit: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: ["A2", "A2.3", "computation", "A2.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-C: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-C as a computation study unit: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: ["A2", "A2.3", "computation", "A2.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.3-C: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.3 Orthogonality and projection.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.3-C as a computation study unit: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: ["A2", "A2.3", "computation", "A2.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.4-T: cross product definition, properties, orientation, and geometric meaning. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a definition study unit: cross product definition, properties, orientation, and geometric meaning. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "definition", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-T: cross product definition, properties, orientation, and geometric meaning. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a definition study unit: cross product definition, properties, orientation, and geometric meaning. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "definition", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.4-T: cross product definition, properties, orientation, and geometric meaning. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000493-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000493-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000493-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000493-3"]
      },
      hints: [
        "Use the definition role and the section A2.4 The cross product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.4-T as a definition study unit: cross product definition, properties, orientation, and geometric meaning. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "definition", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-T: cross product definition, properties, orientation, and geometric meaning. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a definition study unit: cross product definition, properties, orientation, and geometric meaning. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "definition", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-T: cross product definition, properties, orientation, and geometric meaning. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a definition study unit: cross product definition, properties, orientation, and geometric meaning. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "definition", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A2.4-T: arithmetic properties of the cross product. State the line or plane equation before substituting coordinates.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a theorem study unit: arithmetic properties of the cross product. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. A2.4-T: arithmetic properties of the cross product. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a theorem study unit: arithmetic properties of the cross product. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A2.4-T: arithmetic properties of the cross product. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000503-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000503-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000503-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000503-3"]
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.4-T as a theorem study unit: arithmetic properties of the cross product. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.4-T: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. State the line or plane equation before substituting coordinates.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a theorem study unit: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-T: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a theorem study unit: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.4-T: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000513-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000513-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000513-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000513-3"]
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.4-T as a theorem study unit: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-T: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a theorem study unit: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-T: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a theorem study unit: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.4-T: areas of parallelograms and triangles from cross products. State the line or plane equation before substituting coordinates.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a application study unit: areas of parallelograms and triangles from cross products. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "application", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-T: areas of parallelograms and triangles from cross products. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a application study unit: areas of parallelograms and triangles from cross products. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "application", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.4-T: areas of parallelograms and triangles from cross products. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000523-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000523-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000523-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000523-3"]
      },
      hints: [
        "Use the application role and the section A2.4 The cross product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.4-T as a application study unit: areas of parallelograms and triangles from cross products. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "application", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-T: areas of parallelograms and triangles from cross products. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a application study unit: areas of parallelograms and triangles from cross products. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "application", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-T: areas of parallelograms and triangles from cross products. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-T as a application study unit: areas of parallelograms and triangles from cross products. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "application", "A2.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.4-D: cross product in R^3; right-hand orientation; area vector. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-D as a definition study unit: cross product in R^3; right-hand orientation; area vector. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: ["A2", "A2.4", "definition", "A2.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-D: cross product in R^3; right-hand orientation; area vector. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-D as a definition study unit: cross product in R^3; right-hand orientation; area vector. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: ["A2", "A2.4", "definition", "A2.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.4-D: cross product in R^3; right-hand orientation; area vector. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000533-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000533-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000533-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000533-3"]
      },
      hints: [
        "Use the definition role and the section A2.4 The cross product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.4-D as a definition study unit: cross product in R^3; right-hand orientation; area vector. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: ["A2", "A2.4", "definition", "A2.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-D: cross product in R^3; right-hand orientation; area vector. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-D as a definition study unit: cross product in R^3; right-hand orientation; area vector. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: ["A2", "A2.4", "definition", "A2.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-D: cross product in R^3; right-hand orientation; area vector. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-D as a definition study unit: cross product in R^3; right-hand orientation; area vector. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: ["A2", "A2.4", "definition", "A2.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.4-H: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. State the line or plane equation before substituting coordinates.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-H as a theorem study unit: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-H: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-H as a theorem study unit: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.4-H: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000543-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000543-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000543-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000543-3"]
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.4-H as a theorem study unit: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A2.4-H: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000003031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000003032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-H as a theorem study unit: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A2.4-H: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000003041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000003042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-H as a theorem study unit: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.4-C: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. State the line or plane equation before substituting coordinates.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-C as a computation study unit: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: ["A2", "A2.4", "computation", "A2.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-C: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-C as a computation study unit: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: ["A2", "A2.4", "computation", "A2.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.4-C: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000553-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000553-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000553-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000553-3"]
      },
      hints: [
        "Use the computation role and the section A2.4 The cross product.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.4-C as a computation study unit: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: ["A2", "A2.4", "computation", "A2.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-C: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-C as a computation study unit: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: ["A2", "A2.4", "computation", "A2.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.4-C: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.4 The cross product.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.4-C as a computation study unit: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: ["A2", "A2.4", "computation", "A2.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.5-T: scalar triple product and signed/absolute volume. State the line or plane equation before substituting coordinates.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-T as a application study unit: scalar triple product and signed/absolute volume. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: ["A2", "A2.5", "application", "A2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.5-T: scalar triple product and signed/absolute volume. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-T as a application study unit: scalar triple product and signed/absolute volume. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: ["A2", "A2.5", "application", "A2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.5-T: scalar triple product and signed/absolute volume. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000563-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000563-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000563-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000563-3"]
      },
      hints: [
        "Use the application role and the section A2.5 Scalar triple product and volume.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.5-T as a application study unit: scalar triple product and signed/absolute volume. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: ["A2", "A2.5", "application", "A2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.5-T: scalar triple product and signed/absolute volume. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-T as a application study unit: scalar triple product and signed/absolute volume. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: ["A2", "A2.5", "application", "A2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.5-T: scalar triple product and signed/absolute volume. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-T as a application study unit: scalar triple product and signed/absolute volume. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: ["A2", "A2.5", "application", "A2.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.5-D: scalar triple product; parallelepiped volume. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-D as a definition study unit: scalar triple product; parallelepiped volume. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: ["A2", "A2.5", "definition", "A2.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.5-D: scalar triple product; parallelepiped volume. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-D as a definition study unit: scalar triple product; parallelepiped volume. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: ["A2", "A2.5", "definition", "A2.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.5-D: scalar triple product; parallelepiped volume. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000573-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000573-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000573-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000573-3"]
      },
      hints: [
        "Use the definition role and the section A2.5 Scalar triple product and volume.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.5-D as a definition study unit: scalar triple product; parallelepiped volume. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: ["A2", "A2.5", "definition", "A2.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.5-D: scalar triple product; parallelepiped volume. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-D as a definition study unit: scalar triple product; parallelepiped volume. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: ["A2", "A2.5", "definition", "A2.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.5-D: scalar triple product; parallelepiped volume. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-D as a definition study unit: scalar triple product; parallelepiped volume. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: ["A2", "A2.5", "definition", "A2.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.5-C: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. State the line or plane equation before substituting coordinates.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-C as a computation study unit: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: ["A2", "A2.5", "computation", "A2.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.5-C: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-C as a computation study unit: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: ["A2", "A2.5", "computation", "A2.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.5-C: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000583-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000583-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000583-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000583-3"]
      },
      hints: [
        "Use the computation role and the section A2.5 Scalar triple product and volume.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.5-C as a computation study unit: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: ["A2", "A2.5", "computation", "A2.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.5-C: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-C as a computation study unit: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: ["A2", "A2.5", "computation", "A2.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.5-C: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.5 Scalar triple product and volume.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.5-C as a computation study unit: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: ["A2", "A2.5", "computation", "A2.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.6-T: normal vectors, Cartesian plane equations, and point-plane distances. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a definition study unit: normal vectors, Cartesian plane equations, and point-plane distances. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-T: normal vectors, Cartesian plane equations, and point-plane distances. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a definition study unit: normal vectors, Cartesian plane equations, and point-plane distances. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.6-T: normal vectors, Cartesian plane equations, and point-plane distances. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000593-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000593-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000593-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000593-3"]
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.6-T as a definition study unit: normal vectors, Cartesian plane equations, and point-plane distances. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-T: normal vectors, Cartesian plane equations, and point-plane distances. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a definition study unit: normal vectors, Cartesian plane equations, and point-plane distances. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-T: normal vectors, Cartesian plane equations, and point-plane distances. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a definition study unit: normal vectors, Cartesian plane equations, and point-plane distances. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.6-T: equations of planes in R^3 from points, normal vectors, and spanning directions. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a definition study unit: equations of planes in R^3 from points, normal vectors, and spanning directions. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-T: equations of planes in R^3 from points, normal vectors, and spanning directions. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a definition study unit: equations of planes in R^3 from points, normal vectors, and spanning directions. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.6-T: equations of planes in R^3 from points, normal vectors, and spanning directions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000603-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000603-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000603-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000603-3"]
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.6-T as a definition study unit: equations of planes in R^3 from points, normal vectors, and spanning directions. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-T: equations of planes in R^3 from points, normal vectors, and spanning directions. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a definition study unit: equations of planes in R^3 from points, normal vectors, and spanning directions. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-T: equations of planes in R^3 from points, normal vectors, and spanning directions. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a definition study unit: equations of planes in R^3 from points, normal vectors, and spanning directions. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.6-T: distance between a point and a plane in R^3. State the line or plane equation before substituting coordinates.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a application study unit: distance between a point and a plane in R^3. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "application", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-T: distance between a point and a plane in R^3. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a application study unit: distance between a point and a plane in R^3. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "application", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.6-T: distance between a point and a plane in R^3. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000613-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000613-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000613-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000613-3"]
      },
      hints: [
        "Use the application role and the section A2.6 Planes in R^3.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.6-T as a application study unit: distance between a point and a plane in R^3. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "application", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-T: distance between a point and a plane in R^3. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a application study unit: distance between a point and a plane in R^3. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "application", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-T: distance between a point and a plane in R^3. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-T as a application study unit: distance between a point and a plane in R^3. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: ["A2", "A2.6", "application", "A2.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.6-D: plane equation via normal vector; distance from point to plane. State the line or plane equation before substituting coordinates.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-D as a definition study unit: plane equation via normal vector; distance from point to plane. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-D: plane equation via normal vector; distance from point to plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-D as a definition study unit: plane equation via normal vector; distance from point to plane. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.6-D: plane equation via normal vector; distance from point to plane. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000623-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000623-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000623-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000623-3"]
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.6-D as a definition study unit: plane equation via normal vector; distance from point to plane. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-D: plane equation via normal vector; distance from point to plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-D as a definition study unit: plane equation via normal vector; distance from point to plane. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-D: plane equation via normal vector; distance from point to plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-D as a definition study unit: plane equation via normal vector; distance from point to plane. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: ["A2", "A2.6", "definition", "A2.6-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A2.6-C: construct plane equations from points/vectors; convert plane data; compute point-plane distance. State the line or plane equation before substituting coordinates.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-C as a computation study unit: construct plane equations from points/vectors; convert plane data; compute point-plane distance. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: ["A2", "A2.6", "computation", "A2.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-C: construct plane equations from points/vectors; convert plane data; compute point-plane distance. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-C as a computation study unit: construct plane equations from points/vectors; convert plane data; compute point-plane distance. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: ["A2", "A2.6", "computation", "A2.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A2.6-C: construct plane equations from points/vectors; convert plane data; compute point-plane distance. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000633-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000633-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000633-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000633-3"]
      },
      hints: [
        "Use the computation role and the section A2.6 Planes in R^3.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.6-C as a computation study unit: construct plane equations from points/vectors; convert plane data; compute point-plane distance. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: ["A2", "A2.6", "computation", "A2.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-C: construct plane equations from points/vectors; convert plane data; compute point-plane distance. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-C as a computation study unit: construct plane equations from points/vectors; convert plane data; compute point-plane distance. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: ["A2", "A2.6", "computation", "A2.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A2.6-C: construct plane equations from points/vectors; convert plane data; compute point-plane distance. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.6 Planes in R^3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.6-C as a computation study unit: construct plane equations from points/vectors; convert plane data; compute point-plane distance. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: ["A2", "A2.6", "computation", "A2.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A2.7-A: Maple commands for dot products, cross products, projections, plane equations, and distances. State the line or plane equation before substituting coordinates.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A2.7 Geometry and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.7-A as a application study unit: Maple commands for dot products, cross products, projections, plane equations, and distances. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      tags: ["A2", "A2.7", "application", "A2.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. A2.7-A: Maple commands for dot products, cross products, projections, plane equations, and distances. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A2.7 Geometry and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.7-A as a application study unit: Maple commands for dot products, cross products, projections, plane equations, and distances. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      tags: ["A2", "A2.7", "application", "A2.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000065",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A2.7-A: Maple commands for dot products, cross products, projections, plane equations, and distances. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000643-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000643-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000643-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000643-3"]
      },
      hints: [
        "Use the application role and the section A2.7 Geometry and Maple.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.7-A as a application study unit: Maple commands for dot products, cross products, projections, plane equations, and distances. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      tags: ["A2", "A2.7", "application", "A2.7-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A2.7-C: Maple-assisted vector geometry computations. State the line or plane equation before substituting coordinates.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A2.7 Geometry and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.7-C as a computation study unit: Maple-assisted vector geometry computations. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      tags: ["A2", "A2.7", "computation", "A2.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. A2.7-C: Maple-assisted vector geometry computations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.7 Geometry and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.7-C as a computation study unit: Maple-assisted vector geometry computations. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      tags: ["A2", "A2.7", "computation", "A2.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000066",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A2.7-C: Maple-assisted vector geometry computations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000653-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000653-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000653-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000653-3"]
      },
      hints: [
        "Use the computation role and the section A2.7 Geometry and Maple.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.7-C as a computation study unit: Maple-assisted vector geometry computations. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      tags: ["A2", "A2.7", "computation", "A2.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A2.P-Q: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple. State the line or plane equation before substituting coordinates.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A2.P Problems for Chapter 2.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.P-Q as a computation study unit: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      tags: ["A2", "A2.P", "computation", "A2.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. A2.P-Q: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 3],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A2.P Problems for Chapter 2.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A2.P-Q as a computation study unit: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      tags: ["A2", "A2.P", "computation", "A2.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000003",
      subTopicId: "00000003-0000-4000-8000-000000000067",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A2.P-Q: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000663-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation."
        },
        {
          id: "00000007-0000-4000-8000-000000000663-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000663-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000663-3"]
      },
      hints: [
        "Use the computation role and the section A2.P Problems for Chapter 2.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A2.P-Q as a computation study unit: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple. Start from $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, apply the chapter method (Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.), and avoid the common trap: Using a line direction vector where a plane normal is required.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      tags: ["A2", "A2.P", "computation", "A2.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      title: "A2 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365",
        "00000007-0000-4000-8000-000000000371"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ],
      tags: ["A2", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "line-plane-explorer",
      title: "A2: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "scalar-triple-volume",
      title: "A2: Scalar Triple Product and Volume Lab",
      promptMarkdown:
        "Use the scalar triple product and volume lab to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "point-plane-distance",
      title: "A2: Point-Plane Distance Lab",
      promptMarkdown:
        "Use the point-plane distance lab to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "function-inequality-refresher",
      title: "A2: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "proof-step-fill",
      title: "A2: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000003",
      widgetKey: "maple-sandbox",
      title: "A2: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2",
          note: "A2"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000000361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000361",
      title: "A2.1-T answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000362",
      title: "A2.1-T answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000363",
      title: "A2.1-T answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000364",
      title: "A2.1-T answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000365",
      title: "A2.1-T answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000371",
      title: "A2.1-C answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000372",
      title: "A2.1-C answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000373",
      title: "A2.1-C answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000374",
      title: "A2.1-C answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000375",
      title: "A2.1-C answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000381",
      title: "A2.2-T answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000382",
      title: "A2.2-T answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000383",
      title: "A2.2-T answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000384",
      title: "A2.2-T answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000385",
      title: "A2.2-T answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000391",
      title: "A2.2-D answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000392",
      title: "A2.2-D answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000393",
      title: "A2.2-D answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000394",
      title: "A2.2-D answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000395",
      title: "A2.2-D answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000401",
      title: "A2.2-H answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000402",
      title: "A2.2-H answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000403",
      title: "A2.2-H answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000404",
      title: "A2.2-H answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000405",
      title: "A2.2-H answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000411",
      title: "A2.2-C answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000412",
      title: "A2.2-C answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000413",
      title: "A2.2-C answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000414",
      title: "A2.2-C answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000415",
      title: "A2.2-C answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000421",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000422",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000423",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000424",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000425",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000431",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000432",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000433",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000434",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000435",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000441",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000442",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000443",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000444",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000445",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000451",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000452",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000453",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000454",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000455",
      title: "A2.3-T answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000461",
      title: "A2.3-D answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000462",
      title: "A2.3-D answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000463",
      title: "A2.3-D answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000464",
      title: "A2.3-D answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000465",
      title: "A2.3-D answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000471",
      title: "A2.3-H answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000472",
      title: "A2.3-H answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000473",
      title: "A2.3-H answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000481",
      title: "A2.3-C answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000482",
      title: "A2.3-C answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000483",
      title: "A2.3-C answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000484",
      title: "A2.3-C answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000485",
      title: "A2.3-C answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000491",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000492",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000493",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000494",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000495",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000501",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000502",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000503",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000511",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000512",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000513",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000514",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000515",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000521",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000522",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000523",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000524",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000525",
      title: "A2.4-T answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000531",
      title: "A2.4-D answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000532",
      title: "A2.4-D answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000533",
      title: "A2.4-D answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000534",
      title: "A2.4-D answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000535",
      title: "A2.4-D answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000541",
      title: "A2.4-H answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000542",
      title: "A2.4-H answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000543",
      title: "A2.4-H answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000544",
      title: "A2.4-H answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000545",
      title: "A2.4-H answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000551",
      title: "A2.4-C answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000552",
      title: "A2.4-C answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000553",
      title: "A2.4-C answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000554",
      title: "A2.4-C answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000555",
      title: "A2.4-C answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000561",
      title: "A2.5-T answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000562",
      title: "A2.5-T answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000563",
      title: "A2.5-T answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000564",
      title: "A2.5-T answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000565",
      title: "A2.5-T answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000571",
      title: "A2.5-D answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000572",
      title: "A2.5-D answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000573",
      title: "A2.5-D answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000574",
      title: "A2.5-D answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000575",
      title: "A2.5-D answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000581",
      title: "A2.5-C answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000582",
      title: "A2.5-C answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000583",
      title: "A2.5-C answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000584",
      title: "A2.5-C answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000585",
      title: "A2.5-C answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000591",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000592",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000593",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000594",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000595",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000601",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000602",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000603",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000604",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000605",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000611",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000612",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000613",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000614",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000614",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000615",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000615",
      title: "A2.6-T answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000621",
      title: "A2.6-D answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000622",
      title: "A2.6-D answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000623",
      title: "A2.6-D answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000624",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000624",
      title: "A2.6-D answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000625",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000625",
      title: "A2.6-D answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000631",
      title: "A2.6-C answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000632",
      title: "A2.6-C answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000633",
      title: "A2.6-C answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000634",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000634",
      title: "A2.6-C answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000635",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000635",
      title: "A2.6-C answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000641",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000641",
      title: "A2.7-A answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000642",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000642",
      title: "A2.7-A answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000643",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000643",
      title: "A2.7-A answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000651",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000651",
      title: "A2.7-C answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000652",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000652",
      title: "A2.7-C answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000653",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000653",
      title: "A2.7-C answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000661",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000661",
      title: "A2.P-Q answer help",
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
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000662",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000662",
      title: "A2.P-Q answer help",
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
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000663",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000663",
      title: "A2.P-Q answer help",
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
          sectionCode: "A2.P",
          note: "A2.P-Q"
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
    id: "00000008-0000-4000-8000-000000000003",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "a2-boss",
    title: "A2 Boss Fight: Vector Geometry",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000003",
    questionIds: [
      "00000007-0000-4000-8000-000000000361",
      "00000007-0000-4000-8000-000000000362",
      "00000007-0000-4000-8000-000000000363",
      "00000007-0000-4000-8000-000000000364",
      "00000007-0000-4000-8000-000000000365",
      "00000007-0000-4000-8000-000000000371",
      "00000007-0000-4000-8000-000000000372",
      "00000007-0000-4000-8000-000000000373",
      "00000007-0000-4000-8000-000000000374",
      "00000007-0000-4000-8000-000000000375"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000004"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A2",
        note: "A2"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "A2.1-T#037",
      code: "A2.1-T",
      chapterCode: "A2",
      sectionCode: "A2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ]
    },
    {
      leafKey: "A2.1-C#038",
      code: "A2.1-C",
      chapterCode: "A2",
      sectionCode: "A2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ]
    },
    {
      leafKey: "A2.2-T#039",
      code: "A2.2-T",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000384",
        "00000007-0000-4000-8000-000000000385"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000384",
        "00000007-0000-4000-8000-000000000385"
      ]
    },
    {
      leafKey: "A2.2-D#040",
      code: "A2.2-D",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ]
    },
    {
      leafKey: "A2.2-H#041",
      code: "A2.2-H",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404",
        "00000007-0000-4000-8000-000000000405"
      ],
      questionKinds: [
        "free-form-latex",
        "vector",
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
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403"
      ]
    },
    {
      leafKey: "A2.2-C#042",
      code: "A2.2-C",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ]
    },
    {
      leafKey: "A2.3-T#043",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424",
        "00000007-0000-4000-8000-000000000425"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424",
        "00000007-0000-4000-8000-000000000425"
      ]
    },
    {
      leafKey: "A2.3-T#044",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434",
        "00000007-0000-4000-8000-000000000435"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434",
        "00000007-0000-4000-8000-000000000435"
      ]
    },
    {
      leafKey: "A2.3-T#045",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443",
        "00000007-0000-4000-8000-000000000444",
        "00000007-0000-4000-8000-000000000445"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443",
        "00000007-0000-4000-8000-000000000444",
        "00000007-0000-4000-8000-000000000445"
      ]
    },
    {
      leafKey: "A2.3-T#046",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454",
        "00000007-0000-4000-8000-000000000455"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454",
        "00000007-0000-4000-8000-000000000455"
      ]
    },
    {
      leafKey: "A2.3-D#047",
      code: "A2.3-D",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ]
    },
    {
      leafKey: "A2.3-H#048",
      code: "A2.3-H",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "proof-step-fill",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ]
    },
    {
      leafKey: "A2.3-C#049",
      code: "A2.3-C",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ]
    },
    {
      leafKey: "A2.4-T#050",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494",
        "00000007-0000-4000-8000-000000000495"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494",
        "00000007-0000-4000-8000-000000000495"
      ]
    },
    {
      leafKey: "A2.4-T#051",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "proof-step-fill",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503"
      ]
    },
    {
      leafKey: "A2.4-T#052",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514",
        "00000007-0000-4000-8000-000000000515"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514",
        "00000007-0000-4000-8000-000000000515"
      ]
    },
    {
      leafKey: "A2.4-T#053",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524",
        "00000007-0000-4000-8000-000000000525"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524",
        "00000007-0000-4000-8000-000000000525"
      ]
    },
    {
      leafKey: "A2.4-D#054",
      code: "A2.4-D",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ]
    },
    {
      leafKey: "A2.4-H#055",
      code: "A2.4-H",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ],
      questionKinds: [
        "free-form-latex",
        "vector",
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
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543"
      ]
    },
    {
      leafKey: "A2.4-C#056",
      code: "A2.4-C",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ]
    },
    {
      leafKey: "A2.5-T#057",
      code: "A2.5-T",
      chapterCode: "A2",
      sectionCode: "A2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "scalar-triple-volume",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ]
    },
    {
      leafKey: "A2.5-D#058",
      code: "A2.5-D",
      chapterCode: "A2",
      sectionCode: "A2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "scalar-triple-volume",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ]
    },
    {
      leafKey: "A2.5-C#059",
      code: "A2.5-C",
      chapterCode: "A2",
      sectionCode: "A2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "scalar-triple-volume",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ]
    },
    {
      leafKey: "A2.6-T#060",
      code: "A2.6-T",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "point-plane-distance",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ]
    },
    {
      leafKey: "A2.6-T#061",
      code: "A2.6-T",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ]
    },
    {
      leafKey: "A2.6-T#062",
      code: "A2.6-T",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613",
        "00000007-0000-4000-8000-000000000614",
        "00000007-0000-4000-8000-000000000615"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613",
        "00000007-0000-4000-8000-000000000614",
        "00000007-0000-4000-8000-000000000615"
      ]
    },
    {
      leafKey: "A2.6-D#063",
      code: "A2.6-D",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623",
        "00000007-0000-4000-8000-000000000624",
        "00000007-0000-4000-8000-000000000625"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623",
        "00000007-0000-4000-8000-000000000624",
        "00000007-0000-4000-8000-000000000625"
      ]
    },
    {
      leafKey: "A2.6-C#064",
      code: "A2.6-C",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633",
        "00000007-0000-4000-8000-000000000634",
        "00000007-0000-4000-8000-000000000635"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "point-plane-distance",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633",
        "00000007-0000-4000-8000-000000000634",
        "00000007-0000-4000-8000-000000000635"
      ]
    },
    {
      leafKey: "A2.7-A#065",
      code: "A2.7-A",
      chapterCode: "A2",
      sectionCode: "A2.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000641",
        "00000007-0000-4000-8000-000000000642",
        "00000007-0000-4000-8000-000000000643"
      ]
    },
    {
      leafKey: "A2.7-C#066",
      code: "A2.7-C",
      chapterCode: "A2",
      sectionCode: "A2.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000651",
        "00000007-0000-4000-8000-000000000652",
        "00000007-0000-4000-8000-000000000653"
      ]
    },
    {
      leafKey: "A2.P-Q#067",
      code: "A2.P-Q",
      chapterCode: "A2",
      sectionCode: "A2.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000661",
        "00000007-0000-4000-8000-000000000662",
        "00000007-0000-4000-8000-000000000663"
      ]
    }
  ]
};
