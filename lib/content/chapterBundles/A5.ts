import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000006",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A5",
    strand: "algebra",
    title: "Matrices",
    order: 6,
    topicIds: ["00000002-0000-4000-8000-000000000006"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A5",
        note: "A5"
      }
    ],
    summary: "Full-course study track for Matrices."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000006",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A5",
    strand: "algebra",
    course: "shared",
    title: "Matrices",
    summary:
      "matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. matrix multiplication and compatible dimensions. matrix arithmetic and systems of linear equations.",
    order: 6,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000005"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000123",
      "00000003-0000-4000-8000-000000000124",
      "00000003-0000-4000-8000-000000000125",
      "00000003-0000-4000-8000-000000000126",
      "00000003-0000-4000-8000-000000000127",
      "00000003-0000-4000-8000-000000000128",
      "00000003-0000-4000-8000-000000000129",
      "00000003-0000-4000-8000-000000000130",
      "00000003-0000-4000-8000-000000000131",
      "00000003-0000-4000-8000-000000000132",
      "00000003-0000-4000-8000-000000000133",
      "00000003-0000-4000-8000-000000000134",
      "00000003-0000-4000-8000-000000000135",
      "00000003-0000-4000-8000-000000000136",
      "00000003-0000-4000-8000-000000000137",
      "00000003-0000-4000-8000-000000000138",
      "00000003-0000-4000-8000-000000000139",
      "00000003-0000-4000-8000-000000000140",
      "00000003-0000-4000-8000-000000000141",
      "00000003-0000-4000-8000-000000000142",
      "00000003-0000-4000-8000-000000000143",
      "00000003-0000-4000-8000-000000000144",
      "00000003-0000-4000-8000-000000000145",
      "00000003-0000-4000-8000-000000000146",
      "00000003-0000-4000-8000-000000000147"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A5",
        note: "A5"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.1-D",
      title: "Definitions: matrix size/order",
      order: 123,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001221",
        "00000007-0000-4000-8000-000000001222",
        "00000007-0000-4000-8000-000000001223",
        "00000007-0000-4000-8000-000000001224",
        "00000007-0000-4000-8000-000000001225"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.1 Matrix arithmetic and algebra and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.1-T",
      title: "Subtopic: matrix multiplication and compatible dimensions",
      order: 124,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001231",
        "00000007-0000-4000-8000-000000001232",
        "00000007-0000-4000-8000-000000001233",
        "00000007-0000-4000-8000-000000001234",
        "00000007-0000-4000-8000-000000001235"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. matrix multiplication and compatible dimensions. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.1 Matrix arithmetic and algebra and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.1-T",
      title: "Subtopic: matrix arithmetic and systems of linear equations",
      order: 125,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001241",
        "00000007-0000-4000-8000-000000001242",
        "00000007-0000-4000-8000-000000001243",
        "00000007-0000-4000-8000-000000001244",
        "00000007-0000-4000-8000-000000001245"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. matrix arithmetic and systems of linear equations. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.1 Matrix arithmetic and algebra and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000126",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.1-H",
      title:
        "Theorem/proposition family: matrix addition and scalar multiplication laws",
      order: 126,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001251",
        "00000007-0000-4000-8000-000000001252",
        "00000007-0000-4000-8000-000000001253",
        "00000007-0000-4000-8000-000000001254",
        "00000007-0000-4000-8000-000000001255"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.1 Matrix arithmetic and algebra and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000127",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.1-C",
      title: "Worked examples: perform matrix arithmetic",
      order: 127,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001261",
        "00000007-0000-4000-8000-000000001262",
        "00000007-0000-4000-8000-000000001263",
        "00000007-0000-4000-8000-000000001264",
        "00000007-0000-4000-8000-000000001265"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.1 Matrix arithmetic and algebra and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000128",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.2-D",
      title: "Definitions: transpose of a matrix",
      order: 128,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001271",
        "00000007-0000-4000-8000-000000001272",
        "00000007-0000-4000-8000-000000001273",
        "00000007-0000-4000-8000-000000001274",
        "00000007-0000-4000-8000-000000001275"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. transpose of a matrix; symmetric matrix; skew-symmetric matrix. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.2 Transpose and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000129",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.2-T",
      title:
        "Subtopic: uses of transposes in dot products, products, and symmetry checks",
      order: 129,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001281",
        "00000007-0000-4000-8000-000000001282",
        "00000007-0000-4000-8000-000000001283"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. uses of transposes in dot products, products, and symmetry checks. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.2 Transpose and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000130",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.2-H",
      title: "Theorem/proposition family: transpose of a transpose",
      order: 130,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001291",
        "00000007-0000-4000-8000-000000001292",
        "00000007-0000-4000-8000-000000001293",
        "00000007-0000-4000-8000-000000001294",
        "00000007-0000-4000-8000-000000001295"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. transpose of a transpose; transpose properties for sums, scalar multiples, and products. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.2 Transpose and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.2-C",
      title: "Worked examples: calculate transposes",
      order: 131,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001301",
        "00000007-0000-4000-8000-000000001302",
        "00000007-0000-4000-8000-000000001303",
        "00000007-0000-4000-8000-000000001304",
        "00000007-0000-4000-8000-000000001305"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. calculate transposes; use transpose identities. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.2 Transpose and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.3-D",
      title: "Definitions: inverse of a matrix",
      order: 132,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001311",
        "00000007-0000-4000-8000-000000001312",
        "00000007-0000-4000-8000-000000001313",
        "00000007-0000-4000-8000-000000001314",
        "00000007-0000-4000-8000-000000001315"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.3-T",
      title:
        "Subtopic: useful properties of inverses, including square-matrix requirement, inverse of in...",
      order: 133,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001321",
        "00000007-0000-4000-8000-000000001322",
        "00000007-0000-4000-8000-000000001323",
        "00000007-0000-4000-8000-000000001324",
        "00000007-0000-4000-8000-000000001325"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.3-T",
      title: "Subtopic: calculating the inverse of a matrix by row-reducing (A | I)",
      order: 134,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001331",
        "00000007-0000-4000-8000-000000001332",
        "00000007-0000-4000-8000-000000001333",
        "00000007-0000-4000-8000-000000001334",
        "00000007-0000-4000-8000-000000001335"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. calculating the inverse of a matrix by row-reducing (A | I). Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.3-T",
      title: "Subtopic: inverse of a 2 x 2 matrix",
      order: 135,
      contentType: "theorem",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001341",
        "00000007-0000-4000-8000-000000001342",
        "00000007-0000-4000-8000-000000001343",
        "00000007-0000-4000-8000-000000001344",
        "00000007-0000-4000-8000-000000001345"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. inverse of a 2 x 2 matrix. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000136",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.3-T",
      title:
        "Subtopic: inverses and solution of Ax = b, including when inverse methods are valid and whe...",
      order: 136,
      contentType: "application",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001351",
        "00000007-0000-4000-8000-000000001352",
        "00000007-0000-4000-8000-000000001353",
        "00000007-0000-4000-8000-000000001354",
        "00000007-0000-4000-8000-000000001355"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000137",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.3-H",
      title: "Theorems/proposition family: left and right inverse agreement",
      order: 137,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001361",
        "00000007-0000-4000-8000-000000001362",
        "00000007-0000-4000-8000-000000001363",
        "00000007-0000-4000-8000-000000001364",
        "00000007-0000-4000-8000-000000001365"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000138",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.3-C",
      title: "Worked examples: test invertibility",
      order: 138,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001371",
        "00000007-0000-4000-8000-000000001372",
        "00000007-0000-4000-8000-000000001373",
        "00000007-0000-4000-8000-000000001374",
        "00000007-0000-4000-8000-000000001375"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000139",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.4-D",
      title: "Definitions: determinant",
      order: 139,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001381",
        "00000007-0000-4000-8000-000000001382",
        "00000007-0000-4000-8000-000000001383",
        "00000007-0000-4000-8000-000000001384",
        "00000007-0000-4000-8000-000000001385"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000140",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.4-T",
      title:
        "Subtopic: definition of a determinant through minors and recursive expansion",
      order: 140,
      contentType: "definition",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001391",
        "00000007-0000-4000-8000-000000001392",
        "00000007-0000-4000-8000-000000001393",
        "00000007-0000-4000-8000-000000001394",
        "00000007-0000-4000-8000-000000001395"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. definition of a determinant through minors and recursive expansion. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.4-T",
      title:
        "Subtopic: properties of determinants, including row-operation effects and determinant of a ...",
      order: 141,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001401",
        "00000007-0000-4000-8000-000000001402",
        "00000007-0000-4000-8000-000000001403",
        "00000007-0000-4000-8000-000000001404",
        "00000007-0000-4000-8000-000000001405"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. properties of determinants, including row-operation effects and determinant of a product. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.4-T",
      title:
        "Subtopic: efficient numerical evaluation of determinants using row-echelon form",
      order: 142,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001411",
        "00000007-0000-4000-8000-000000001412",
        "00000007-0000-4000-8000-000000001413",
        "00000007-0000-4000-8000-000000001414",
        "00000007-0000-4000-8000-000000001415"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. efficient numerical evaluation of determinants using row-echelon form. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.4-T",
      title:
        "Subtopic: determinants and solutions of Ax = b, including determinant tests for invertibility",
      order: 143,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001421",
        "00000007-0000-4000-8000-000000001422",
        "00000007-0000-4000-8000-000000001423",
        "00000007-0000-4000-8000-000000001424",
        "00000007-0000-4000-8000-000000001425"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. determinants and solutions of Ax = b, including determinant tests for invertibility. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.4-H",
      title: "Theorem/proposition family: determinant properties",
      order: 144,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001431",
        "00000007-0000-4000-8000-000000001432",
        "00000007-0000-4000-8000-000000001433",
        "00000007-0000-4000-8000-000000001434",
        "00000007-0000-4000-8000-000000001435"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.4-C",
      title: "Worked examples: compute determinants directly and by row reduction",
      order: 145,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000146",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.5-A",
      title:
        "Application: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving ...",
      order: 146,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001451",
        "00000007-0000-4000-8000-000000001452",
        "00000007-0000-4000-8000-000000001453"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.5 Matrices and Maple and is included as an exam-ready study unit for A5. Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000147",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      code: "A5.P-Q",
      title:
        "Practice categories: matrix operations, products, transpose, inverse, determinants, systems, applicati...",
      order: 147,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001461",
        "00000007-0000-4000-8000-000000001462",
        "00000007-0000-4000-8000-000000001463"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. matrix operations, products, transpose, inverse, determinants, systems, applications, Maple. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.P Problems for Chapter 5 and is included as an exam-ready study unit for A5. Matrices."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000123",
      inventoryCode: "A5.1-D",
      kind: "definition",
      title: "A5.1-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.1 Matrix arithmetic and algebra and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001221",
        "00000007-0000-4000-8000-000000001222",
        "00000007-0000-4000-8000-000000001223",
        "00000007-0000-4000-8000-000000001224",
        "00000007-0000-4000-8000-000000001225"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      inventoryCode: "A5.1-T",
      kind: "computation",
      title: "A5.1-T Subtopic",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. matrix multiplication and compatible dimensions. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.1 Matrix arithmetic and algebra and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001231",
        "00000007-0000-4000-8000-000000001232",
        "00000007-0000-4000-8000-000000001233",
        "00000007-0000-4000-8000-000000001234",
        "00000007-0000-4000-8000-000000001235"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      inventoryCode: "A5.1-T",
      kind: "application",
      title: "A5.1-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. matrix arithmetic and systems of linear equations. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.1 Matrix arithmetic and algebra and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001241",
        "00000007-0000-4000-8000-000000001242",
        "00000007-0000-4000-8000-000000001243",
        "00000007-0000-4000-8000-000000001244",
        "00000007-0000-4000-8000-000000001245"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000126",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000126",
      inventoryCode: "A5.1-H",
      kind: "theorem",
      title: "A5.1-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.1 Matrix arithmetic and algebra and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001251",
        "00000007-0000-4000-8000-000000001252",
        "00000007-0000-4000-8000-000000001253",
        "00000007-0000-4000-8000-000000001254",
        "00000007-0000-4000-8000-000000001255"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000127",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      inventoryCode: "A5.1-C",
      kind: "computation",
      title: "A5.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.1 Matrix arithmetic and algebra and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001261",
        "00000007-0000-4000-8000-000000001262",
        "00000007-0000-4000-8000-000000001263",
        "00000007-0000-4000-8000-000000001264",
        "00000007-0000-4000-8000-000000001265"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000128",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      inventoryCode: "A5.2-D",
      kind: "definition",
      title: "A5.2-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. transpose of a matrix; symmetric matrix; skew-symmetric matrix. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.2 Transpose and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001271",
        "00000007-0000-4000-8000-000000001272",
        "00000007-0000-4000-8000-000000001273",
        "00000007-0000-4000-8000-000000001274",
        "00000007-0000-4000-8000-000000001275"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000129",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000129",
      inventoryCode: "A5.2-T",
      kind: "application",
      title: "A5.2-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. uses of transposes in dot products, products, and symmetry checks. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.2 Transpose and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001281",
        "00000007-0000-4000-8000-000000001282",
        "00000007-0000-4000-8000-000000001283"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000130",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      inventoryCode: "A5.2-H",
      kind: "theorem",
      title: "A5.2-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. transpose of a transpose; transpose properties for sums, scalar multiples, and products. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.2 Transpose and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000001291",
        "00000007-0000-4000-8000-000000001292",
        "00000007-0000-4000-8000-000000001293",
        "00000007-0000-4000-8000-000000001294",
        "00000007-0000-4000-8000-000000001295"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      inventoryCode: "A5.2-C",
      kind: "computation",
      title: "A5.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. calculate transposes; use transpose identities. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.2 Transpose and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001301",
        "00000007-0000-4000-8000-000000001302",
        "00000007-0000-4000-8000-000000001303",
        "00000007-0000-4000-8000-000000001304",
        "00000007-0000-4000-8000-000000001305"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      inventoryCode: "A5.3-D",
      kind: "definition",
      title: "A5.3-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001311",
        "00000007-0000-4000-8000-000000001312",
        "00000007-0000-4000-8000-000000001313",
        "00000007-0000-4000-8000-000000001314",
        "00000007-0000-4000-8000-000000001315"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      inventoryCode: "A5.3-T",
      kind: "theorem",
      title: "A5.3-T Subtopic",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001321",
        "00000007-0000-4000-8000-000000001322",
        "00000007-0000-4000-8000-000000001323",
        "00000007-0000-4000-8000-000000001324",
        "00000007-0000-4000-8000-000000001325"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      inventoryCode: "A5.3-T",
      kind: "computation",
      title: "A5.3-T Subtopic",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. calculating the inverse of a matrix by row-reducing (A | I). Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001331",
        "00000007-0000-4000-8000-000000001332",
        "00000007-0000-4000-8000-000000001333",
        "00000007-0000-4000-8000-000000001334",
        "00000007-0000-4000-8000-000000001335"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      inventoryCode: "A5.3-T",
      kind: "theorem",
      title: "A5.3-T Subtopic",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. inverse of a 2 x 2 matrix. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001341",
        "00000007-0000-4000-8000-000000001342",
        "00000007-0000-4000-8000-000000001343",
        "00000007-0000-4000-8000-000000001344",
        "00000007-0000-4000-8000-000000001345"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000136",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      inventoryCode: "A5.3-T",
      kind: "application",
      title: "A5.3-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "parameter-gaussian-trainer",
      questionIds: [
        "00000007-0000-4000-8000-000000001351",
        "00000007-0000-4000-8000-000000001352",
        "00000007-0000-4000-8000-000000001353",
        "00000007-0000-4000-8000-000000001354",
        "00000007-0000-4000-8000-000000001355"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000137",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      inventoryCode: "A5.3-H",
      kind: "theorem",
      title: "A5.3-H Theorems/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "parameter-gaussian-trainer",
      questionIds: [
        "00000007-0000-4000-8000-000000001361",
        "00000007-0000-4000-8000-000000001362",
        "00000007-0000-4000-8000-000000001363",
        "00000007-0000-4000-8000-000000001364",
        "00000007-0000-4000-8000-000000001365"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000138",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      inventoryCode: "A5.3-C",
      kind: "computation",
      title: "A5.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.3 Inverse and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "parameter-gaussian-trainer",
      questionIds: [
        "00000007-0000-4000-8000-000000001371",
        "00000007-0000-4000-8000-000000001372",
        "00000007-0000-4000-8000-000000001373",
        "00000007-0000-4000-8000-000000001374",
        "00000007-0000-4000-8000-000000001375"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000139",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      inventoryCode: "A5.4-D",
      kind: "definition",
      title: "A5.4-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "scalar-triple-volume",
      questionIds: [
        "00000007-0000-4000-8000-000000001381",
        "00000007-0000-4000-8000-000000001382",
        "00000007-0000-4000-8000-000000001383",
        "00000007-0000-4000-8000-000000001384",
        "00000007-0000-4000-8000-000000001385"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000140",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      inventoryCode: "A5.4-T",
      kind: "definition",
      title: "A5.4-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. definition of a determinant through minors and recursive expansion. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001391",
        "00000007-0000-4000-8000-000000001392",
        "00000007-0000-4000-8000-000000001393",
        "00000007-0000-4000-8000-000000001394",
        "00000007-0000-4000-8000-000000001395"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      inventoryCode: "A5.4-T",
      kind: "theorem",
      title: "A5.4-T Subtopic",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. properties of determinants, including row-operation effects and determinant of a product. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001401",
        "00000007-0000-4000-8000-000000001402",
        "00000007-0000-4000-8000-000000001403",
        "00000007-0000-4000-8000-000000001404",
        "00000007-0000-4000-8000-000000001405"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      inventoryCode: "A5.4-T",
      kind: "computation",
      title: "A5.4-T Subtopic",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. efficient numerical evaluation of determinants using row-echelon form. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001411",
        "00000007-0000-4000-8000-000000001412",
        "00000007-0000-4000-8000-000000001413",
        "00000007-0000-4000-8000-000000001414",
        "00000007-0000-4000-8000-000000001415"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      inventoryCode: "A5.4-T",
      kind: "application",
      title: "A5.4-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. determinants and solutions of Ax = b, including determinant tests for invertibility. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001421",
        "00000007-0000-4000-8000-000000001422",
        "00000007-0000-4000-8000-000000001423",
        "00000007-0000-4000-8000-000000001424",
        "00000007-0000-4000-8000-000000001425"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      inventoryCode: "A5.4-H",
      kind: "theorem",
      title: "A5.4-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001431",
        "00000007-0000-4000-8000-000000001432",
        "00000007-0000-4000-8000-000000001433",
        "00000007-0000-4000-8000-000000001434",
        "00000007-0000-4000-8000-000000001435"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      inventoryCode: "A5.4-C",
      kind: "computation",
      title: "A5.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.4 Determinants and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "parameter-gaussian-trainer",
      questionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000146",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      inventoryCode: "A5.5-A",
      kind: "application",
      title: "A5.5-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.5 Matrices and Maple and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001451",
        "00000007-0000-4000-8000-000000001452",
        "00000007-0000-4000-8000-000000001453"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000147",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      inventoryCode: "A5.P-Q",
      kind: "computation",
      title: "A5.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. matrix operations, products, transpose, inverse, determinants, systems, applications, Maple. Core method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first. Formal anchor: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$. Common trap: Multiplying matrices in an invalid order. Exam move: Check dimensions and determinant conditions before computing. This lesson is tied to A5.P Problems for Chapter 5 and is included as an exam-ready study unit for A5. Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001461",
        "00000007-0000-4000-8000-000000001462",
        "00000007-0000-4000-8000-000000001463"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000123",
      inventoryCode: "A5.1-D",
      title: "Worked example for A5.1-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix.",
      stepsMarkdown: [
        "Identify the item as a definition task from A5.1 Matrix arithmetic and algebra.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      inventoryCode: "A5.1-T",
      title: "Worked example for A5.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: matrix multiplication and compatible dimensions.",
      stepsMarkdown: [
        "Identify the item as a computation task from A5.1 Matrix arithmetic and algebra.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      inventoryCode: "A5.1-T",
      title: "Worked example for A5.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: matrix arithmetic and systems of linear equations.",
      stepsMarkdown: [
        "Identify the item as a application task from A5.1 Matrix arithmetic and algebra.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000126",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000126",
      inventoryCode: "A5.1-H",
      title: "Worked example for A5.1-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A5.1 Matrix arithmetic and algebra.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000127",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      inventoryCode: "A5.1-C",
      title: "Worked example for A5.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products.",
      stepsMarkdown: [
        "Identify the item as a computation task from A5.1 Matrix arithmetic and algebra.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000128",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      inventoryCode: "A5.2-D",
      title: "Worked example for A5.2-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: transpose of a matrix; symmetric matrix; skew-symmetric matrix.",
      stepsMarkdown: [
        "Identify the item as a definition task from A5.2 Transpose.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000129",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000129",
      inventoryCode: "A5.2-T",
      title: "Worked example for A5.2-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: uses of transposes in dot products, products, and symmetry checks.",
      stepsMarkdown: [
        "Identify the item as a application task from A5.2 Transpose.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000130",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      inventoryCode: "A5.2-H",
      title: "Worked example for A5.2-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: transpose of a transpose; transpose properties for sums, scalar multiples, and products.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A5.2 Transpose.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      inventoryCode: "A5.2-C",
      title: "Worked example for A5.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: calculate transposes; use transpose identities.",
      stepsMarkdown: [
        "Identify the item as a computation task from A5.2 Transpose.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      inventoryCode: "A5.3-D",
      title: "Worked example for A5.3-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: inverse of a matrix; left inverse; right inverse; invertible/singular matrix.",
      stepsMarkdown: [
        "Identify the item as a definition task from A5.3 Inverse.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      inventoryCode: "A5.3-T",
      title: "Worked example for A5.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A5.3 Inverse.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      inventoryCode: "A5.3-T",
      title: "Worked example for A5.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: calculating the inverse of a matrix by row-reducing (A | I).",
      stepsMarkdown: [
        "Identify the item as a computation task from A5.3 Inverse.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      inventoryCode: "A5.3-T",
      title: "Worked example for A5.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: inverse of a 2 x 2 matrix.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A5.3 Inverse.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000136",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      inventoryCode: "A5.3-T",
      title: "Worked example for A5.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable.",
      stepsMarkdown: [
        "Identify the item as a application task from A5.3 Inverse.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000137",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      inventoryCode: "A5.3-H",
      title: "Worked example for A5.3-H",
      promptMarkdown:
        "Use the notes' theorems/proposition family material to handle: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A5.3 Inverse.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000138",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      inventoryCode: "A5.3-C",
      title: "Worked example for A5.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses.",
      stepsMarkdown: [
        "Identify the item as a computation task from A5.3 Inverse.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000139",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      inventoryCode: "A5.4-D",
      title: "Worked example for A5.4-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used.",
      stepsMarkdown: [
        "Identify the item as a definition task from A5.4 Determinants.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000140",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      inventoryCode: "A5.4-T",
      title: "Worked example for A5.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: definition of a determinant through minors and recursive expansion.",
      stepsMarkdown: [
        "Identify the item as a definition task from A5.4 Determinants.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      inventoryCode: "A5.4-T",
      title: "Worked example for A5.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: properties of determinants, including row-operation effects and determinant of a product.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A5.4 Determinants.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      inventoryCode: "A5.4-T",
      title: "Worked example for A5.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: efficient numerical evaluation of determinants using row-echelon form.",
      stepsMarkdown: [
        "Identify the item as a computation task from A5.4 Determinants.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      inventoryCode: "A5.4-T",
      title: "Worked example for A5.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: determinants and solutions of Ax = b, including determinant tests for invertibility.",
      stepsMarkdown: [
        "Identify the item as a application task from A5.4 Determinants.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      inventoryCode: "A5.4-H",
      title: "Worked example for A5.4-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A5.4 Determinants.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      inventoryCode: "A5.4-C",
      title: "Worked example for A5.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems.",
      stepsMarkdown: [
        "Identify the item as a computation task from A5.4 Determinants.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000146",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      inventoryCode: "A5.5-A",
      title: "Worked example for A5.5-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems.",
      stepsMarkdown: [
        "Identify the item as a application task from A5.5 Matrices and Maple.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000147",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      inventoryCode: "A5.P-Q",
      title: "Worked example for A5.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from A5.P Problems for Chapter 5.",
        "Write the formal anchor first: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check dimensions and determinant conditions before computing."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000123",
      inventoryCode: "A5.1-D",
      title: "Practice set: A5.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001221",
        "00000007-0000-4000-8000-000000001222",
        "00000007-0000-4000-8000-000000001223",
        "00000007-0000-4000-8000-000000001224",
        "00000007-0000-4000-8000-000000001225"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      inventoryCode: "A5.1-T",
      title: "Practice set: A5.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001231",
        "00000007-0000-4000-8000-000000001232",
        "00000007-0000-4000-8000-000000001233",
        "00000007-0000-4000-8000-000000001234",
        "00000007-0000-4000-8000-000000001235"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      inventoryCode: "A5.1-T",
      title: "Practice set: A5.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001241",
        "00000007-0000-4000-8000-000000001242",
        "00000007-0000-4000-8000-000000001243",
        "00000007-0000-4000-8000-000000001244",
        "00000007-0000-4000-8000-000000001245"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000126",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000126",
      inventoryCode: "A5.1-H",
      title: "Practice set: A5.1-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001251",
        "00000007-0000-4000-8000-000000001252",
        "00000007-0000-4000-8000-000000001253",
        "00000007-0000-4000-8000-000000001254",
        "00000007-0000-4000-8000-000000001255"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000127",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      inventoryCode: "A5.1-C",
      title: "Practice set: A5.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001261",
        "00000007-0000-4000-8000-000000001262",
        "00000007-0000-4000-8000-000000001263",
        "00000007-0000-4000-8000-000000001264",
        "00000007-0000-4000-8000-000000001265"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000128",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      inventoryCode: "A5.2-D",
      title: "Practice set: A5.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001271",
        "00000007-0000-4000-8000-000000001272",
        "00000007-0000-4000-8000-000000001273",
        "00000007-0000-4000-8000-000000001274",
        "00000007-0000-4000-8000-000000001275"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000129",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000129",
      inventoryCode: "A5.2-T",
      title: "Practice set: A5.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001281",
        "00000007-0000-4000-8000-000000001282",
        "00000007-0000-4000-8000-000000001283"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000130",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      inventoryCode: "A5.2-H",
      title: "Practice set: A5.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001291",
        "00000007-0000-4000-8000-000000001292",
        "00000007-0000-4000-8000-000000001293",
        "00000007-0000-4000-8000-000000001294",
        "00000007-0000-4000-8000-000000001295"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      inventoryCode: "A5.2-C",
      title: "Practice set: A5.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001301",
        "00000007-0000-4000-8000-000000001302",
        "00000007-0000-4000-8000-000000001303",
        "00000007-0000-4000-8000-000000001304",
        "00000007-0000-4000-8000-000000001305"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      inventoryCode: "A5.3-D",
      title: "Practice set: A5.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001311",
        "00000007-0000-4000-8000-000000001312",
        "00000007-0000-4000-8000-000000001313",
        "00000007-0000-4000-8000-000000001314",
        "00000007-0000-4000-8000-000000001315"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      inventoryCode: "A5.3-T",
      title: "Practice set: A5.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001321",
        "00000007-0000-4000-8000-000000001322",
        "00000007-0000-4000-8000-000000001323",
        "00000007-0000-4000-8000-000000001324",
        "00000007-0000-4000-8000-000000001325"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      inventoryCode: "A5.3-T",
      title: "Practice set: A5.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001331",
        "00000007-0000-4000-8000-000000001332",
        "00000007-0000-4000-8000-000000001333",
        "00000007-0000-4000-8000-000000001334",
        "00000007-0000-4000-8000-000000001335"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      inventoryCode: "A5.3-T",
      title: "Practice set: A5.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001341",
        "00000007-0000-4000-8000-000000001342",
        "00000007-0000-4000-8000-000000001343",
        "00000007-0000-4000-8000-000000001344",
        "00000007-0000-4000-8000-000000001345"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000136",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      inventoryCode: "A5.3-T",
      title: "Practice set: A5.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001351",
        "00000007-0000-4000-8000-000000001352",
        "00000007-0000-4000-8000-000000001353",
        "00000007-0000-4000-8000-000000001354",
        "00000007-0000-4000-8000-000000001355"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000137",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      inventoryCode: "A5.3-H",
      title: "Practice set: A5.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001361",
        "00000007-0000-4000-8000-000000001362",
        "00000007-0000-4000-8000-000000001363",
        "00000007-0000-4000-8000-000000001364",
        "00000007-0000-4000-8000-000000001365"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000138",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      inventoryCode: "A5.3-C",
      title: "Practice set: A5.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001371",
        "00000007-0000-4000-8000-000000001372",
        "00000007-0000-4000-8000-000000001373",
        "00000007-0000-4000-8000-000000001374",
        "00000007-0000-4000-8000-000000001375"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000139",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      inventoryCode: "A5.4-D",
      title: "Practice set: A5.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001381",
        "00000007-0000-4000-8000-000000001382",
        "00000007-0000-4000-8000-000000001383",
        "00000007-0000-4000-8000-000000001384",
        "00000007-0000-4000-8000-000000001385"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000140",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      inventoryCode: "A5.4-T",
      title: "Practice set: A5.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001391",
        "00000007-0000-4000-8000-000000001392",
        "00000007-0000-4000-8000-000000001393",
        "00000007-0000-4000-8000-000000001394",
        "00000007-0000-4000-8000-000000001395"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      inventoryCode: "A5.4-T",
      title: "Practice set: A5.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001401",
        "00000007-0000-4000-8000-000000001402",
        "00000007-0000-4000-8000-000000001403",
        "00000007-0000-4000-8000-000000001404",
        "00000007-0000-4000-8000-000000001405"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      inventoryCode: "A5.4-T",
      title: "Practice set: A5.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001411",
        "00000007-0000-4000-8000-000000001412",
        "00000007-0000-4000-8000-000000001413",
        "00000007-0000-4000-8000-000000001414",
        "00000007-0000-4000-8000-000000001415"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      inventoryCode: "A5.4-T",
      title: "Practice set: A5.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001421",
        "00000007-0000-4000-8000-000000001422",
        "00000007-0000-4000-8000-000000001423",
        "00000007-0000-4000-8000-000000001424",
        "00000007-0000-4000-8000-000000001425"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      inventoryCode: "A5.4-H",
      title: "Practice set: A5.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001431",
        "00000007-0000-4000-8000-000000001432",
        "00000007-0000-4000-8000-000000001433",
        "00000007-0000-4000-8000-000000001434",
        "00000007-0000-4000-8000-000000001435"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      inventoryCode: "A5.4-C",
      title: "Practice set: A5.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000146",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      inventoryCode: "A5.5-A",
      title: "Practice set: A5.5-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001451",
        "00000007-0000-4000-8000-000000001452",
        "00000007-0000-4000-8000-000000001453"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000147",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000006",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      inventoryCode: "A5.P-Q",
      title: "Practice set: A5.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000001461",
        "00000007-0000-4000-8000-000000001462",
        "00000007-0000-4000-8000-000000001463"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000123",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.1-D: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Check dimensions and determinant conditions before computing.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-D as a definition study unit: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      tags: ["A5", "A5.1", "definition", "A5.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000123",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.1-D: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-D as a definition study unit: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      tags: ["A5", "A5.1", "definition", "A5.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000123",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.1-D: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001223-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001223-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001223-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001223-3"]
      },
      hints: [
        "Use the definition role and the section A5.1 Matrix arithmetic and algebra.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.1-D as a definition study unit: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      tags: ["A5", "A5.1", "definition", "A5.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000123",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.1-D: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-D as a definition study unit: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      tags: ["A5", "A5.1", "definition", "A5.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000123",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.1-D: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-D as a definition study unit: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      tags: ["A5", "A5.1", "definition", "A5.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.1-T: matrix multiplication and compatible dimensions. Check dimensions and determinant conditions before computing.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-T as a computation study unit: matrix multiplication and compatible dimensions. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: ["A5", "A5.1", "computation", "A5.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.1-T: matrix multiplication and compatible dimensions. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-T as a computation study unit: matrix multiplication and compatible dimensions. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: ["A5", "A5.1", "computation", "A5.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.1-T: matrix multiplication and compatible dimensions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001233-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001233-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001233-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001233-3"]
      },
      hints: [
        "Use the computation role and the section A5.1 Matrix arithmetic and algebra.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.1-T as a computation study unit: matrix multiplication and compatible dimensions. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: ["A5", "A5.1", "computation", "A5.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.1-T: matrix multiplication and compatible dimensions. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-T as a computation study unit: matrix multiplication and compatible dimensions. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: ["A5", "A5.1", "computation", "A5.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.1-T: matrix multiplication and compatible dimensions. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-T as a computation study unit: matrix multiplication and compatible dimensions. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: ["A5", "A5.1", "computation", "A5.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.1-T: matrix arithmetic and systems of linear equations. Check dimensions and determinant conditions before computing.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-T as a application study unit: matrix arithmetic and systems of linear equations. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: ["A5", "A5.1", "application", "A5.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A5.1-T: matrix arithmetic and systems of linear equations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 6],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-T as a application study unit: matrix arithmetic and systems of linear equations. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,6)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: ["A5", "A5.1", "application", "A5.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.1-T: matrix arithmetic and systems of linear equations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001243-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001243-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001243-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001243-3"]
      },
      hints: [
        "Use the application role and the section A5.1 Matrix arithmetic and algebra.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.1-T as a application study unit: matrix arithmetic and systems of linear equations. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: ["A5", "A5.1", "application", "A5.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A5.1-T: matrix arithmetic and systems of linear equations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 6],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-T as a application study unit: matrix arithmetic and systems of linear equations. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,6)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: ["A5", "A5.1", "application", "A5.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A5.1-T: matrix arithmetic and systems of linear equations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 6],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-T as a application study unit: matrix arithmetic and systems of linear equations. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,6)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: ["A5", "A5.1", "application", "A5.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000126",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.1-H: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Check dimensions and determinant conditions before computing.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-H as a theorem study unit: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      tags: ["A5", "A5.1", "theorem", "A5.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000126",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.1-H: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-H as a theorem study unit: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      tags: ["A5", "A5.1", "theorem", "A5.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000126",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.1-H: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001253-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001253-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001253-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001253-3"]
      },
      hints: [
        "Use the theorem role and the section A5.1 Matrix arithmetic and algebra.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.1-H as a theorem study unit: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      tags: ["A5", "A5.1", "theorem", "A5.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000126",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.1-H: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-H as a theorem study unit: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      tags: ["A5", "A5.1", "theorem", "A5.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000126",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.1-H: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-H as a theorem study unit: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      tags: ["A5", "A5.1", "theorem", "A5.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.1-C: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Check dimensions and determinant conditions before computing.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-C as a computation study unit: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      tags: ["A5", "A5.1", "computation", "A5.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.1-C: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-C as a computation study unit: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      tags: ["A5", "A5.1", "computation", "A5.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.1-C: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001263-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001263-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001263-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001263-3"]
      },
      hints: [
        "Use the computation role and the section A5.1 Matrix arithmetic and algebra.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.1-C as a computation study unit: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      tags: ["A5", "A5.1", "computation", "A5.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.1-C: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-C as a computation study unit: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      tags: ["A5", "A5.1", "computation", "A5.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.1-C: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.1 Matrix arithmetic and algebra.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.1-C as a computation study unit: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      tags: ["A5", "A5.1", "computation", "A5.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.2-D: transpose of a matrix; symmetric matrix; skew-symmetric matrix. Check dimensions and determinant conditions before computing.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-D as a definition study unit: transpose of a matrix; symmetric matrix; skew-symmetric matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      tags: ["A5", "A5.2", "definition", "A5.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.2-D: transpose of a matrix; symmetric matrix; skew-symmetric matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-D as a definition study unit: transpose of a matrix; symmetric matrix; skew-symmetric matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      tags: ["A5", "A5.2", "definition", "A5.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.2-D: transpose of a matrix; symmetric matrix; skew-symmetric matrix. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001273-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001273-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001273-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001273-3"]
      },
      hints: [
        "Use the definition role and the section A5.2 Transpose.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.2-D as a definition study unit: transpose of a matrix; symmetric matrix; skew-symmetric matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      tags: ["A5", "A5.2", "definition", "A5.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.2-D: transpose of a matrix; symmetric matrix; skew-symmetric matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-D as a definition study unit: transpose of a matrix; symmetric matrix; skew-symmetric matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      tags: ["A5", "A5.2", "definition", "A5.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.2-D: transpose of a matrix; symmetric matrix; skew-symmetric matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-D as a definition study unit: transpose of a matrix; symmetric matrix; skew-symmetric matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      tags: ["A5", "A5.2", "definition", "A5.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000129",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A5.2-T: uses of transposes in dot products, products, and symmetry checks. Check dimensions and determinant conditions before computing.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-T as a application study unit: uses of transposes in dot products, products, and symmetry checks. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ],
      tags: ["A5", "A5.2", "application", "A5.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000129",
      kind: "matrix",
      difficulty: 2,
      promptMarkdown:
        "Matrix answer. A5.2-T: uses of transposes in dot products, products, and symmetry checks. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 3],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-T as a application study unit: uses of transposes in dot products, products, and symmetry checks. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ],
      tags: ["A5", "A5.2", "application", "A5.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000129",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A5.2-T: uses of transposes in dot products, products, and symmetry checks. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001283-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001283-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001283-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001283-3"]
      },
      hints: [
        "Use the application role and the section A5.2 Transpose.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.2-T as a application study unit: uses of transposes in dot products, products, and symmetry checks. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ],
      tags: ["A5", "A5.2", "application", "A5.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.2-H: transpose of a transpose; transpose properties for sums, scalar multiples, and products. Check dimensions and determinant conditions before computing.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-H as a theorem study unit: transpose of a transpose; transpose properties for sums, scalar multiples, and products. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      tags: ["A5", "A5.2", "theorem", "A5.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.2-H: transpose of a transpose; transpose properties for sums, scalar multiples, and products. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-H as a theorem study unit: transpose of a transpose; transpose properties for sums, scalar multiples, and products. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      tags: ["A5", "A5.2", "theorem", "A5.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.2-H: transpose of a transpose; transpose properties for sums, scalar multiples, and products. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001293-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001293-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001293-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001293-3"]
      },
      hints: [
        "Use the theorem role and the section A5.2 Transpose.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.2-H as a theorem study unit: transpose of a transpose; transpose properties for sums, scalar multiples, and products. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      tags: ["A5", "A5.2", "theorem", "A5.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.2-H: transpose of a transpose; transpose properties for sums, scalar multiples, and products. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-H as a theorem study unit: transpose of a transpose; transpose properties for sums, scalar multiples, and products. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      tags: ["A5", "A5.2", "theorem", "A5.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.2-H: transpose of a transpose; transpose properties for sums, scalar multiples, and products. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-H as a theorem study unit: transpose of a transpose; transpose properties for sums, scalar multiples, and products. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      tags: ["A5", "A5.2", "theorem", "A5.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.2-C: calculate transposes; use transpose identities. Check dimensions and determinant conditions before computing.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-C as a computation study unit: calculate transposes; use transpose identities. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      tags: ["A5", "A5.2", "computation", "A5.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.2-C: calculate transposes; use transpose identities. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-C as a computation study unit: calculate transposes; use transpose identities. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      tags: ["A5", "A5.2", "computation", "A5.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.2-C: calculate transposes; use transpose identities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001303-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001303-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001303-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001303-3"]
      },
      hints: [
        "Use the computation role and the section A5.2 Transpose.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.2-C as a computation study unit: calculate transposes; use transpose identities. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      tags: ["A5", "A5.2", "computation", "A5.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.2-C: calculate transposes; use transpose identities. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-C as a computation study unit: calculate transposes; use transpose identities. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      tags: ["A5", "A5.2", "computation", "A5.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.2-C: calculate transposes; use transpose identities. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.2 Transpose.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.2-C as a computation study unit: calculate transposes; use transpose identities. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      tags: ["A5", "A5.2", "computation", "A5.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.3-D: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Check dimensions and determinant conditions before computing.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-D as a definition study unit: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      tags: ["A5", "A5.3", "definition", "A5.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-D: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-D as a definition study unit: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      tags: ["A5", "A5.3", "definition", "A5.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.3-D: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001313-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001313-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001313-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001313-3"]
      },
      hints: [
        "Use the definition role and the section A5.3 Inverse.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.3-D as a definition study unit: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      tags: ["A5", "A5.3", "definition", "A5.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-D: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-D as a definition study unit: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      tags: ["A5", "A5.3", "definition", "A5.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-D: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-D as a definition study unit: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      tags: ["A5", "A5.3", "definition", "A5.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.3-T: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Check dimensions and determinant conditions before computing.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a theorem study unit: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-T: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a theorem study unit: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.3-T: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001323-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001323-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001323-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001323-3"]
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.3-T as a theorem study unit: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.3-T: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a theorem study unit: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.3-T: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a theorem study unit: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.3-T: calculating the inverse of a matrix by row-reducing (A | I). Check dimensions and determinant conditions before computing.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a computation study unit: calculating the inverse of a matrix by row-reducing (A | I). Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "computation", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-T: calculating the inverse of a matrix by row-reducing (A | I). Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a computation study unit: calculating the inverse of a matrix by row-reducing (A | I). Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "computation", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.3-T: calculating the inverse of a matrix by row-reducing (A | I). Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001333-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001333-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001333-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001333-3"]
      },
      hints: [
        "Use the computation role and the section A5.3 Inverse.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.3-T as a computation study unit: calculating the inverse of a matrix by row-reducing (A | I). Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "computation", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.3-T: calculating the inverse of a matrix by row-reducing (A | I). Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a computation study unit: calculating the inverse of a matrix by row-reducing (A | I). Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "computation", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.3-T: calculating the inverse of a matrix by row-reducing (A | I). Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a computation study unit: calculating the inverse of a matrix by row-reducing (A | I). Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "computation", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.3-T: inverse of a 2 x 2 matrix. Check dimensions and determinant conditions before computing.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a theorem study unit: inverse of a 2 x 2 matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-T: inverse of a 2 x 2 matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a theorem study unit: inverse of a 2 x 2 matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.3-T: inverse of a 2 x 2 matrix. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001343-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001343-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001343-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001343-3"]
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.3-T as a theorem study unit: inverse of a 2 x 2 matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-T: inverse of a 2 x 2 matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a theorem study unit: inverse of a 2 x 2 matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-T: inverse of a 2 x 2 matrix. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a theorem study unit: inverse of a 2 x 2 matrix. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.3-T: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Check dimensions and determinant conditions before computing.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a application study unit: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "application", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-T: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a application study unit: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "application", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.3-T: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001353-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001353-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001353-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001353-3"]
      },
      hints: [
        "Use the application role and the section A5.3 Inverse.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.3-T as a application study unit: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "application", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.3-T: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the application role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a application study unit: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "application", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.3-T: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the application role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-T as a application study unit: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "application", "A5.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.3-H: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Check dimensions and determinant conditions before computing.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-H as a theorem study unit: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-H: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-H as a theorem study unit: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.3-H: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001363-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001363-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001363-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001363-3"]
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.3-H as a theorem study unit: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.3-H: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-H as a theorem study unit: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.3-H: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-H as a theorem study unit: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.3-C: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Check dimensions and determinant conditions before computing.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-C as a computation study unit: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      tags: ["A5", "A5.3", "computation", "A5.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-C: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-C as a computation study unit: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      tags: ["A5", "A5.3", "computation", "A5.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.3-C: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001373-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001373-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001373-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001373-3"]
      },
      hints: [
        "Use the computation role and the section A5.3 Inverse.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.3-C as a computation study unit: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      tags: ["A5", "A5.3", "computation", "A5.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-C: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-C as a computation study unit: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      tags: ["A5", "A5.3", "computation", "A5.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.3-C: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.3 Inverse.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.3-C as a computation study unit: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      tags: ["A5", "A5.3", "computation", "A5.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.4-D: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Check dimensions and determinant conditions before computing.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-D as a definition study unit: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      tags: ["A5", "A5.4", "definition", "A5.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-D: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-D as a definition study unit: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      tags: ["A5", "A5.4", "definition", "A5.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.4-D: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001383-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001383-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001383-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001383-3"]
      },
      hints: [
        "Use the definition role and the section A5.4 Determinants.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.4-D as a definition study unit: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      tags: ["A5", "A5.4", "definition", "A5.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-D: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-D as a definition study unit: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      tags: ["A5", "A5.4", "definition", "A5.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-D: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-D as a definition study unit: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      tags: ["A5", "A5.4", "definition", "A5.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.4-T: definition of a determinant through minors and recursive expansion. Check dimensions and determinant conditions before computing.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a definition study unit: definition of a determinant through minors and recursive expansion. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "definition", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-T: definition of a determinant through minors and recursive expansion. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a definition study unit: definition of a determinant through minors and recursive expansion. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "definition", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.4-T: definition of a determinant through minors and recursive expansion. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001393-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001393-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001393-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001393-3"]
      },
      hints: [
        "Use the definition role and the section A5.4 Determinants.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.4-T as a definition study unit: definition of a determinant through minors and recursive expansion. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "definition", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.4-T: definition of a determinant through minors and recursive expansion. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the definition role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a definition study unit: definition of a determinant through minors and recursive expansion. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "definition", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.4-T: definition of a determinant through minors and recursive expansion. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the definition role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a definition study unit: definition of a determinant through minors and recursive expansion. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "definition", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.4-T: properties of determinants, including row-operation effects and determinant of a product. Check dimensions and determinant conditions before computing.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a theorem study unit: properties of determinants, including row-operation effects and determinant of a product. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-T: properties of determinants, including row-operation effects and determinant of a product. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a theorem study unit: properties of determinants, including row-operation effects and determinant of a product. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.4-T: properties of determinants, including row-operation effects and determinant of a product. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001403-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001403-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001403-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001403-3"]
      },
      hints: [
        "Use the theorem role and the section A5.4 Determinants.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.4-T as a theorem study unit: properties of determinants, including row-operation effects and determinant of a product. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.4-T: properties of determinants, including row-operation effects and determinant of a product. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a theorem study unit: properties of determinants, including row-operation effects and determinant of a product. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.4-T: properties of determinants, including row-operation effects and determinant of a product. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a theorem study unit: properties of determinants, including row-operation effects and determinant of a product. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.4-T: efficient numerical evaluation of determinants using row-echelon form. Check dimensions and determinant conditions before computing.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a computation study unit: efficient numerical evaluation of determinants using row-echelon form. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "computation", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-T: efficient numerical evaluation of determinants using row-echelon form. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a computation study unit: efficient numerical evaluation of determinants using row-echelon form. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "computation", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.4-T: efficient numerical evaluation of determinants using row-echelon form. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001413-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001413-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001413-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001413-3"]
      },
      hints: [
        "Use the computation role and the section A5.4 Determinants.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.4-T as a computation study unit: efficient numerical evaluation of determinants using row-echelon form. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "computation", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.4-T: efficient numerical evaluation of determinants using row-echelon form. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a computation study unit: efficient numerical evaluation of determinants using row-echelon form. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "computation", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.4-T: efficient numerical evaluation of determinants using row-echelon form. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a computation study unit: efficient numerical evaluation of determinants using row-echelon form. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "computation", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.4-T: determinants and solutions of Ax = b, including determinant tests for invertibility. Check dimensions and determinant conditions before computing.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a application study unit: determinants and solutions of Ax = b, including determinant tests for invertibility. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "application", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-T: determinants and solutions of Ax = b, including determinant tests for invertibility. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a application study unit: determinants and solutions of Ax = b, including determinant tests for invertibility. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "application", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.4-T: determinants and solutions of Ax = b, including determinant tests for invertibility. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001423-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001423-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001423-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001423-3"]
      },
      hints: [
        "Use the application role and the section A5.4 Determinants.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.4-T as a application study unit: determinants and solutions of Ax = b, including determinant tests for invertibility. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "application", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-T: determinants and solutions of Ax = b, including determinant tests for invertibility. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a application study unit: determinants and solutions of Ax = b, including determinant tests for invertibility. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "application", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-T: determinants and solutions of Ax = b, including determinant tests for invertibility. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-T as a application study unit: determinants and solutions of Ax = b, including determinant tests for invertibility. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "application", "A5.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.4-H: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Check dimensions and determinant conditions before computing.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-H as a theorem study unit: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-H: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-H as a theorem study unit: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.4-H: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001433-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001433-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001433-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001433-3"]
      },
      hints: [
        "Use the theorem role and the section A5.4 Determinants.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.4-H as a theorem study unit: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.4-H: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-H as a theorem study unit: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A5.4-H: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000006041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000006042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-H as a theorem study unit: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A5.4-C: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Check dimensions and determinant conditions before computing.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-C as a computation study unit: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      tags: ["A5", "A5.4", "computation", "A5.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-C: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-C as a computation study unit: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      tags: ["A5", "A5.4", "computation", "A5.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A5.4-C: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001443-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001443-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001443-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001443-3"]
      },
      hints: [
        "Use the computation role and the section A5.4 Determinants.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.4-C as a computation study unit: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      tags: ["A5", "A5.4", "computation", "A5.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-C: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-C as a computation study unit: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      tags: ["A5", "A5.4", "computation", "A5.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A5.4-C: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 5],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.4 Determinants.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.4-C as a computation study unit: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      tags: ["A5", "A5.4", "computation", "A5.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A5.5-A: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems. Check dimensions and determinant conditions before computing.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A5.5 Matrices and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.5-A as a application study unit: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ],
      tags: ["A5", "A5.5", "application", "A5.5-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      kind: "matrix",
      difficulty: 2,
      promptMarkdown:
        "Matrix answer. A5.5-A: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 3],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A5.5 Matrices and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.5-A as a application study unit: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ],
      tags: ["A5", "A5.5", "application", "A5.5-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A5.5-A: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001453-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001453-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001453-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001453-3"]
      },
      hints: [
        "Use the application role and the section A5.5 Matrices and Maple.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.5-A as a application study unit: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ],
      tags: ["A5", "A5.5", "application", "A5.5-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A5.P-Q: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple. Check dimensions and determinant conditions before computing.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A5.P Problems for Chapter 5.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.P-Q as a computation study unit: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ],
      tags: ["A5", "A5.P", "computation", "A5.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      kind: "matrix",
      difficulty: 2,
      promptMarkdown:
        "Matrix answer. A5.P-Q: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple. Enter rows separated by semicolons.",
      promptLatex: "A^{-1}A=I",
      validation: {
        kind: "matrix",
        expected: [
          [1, 3],
          [0, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A5.P Problems for Chapter 5.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A5.P-Q as a computation study unit: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ],
      tags: ["A5", "A5.P", "computation", "A5.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A5.P-Q: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001463-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first."
        },
        {
          id: "00000007-0000-4000-8000-000000001463-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001463-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001463-3"]
      },
      hints: [
        "Use the computation role and the section A5.P Problems for Chapter 5.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A5.P-Q as a computation study unit: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple. Start from $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, apply the chapter method (Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.), and avoid the common trap: Multiplying matrices in an invalid order.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ],
      tags: ["A5", "A5.P", "computation", "A5.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A5",
      topicId: "00000002-0000-4000-8000-000000000006",
      title: "A5 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001221",
        "00000007-0000-4000-8000-000000001222",
        "00000007-0000-4000-8000-000000001223",
        "00000007-0000-4000-8000-000000001224",
        "00000007-0000-4000-8000-000000001225",
        "00000007-0000-4000-8000-000000001231"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5",
          note: "A5"
        }
      ],
      tags: ["A5", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A5",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "matrix-inverse-determinant",
      title: "A5: Inverse and Determinant Trainer",
      promptMarkdown:
        "Use the inverse and determinant trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5",
          note: "A5"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A5",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "line-plane-explorer",
      title: "A5: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5",
          note: "A5"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A5",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "proof-step-fill",
      title: "A5: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5",
          note: "A5"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A5",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "parameter-gaussian-trainer",
      title: "A5: Parameter System and Gaussian Elimination Trainer",
      promptMarkdown:
        "Use the parameter system and gaussian elimination trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5",
          note: "A5"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000026",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A5",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "scalar-triple-volume",
      title: "A5: Scalar Triple Product and Volume Lab",
      promptMarkdown:
        "Use the scalar triple product and volume lab to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5",
          note: "A5"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000027",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A5",
      topicId: "00000002-0000-4000-8000-000000000006",
      widgetKey: "maple-sandbox",
      title: "A5: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5",
          note: "A5"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000001221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001221",
      title: "A5.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001222",
      title: "A5.1-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001223",
      title: "A5.1-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001224",
      title: "A5.1-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001225",
      title: "A5.1-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001231",
      title: "A5.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001232",
      title: "A5.1-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001233",
      title: "A5.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001234",
      title: "A5.1-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001235",
      title: "A5.1-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001241",
      title: "A5.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Mixing vector components with scalar magnitudes.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001242",
      title: "A5.1-T answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001243",
      title: "A5.1-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001244",
      title: "A5.1-T answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001245",
      title: "A5.1-T answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001251",
      title: "A5.1-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001252",
      title: "A5.1-H answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001253",
      title: "A5.1-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001254",
      title: "A5.1-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001255",
      title: "A5.1-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001261",
      title: "A5.1-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001262",
      title: "A5.1-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001263",
      title: "A5.1-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001264",
      title: "A5.1-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001265",
      title: "A5.1-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001271",
      title: "A5.2-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001272",
      title: "A5.2-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001273",
      title: "A5.2-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001274",
      title: "A5.2-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001275",
      title: "A5.2-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001281",
      title: "A5.2-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001282",
      title: "A5.2-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001283",
      title: "A5.2-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001291",
      title: "A5.2-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001292",
      title: "A5.2-H answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001293",
      title: "A5.2-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001294",
      title: "A5.2-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001295",
      title: "A5.2-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001301",
      title: "A5.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001302",
      title: "A5.2-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001303",
      title: "A5.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001304",
      title: "A5.2-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001305",
      title: "A5.2-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001311",
      title: "A5.3-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001312",
      title: "A5.3-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001313",
      title: "A5.3-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001314",
      title: "A5.3-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001315",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001315",
      title: "A5.3-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001321",
      title: "A5.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001322",
      title: "A5.3-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001323",
      title: "A5.3-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001324",
      title: "A5.3-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001325",
      title: "A5.3-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001331",
      title: "A5.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001332",
      title: "A5.3-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001333",
      title: "A5.3-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001334",
      title: "A5.3-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001335",
      title: "A5.3-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001341",
      title: "A5.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001342",
      title: "A5.3-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001343",
      title: "A5.3-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001344",
      title: "A5.3-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001345",
      title: "A5.3-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001351",
      title: "A5.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001352",
      title: "A5.3-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001353",
      title: "A5.3-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001354",
      title: "A5.3-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001355",
      title: "A5.3-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001361",
      title: "A5.3-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001362",
      title: "A5.3-H answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001363",
      title: "A5.3-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001364",
      title: "A5.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001365",
      title: "A5.3-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001371",
      title: "A5.3-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001372",
      title: "A5.3-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001373",
      title: "A5.3-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001374",
      title: "A5.3-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001375",
      title: "A5.3-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001381",
      title: "A5.4-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001382",
      title: "A5.4-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001383",
      title: "A5.4-D answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001384",
      title: "A5.4-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001385",
      title: "A5.4-D answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001391",
      title: "A5.4-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001392",
      title: "A5.4-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001393",
      title: "A5.4-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001394",
      title: "A5.4-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001395",
      title: "A5.4-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001401",
      title: "A5.4-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001402",
      title: "A5.4-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001403",
      title: "A5.4-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001404",
      title: "A5.4-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001405",
      title: "A5.4-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001411",
      title: "A5.4-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001412",
      title: "A5.4-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001413",
      title: "A5.4-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001414",
      title: "A5.4-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001415",
      title: "A5.4-T answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001421",
      title: "A5.4-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001422",
      title: "A5.4-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001423",
      title: "A5.4-T answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001424",
      title: "A5.4-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001425",
      title: "A5.4-T answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001431",
      title: "A5.4-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001432",
      title: "A5.4-H answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001433",
      title: "A5.4-H answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001434",
      title: "A5.4-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001435",
      title: "A5.4-H answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001441",
      title: "A5.4-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001442",
      title: "A5.4-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001443",
      title: "A5.4-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001444",
      title: "A5.4-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001445",
      title: "A5.4-C answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001451",
      title: "A5.5-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001452",
      title: "A5.5-A answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001453",
      title: "A5.5-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001461",
      title: "A5.P-Q answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001462",
      title: "A5.P-Q answer help",
      examples: ["1,0;0,1", "2,1;3,4"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001463",
      title: "A5.P-Q answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Entering columns where rows were requested."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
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
    id: "00000008-0000-4000-8000-000000000006",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "a5-boss",
    title: "A5 Boss Fight: Matrices",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000006",
    questionIds: [
      "00000007-0000-4000-8000-000000001221",
      "00000007-0000-4000-8000-000000001222",
      "00000007-0000-4000-8000-000000001223",
      "00000007-0000-4000-8000-000000001224",
      "00000007-0000-4000-8000-000000001225",
      "00000007-0000-4000-8000-000000001231",
      "00000007-0000-4000-8000-000000001232",
      "00000007-0000-4000-8000-000000001233",
      "00000007-0000-4000-8000-000000001234",
      "00000007-0000-4000-8000-000000001235"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: [],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A5",
        note: "A5"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "A5.1-D#123",
      code: "A5.1-D",
      chapterCode: "A5",
      sectionCode: "A5.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001221",
        "00000007-0000-4000-8000-000000001222",
        "00000007-0000-4000-8000-000000001223",
        "00000007-0000-4000-8000-000000001224",
        "00000007-0000-4000-8000-000000001225"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001221",
        "00000007-0000-4000-8000-000000001222",
        "00000007-0000-4000-8000-000000001223",
        "00000007-0000-4000-8000-000000001224",
        "00000007-0000-4000-8000-000000001225"
      ]
    },
    {
      leafKey: "A5.1-T#124",
      code: "A5.1-T",
      chapterCode: "A5",
      sectionCode: "A5.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001231",
        "00000007-0000-4000-8000-000000001232",
        "00000007-0000-4000-8000-000000001233",
        "00000007-0000-4000-8000-000000001234",
        "00000007-0000-4000-8000-000000001235"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001231",
        "00000007-0000-4000-8000-000000001232",
        "00000007-0000-4000-8000-000000001233",
        "00000007-0000-4000-8000-000000001234",
        "00000007-0000-4000-8000-000000001235"
      ]
    },
    {
      leafKey: "A5.1-T#125",
      code: "A5.1-T",
      chapterCode: "A5",
      sectionCode: "A5.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001241",
        "00000007-0000-4000-8000-000000001242",
        "00000007-0000-4000-8000-000000001243",
        "00000007-0000-4000-8000-000000001244",
        "00000007-0000-4000-8000-000000001245"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001241",
        "00000007-0000-4000-8000-000000001242",
        "00000007-0000-4000-8000-000000001243",
        "00000007-0000-4000-8000-000000001244",
        "00000007-0000-4000-8000-000000001245"
      ]
    },
    {
      leafKey: "A5.1-H#126",
      code: "A5.1-H",
      chapterCode: "A5",
      sectionCode: "A5.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001251",
        "00000007-0000-4000-8000-000000001252",
        "00000007-0000-4000-8000-000000001253",
        "00000007-0000-4000-8000-000000001254",
        "00000007-0000-4000-8000-000000001255"
      ],
      questionKinds: [
        "free-form-latex",
        "matrix",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001251",
        "00000007-0000-4000-8000-000000001252",
        "00000007-0000-4000-8000-000000001253"
      ]
    },
    {
      leafKey: "A5.1-C#127",
      code: "A5.1-C",
      chapterCode: "A5",
      sectionCode: "A5.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001261",
        "00000007-0000-4000-8000-000000001262",
        "00000007-0000-4000-8000-000000001263",
        "00000007-0000-4000-8000-000000001264",
        "00000007-0000-4000-8000-000000001265"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001261",
        "00000007-0000-4000-8000-000000001262",
        "00000007-0000-4000-8000-000000001263",
        "00000007-0000-4000-8000-000000001264",
        "00000007-0000-4000-8000-000000001265"
      ]
    },
    {
      leafKey: "A5.2-D#128",
      code: "A5.2-D",
      chapterCode: "A5",
      sectionCode: "A5.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001271",
        "00000007-0000-4000-8000-000000001272",
        "00000007-0000-4000-8000-000000001273",
        "00000007-0000-4000-8000-000000001274",
        "00000007-0000-4000-8000-000000001275"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001271",
        "00000007-0000-4000-8000-000000001272",
        "00000007-0000-4000-8000-000000001273",
        "00000007-0000-4000-8000-000000001274",
        "00000007-0000-4000-8000-000000001275"
      ]
    },
    {
      leafKey: "A5.2-T#129",
      code: "A5.2-T",
      chapterCode: "A5",
      sectionCode: "A5.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001281",
        "00000007-0000-4000-8000-000000001282",
        "00000007-0000-4000-8000-000000001283"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq"],
      questionCount: 3,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001281",
        "00000007-0000-4000-8000-000000001282",
        "00000007-0000-4000-8000-000000001283"
      ]
    },
    {
      leafKey: "A5.2-H#130",
      code: "A5.2-H",
      chapterCode: "A5",
      sectionCode: "A5.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001291",
        "00000007-0000-4000-8000-000000001292",
        "00000007-0000-4000-8000-000000001293",
        "00000007-0000-4000-8000-000000001294",
        "00000007-0000-4000-8000-000000001295"
      ],
      questionKinds: [
        "free-form-latex",
        "matrix",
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
        "00000007-0000-4000-8000-000000001291",
        "00000007-0000-4000-8000-000000001292",
        "00000007-0000-4000-8000-000000001293"
      ]
    },
    {
      leafKey: "A5.2-C#131",
      code: "A5.2-C",
      chapterCode: "A5",
      sectionCode: "A5.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001301",
        "00000007-0000-4000-8000-000000001302",
        "00000007-0000-4000-8000-000000001303",
        "00000007-0000-4000-8000-000000001304",
        "00000007-0000-4000-8000-000000001305"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001301",
        "00000007-0000-4000-8000-000000001302",
        "00000007-0000-4000-8000-000000001303",
        "00000007-0000-4000-8000-000000001304",
        "00000007-0000-4000-8000-000000001305"
      ]
    },
    {
      leafKey: "A5.3-D#132",
      code: "A5.3-D",
      chapterCode: "A5",
      sectionCode: "A5.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001311",
        "00000007-0000-4000-8000-000000001312",
        "00000007-0000-4000-8000-000000001313",
        "00000007-0000-4000-8000-000000001314",
        "00000007-0000-4000-8000-000000001315"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001311",
        "00000007-0000-4000-8000-000000001312",
        "00000007-0000-4000-8000-000000001313",
        "00000007-0000-4000-8000-000000001314",
        "00000007-0000-4000-8000-000000001315"
      ]
    },
    {
      leafKey: "A5.3-T#133",
      code: "A5.3-T",
      chapterCode: "A5",
      sectionCode: "A5.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001321",
        "00000007-0000-4000-8000-000000001322",
        "00000007-0000-4000-8000-000000001323",
        "00000007-0000-4000-8000-000000001324",
        "00000007-0000-4000-8000-000000001325"
      ],
      questionKinds: [
        "free-form-latex",
        "matrix",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001321",
        "00000007-0000-4000-8000-000000001322",
        "00000007-0000-4000-8000-000000001323"
      ]
    },
    {
      leafKey: "A5.3-T#134",
      code: "A5.3-T",
      chapterCode: "A5",
      sectionCode: "A5.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001331",
        "00000007-0000-4000-8000-000000001332",
        "00000007-0000-4000-8000-000000001333",
        "00000007-0000-4000-8000-000000001334",
        "00000007-0000-4000-8000-000000001335"
      ],
      questionKinds: [
        "free-form-latex",
        "matrix",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001331",
        "00000007-0000-4000-8000-000000001332",
        "00000007-0000-4000-8000-000000001333"
      ]
    },
    {
      leafKey: "A5.3-T#135",
      code: "A5.3-T",
      chapterCode: "A5",
      sectionCode: "A5.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001341",
        "00000007-0000-4000-8000-000000001342",
        "00000007-0000-4000-8000-000000001343",
        "00000007-0000-4000-8000-000000001344",
        "00000007-0000-4000-8000-000000001345"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001341",
        "00000007-0000-4000-8000-000000001342",
        "00000007-0000-4000-8000-000000001343",
        "00000007-0000-4000-8000-000000001344",
        "00000007-0000-4000-8000-000000001345"
      ]
    },
    {
      leafKey: "A5.3-T#136",
      code: "A5.3-T",
      chapterCode: "A5",
      sectionCode: "A5.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001351",
        "00000007-0000-4000-8000-000000001352",
        "00000007-0000-4000-8000-000000001353",
        "00000007-0000-4000-8000-000000001354",
        "00000007-0000-4000-8000-000000001355"
      ],
      questionKinds: [
        "free-form-latex",
        "matrix",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001351",
        "00000007-0000-4000-8000-000000001352",
        "00000007-0000-4000-8000-000000001353"
      ]
    },
    {
      leafKey: "A5.3-H#137",
      code: "A5.3-H",
      chapterCode: "A5",
      sectionCode: "A5.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001361",
        "00000007-0000-4000-8000-000000001362",
        "00000007-0000-4000-8000-000000001363",
        "00000007-0000-4000-8000-000000001364",
        "00000007-0000-4000-8000-000000001365"
      ],
      questionKinds: [
        "free-form-latex",
        "matrix",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001361",
        "00000007-0000-4000-8000-000000001362",
        "00000007-0000-4000-8000-000000001363"
      ]
    },
    {
      leafKey: "A5.3-C#138",
      code: "A5.3-C",
      chapterCode: "A5",
      sectionCode: "A5.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001371",
        "00000007-0000-4000-8000-000000001372",
        "00000007-0000-4000-8000-000000001373",
        "00000007-0000-4000-8000-000000001374",
        "00000007-0000-4000-8000-000000001375"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001371",
        "00000007-0000-4000-8000-000000001372",
        "00000007-0000-4000-8000-000000001373",
        "00000007-0000-4000-8000-000000001374",
        "00000007-0000-4000-8000-000000001375"
      ]
    },
    {
      leafKey: "A5.4-D#139",
      code: "A5.4-D",
      chapterCode: "A5",
      sectionCode: "A5.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001381",
        "00000007-0000-4000-8000-000000001382",
        "00000007-0000-4000-8000-000000001383",
        "00000007-0000-4000-8000-000000001384",
        "00000007-0000-4000-8000-000000001385"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "scalar-triple-volume",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001381",
        "00000007-0000-4000-8000-000000001382",
        "00000007-0000-4000-8000-000000001383",
        "00000007-0000-4000-8000-000000001384",
        "00000007-0000-4000-8000-000000001385"
      ]
    },
    {
      leafKey: "A5.4-T#140",
      code: "A5.4-T",
      chapterCode: "A5",
      sectionCode: "A5.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001391",
        "00000007-0000-4000-8000-000000001392",
        "00000007-0000-4000-8000-000000001393",
        "00000007-0000-4000-8000-000000001394",
        "00000007-0000-4000-8000-000000001395"
      ],
      questionKinds: [
        "free-form-latex",
        "matrix",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001391",
        "00000007-0000-4000-8000-000000001392",
        "00000007-0000-4000-8000-000000001393"
      ]
    },
    {
      leafKey: "A5.4-T#141",
      code: "A5.4-T",
      chapterCode: "A5",
      sectionCode: "A5.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001401",
        "00000007-0000-4000-8000-000000001402",
        "00000007-0000-4000-8000-000000001403",
        "00000007-0000-4000-8000-000000001404",
        "00000007-0000-4000-8000-000000001405"
      ],
      questionKinds: [
        "free-form-latex",
        "matrix",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001401",
        "00000007-0000-4000-8000-000000001402",
        "00000007-0000-4000-8000-000000001403"
      ]
    },
    {
      leafKey: "A5.4-T#142",
      code: "A5.4-T",
      chapterCode: "A5",
      sectionCode: "A5.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001411",
        "00000007-0000-4000-8000-000000001412",
        "00000007-0000-4000-8000-000000001413",
        "00000007-0000-4000-8000-000000001414",
        "00000007-0000-4000-8000-000000001415"
      ],
      questionKinds: [
        "free-form-latex",
        "matrix",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001411",
        "00000007-0000-4000-8000-000000001412",
        "00000007-0000-4000-8000-000000001413"
      ]
    },
    {
      leafKey: "A5.4-T#143",
      code: "A5.4-T",
      chapterCode: "A5",
      sectionCode: "A5.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001421",
        "00000007-0000-4000-8000-000000001422",
        "00000007-0000-4000-8000-000000001423",
        "00000007-0000-4000-8000-000000001424",
        "00000007-0000-4000-8000-000000001425"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001421",
        "00000007-0000-4000-8000-000000001422",
        "00000007-0000-4000-8000-000000001423",
        "00000007-0000-4000-8000-000000001424",
        "00000007-0000-4000-8000-000000001425"
      ]
    },
    {
      leafKey: "A5.4-H#144",
      code: "A5.4-H",
      chapterCode: "A5",
      sectionCode: "A5.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001431",
        "00000007-0000-4000-8000-000000001432",
        "00000007-0000-4000-8000-000000001433",
        "00000007-0000-4000-8000-000000001434",
        "00000007-0000-4000-8000-000000001435"
      ],
      questionKinds: [
        "free-form-latex",
        "matrix",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001431",
        "00000007-0000-4000-8000-000000001432",
        "00000007-0000-4000-8000-000000001433"
      ]
    },
    {
      leafKey: "A5.4-C#145",
      code: "A5.4-C",
      chapterCode: "A5",
      sectionCode: "A5.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
        "00000007-0000-4000-8000-000000001444",
        "00000007-0000-4000-8000-000000001445"
      ]
    },
    {
      leafKey: "A5.5-A#146",
      code: "A5.5-A",
      chapterCode: "A5",
      sectionCode: "A5.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001451",
        "00000007-0000-4000-8000-000000001452",
        "00000007-0000-4000-8000-000000001453"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001451",
        "00000007-0000-4000-8000-000000001452",
        "00000007-0000-4000-8000-000000001453"
      ]
    },
    {
      leafKey: "A5.P-Q#147",
      code: "A5.P-Q",
      chapterCode: "A5",
      sectionCode: "A5.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001461",
        "00000007-0000-4000-8000-000000001462",
        "00000007-0000-4000-8000-000000001463"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001461",
        "00000007-0000-4000-8000-000000001462",
        "00000007-0000-4000-8000-000000001463"
      ]
    }
  ]
};
