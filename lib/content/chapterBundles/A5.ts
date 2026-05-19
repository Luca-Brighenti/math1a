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
        "What this means:\nAn $m\\times n$ matrix has $m$ rows and $n$ columns. Two matrices are equal only when they have the same size and matching entries. Addition and scalar multiplication are entrywise and require matching sizes for addition. Matrix multiplication is defined only when the inner dimensions match:\n\n$$A\\in M_{m\\times n},\\quad B\\in M_{n\\times p}\\quad\\Rightarrow\\quad AB\\in M_{m\\times p}.$$\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nThe entry in row $i$, column $j$ of $AB$ is the dot product of row $i$ of $A$ with column $j$ of $B$:\n\n$$(AB)_{ij}=\\sum_k a_{ik}b_{kj}.$$\n\nThis row-column rule is why the number of columns of $A$ must equal the number of rows of $B$.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nMatrix multiplication was chosen so that a linear system can be written as $Ax=b$. The columns of $A$ store the coefficient vectors and the entries of $x$ weight those columns. This connects matrix algebra directly to Chapter 4 row reduction.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nMatrix addition and scalar multiplication behave much like vector arithmetic. Matrix multiplication is associative and distributive when dimensions allow, but it is not commutative in general:\n\n$$AB\\neq BA.$$\n\nEven when both products exist and have the same size, their entries can differ.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nIn computations, separate the tasks: first check dimensions, then do entrywise operations or row-column products. For mixed expressions, respect the order of multiplication before addition.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nThe transpose swaps rows and columns:\n\n$$(A^T)_{ij}=A_{ji}.$$\n\nA square matrix is symmetric if $A^T=A$ and skew-symmetric if $A^T=-A$. A skew-symmetric matrix has zeros on the diagonal because each diagonal entry must equal its own negative.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nColumn-vector dot products can be written as matrix products:\n\n$$a\\cdot b=a^Tb.$$\n\nTranspose notation also makes outer products and symmetry checks concise. For example, $aa^T$ is symmetric for every column vector $a$.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nThe core transpose laws are\n\n$$(A^T)^T=A,\\qquad (\\lambda A+\\mu B)^T=\\lambda A^T+\\mu B^T,\\qquad (AB)^T=B^TA^T.$$\n\nThe product law reverses order. That reversal is essential and is a common exam trap.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nTo test symmetry, compare mirrored entries across the main diagonal. To test skew-symmetry, compare mirrored entries with a sign change and check that all diagonal entries are zero.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nAn inverse of a square matrix $A$ is a matrix $A^{-1}$ satisfying\n\n$$AA^{-1}=I=A^{-1}A.$$\n\nA matrix with an inverse is invertible; otherwise it is singular. Left and right inverses are defined separately for rectangular matrices, but for square matrices the course proves that a one-sided inverse becomes the two-sided inverse under the right hypotheses.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nUseful inverse laws include\n\n$$(A^{-1})^{-1}=A,\\qquad (AB)^{-1}=B^{-1}A^{-1}.$$\n\nThe product inverse reverses order for the same reason transpose does: the rightmost factor must be undone first.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nTo find an inverse by row reduction, augment $A$ with the identity matrix and reduce the left side:\n\n$$(A\\mid I)\\sim(I\\mid A^{-1}).$$\n\nIf the left side cannot be reduced to $I$, then $A$ is not invertible.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nFor a $2\\times2$ matrix, the inverse formula is\n\n$$\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},$$\n\nprovided $ad-bc\\neq0$. The denominator is the determinant.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nIf $A$ is invertible, then $Ax=b$ has the unique solution\n\n$$x=A^{-1}b.$$\n\nFor hand computation and numerical work, Gaussian elimination is usually preferable to explicitly computing $A^{-1}$. The inverse method is best used as a theorem and for small exact examples.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nThe course links invertibility, row reduction, and linear systems. For a square matrix,\n\n$$A\\text{ is invertible}\\iff Ax=0\\text{ has only }x=0\\iff Ax=b\\text{ has a unique solution for every }b.$$\n\nRow-reducing $(A\\mid I)$ is the constructive version of this theorem.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nIn inverse problems, first decide whether an inverse exists. For $2\\times2$ matrices, use the determinant. For larger matrices, row-reduce. If an inverse exists, use the required method and verify by multiplying if time permits.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nThe determinant is a number attached to a square matrix. For $2\\times2$ matrices,\n\n$$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc.$$\n\nFor larger matrices the course defines determinants recursively using minors. Geometrically, determinants measure signed area or volume scale.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nFor an $n\\times n$ matrix, expand along a row or column by using minors and alternating signs. Along the first row,\n\n$$\\det A=\\sum_j(-1)^{1+j}a_{1j}M_{1j}.$$\n\nChoose rows or columns with zeros to reduce arithmetic.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nKey determinant properties: swapping two rows changes the sign, multiplying a row by $\\lambda$ multiplies the determinant by $\\lambda$, adding a multiple of one row to another does not change the determinant, and\n\n$$\\det(AB)=\\det(A)\\det(B).$$\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nIf $U$ is square and in row-echelon form, then\n\n$$\\det U=u_{11}u_{22}\\cdots u_{nn}.$$\n\nTo compute determinants efficiently, reduce to echelon form, multiply the diagonal entries, and adjust for row swaps and row scalings. Row replacement operations do not change the determinant.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nFor a square matrix,\n\n$$\\det(A)\\neq0\\iff A\\text{ is invertible}.$$\n\nTherefore $Ax=b$ has a unique solution for every $b$ exactly when $\\det(A)\\neq0$. If $\\det(A)=0$, the matrix is singular and the system may have no solution or infinitely many solutions depending on $b$.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nThe determinant criteria combine the chapter: zero determinant means singular; non-zero determinant means invertible, unique solutions for all right-hand sides, and only the trivial homogeneous solution. If $A$ is invertible, then\n\n$$\\det(A^{-1})=\\frac{1}{\\det(A)}.$$\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nDeterminant practice asks you to choose the fastest method: direct $2\\times2$ formula, expansion along a sparse row or column, or row reduction with determinant bookkeeping. After computing, interpret the value when the question asks about invertibility or systems.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nThe Maple-style workflow uses the LinearAlgebra package. Common commands include `Transpose(A)`, `MatrixInverse(A)`, `Determinant(A)`, and `LinearSolve(A,b)`. Use software to check arithmetic, but still state the mathematical criterion: compatible dimensions, invertibility, determinant value, or solution type.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
        "What this means:\nChapter 5 problems mix matrix arithmetic, transposes, inverses, determinants, systems, and Maple checks. The reliable order is\n\n$$\\text{dimensions}\\to\\text{operation}\\to\\text{criterion}\\to\\text{interpretation}.$$\n\nCheck whether products exist, whether inverse/determinant tests apply, and whether the final answer should be a matrix, scalar, vector, or classification.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps."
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
      title:
        "A5.1 Matrix Size, Equality, Addition, Scalar Multiplication, and Products",
      bodyMarkdown:
        "What this means:\nAn $m\\times n$ matrix has $m$ rows and $n$ columns. Two matrices are equal only when they have the same size and matching entries. Addition and scalar multiplication are entrywise and require matching sizes for addition. Matrix multiplication is defined only when the inner dimensions match:\n\n$$A\\in M_{m\\times n},\\quad B\\in M_{n\\times p}\\quad\\Rightarrow\\quad AB\\in M_{m\\times p}.$$\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "A\\in M_{m\\times n}",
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
      title: "A5.1 Matrix Multiplication",
      bodyMarkdown:
        "What this means:\nThe entry in row $i$, column $j$ of $AB$ is the dot product of row $i$ of $A$ with column $j$ of $B$:\n\n$$(AB)_{ij}=\\sum_k a_{ik}b_{kj}.$$\n\nThis row-column rule is why the number of columns of $A$ must equal the number of rows of $B$.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(AB)_{ij}=\\sum_k a_{ik}b_{kj}",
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
      title: "A5.1 Matrices Encode Linear Systems",
      bodyMarkdown:
        "What this means:\nMatrix multiplication was chosen so that a linear system can be written as $Ax=b$. The columns of $A$ store the coefficient vectors and the entries of $x$ weight those columns. This connects matrix algebra directly to Chapter 4 row reduction.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "Ax=b",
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
      title: "A5.1 Matrix Algebra Laws and Non-Commutativity",
      bodyMarkdown:
        "What this means:\nMatrix addition and scalar multiplication behave much like vector arithmetic. Matrix multiplication is associative and distributive when dimensions allow, but it is not commutative in general:\n\n$$AB\\neq BA.$$\n\nEven when both products exist and have the same size, their entries can differ.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "AB\\neq BA\\text{ in general}",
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
      title: "A5.1 Matrix Arithmetic Worked Practice",
      bodyMarkdown:
        "What this means:\nIn computations, separate the tasks: first check dimensions, then do entrywise operations or row-column products. For mixed expressions, respect the order of multiplication before addition.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "2A-B",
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
      title: "A5.2 Transpose, Symmetric, and Skew-Symmetric Matrices",
      bodyMarkdown:
        "What this means:\nThe transpose swaps rows and columns:\n\n$$(A^T)_{ij}=A_{ji}.$$\n\nA square matrix is symmetric if $A^T=A$ and skew-symmetric if $A^T=-A$. A skew-symmetric matrix has zeros on the diagonal because each diagonal entry must equal its own negative.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(A^T)_{ij}=A_{ji}",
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
      title: "A5.2 Transposes in Dot Products and Symmetry Checks",
      bodyMarkdown:
        "What this means:\nColumn-vector dot products can be written as matrix products:\n\n$$a\\cdot b=a^Tb.$$\n\nTranspose notation also makes outer products and symmetry checks concise. For example, $aa^T$ is symmetric for every column vector $a$.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "a\\cdot b=a^Tb",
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
      title: "A5.2 Transpose Laws",
      bodyMarkdown:
        "What this means:\nThe core transpose laws are\n\n$$(A^T)^T=A,\\qquad (\\lambda A+\\mu B)^T=\\lambda A^T+\\mu B^T,\\qquad (AB)^T=B^TA^T.$$\n\nThe product law reverses order. That reversal is essential and is a common exam trap.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(AB)^T=B^TA^T",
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
      title: "A5.2 Transpose Computation Practice",
      bodyMarkdown:
        "What this means:\nTo test symmetry, compare mirrored entries across the main diagonal. To test skew-symmetry, compare mirrored entries with a sign change and check that all diagonal entries are zero.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "A^T=A",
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
      title: "A5.3 Inverse, Left Inverse, Right Inverse, and Singularity",
      bodyMarkdown:
        "What this means:\nAn inverse of a square matrix $A$ is a matrix $A^{-1}$ satisfying\n\n$$AA^{-1}=I=A^{-1}A.$$\n\nA matrix with an inverse is invertible; otherwise it is singular. Left and right inverses are defined separately for rectangular matrices, but for square matrices the course proves that a one-sided inverse becomes the two-sided inverse under the right hypotheses.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "AA^{-1}=I=A^{-1}A",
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
      title: "A5.3 Inverse Laws",
      bodyMarkdown:
        "What this means:\nUseful inverse laws include\n\n$$(A^{-1})^{-1}=A,\\qquad (AB)^{-1}=B^{-1}A^{-1}.$$\n\nThe product inverse reverses order for the same reason transpose does: the rightmost factor must be undone first.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(AB)^{-1}=B^{-1}A^{-1}",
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
      title: "A5.3 Finding an Inverse by Row Reducing $(A\\mid I)$",
      bodyMarkdown:
        "What this means:\nTo find an inverse by row reduction, augment $A$ with the identity matrix and reduce the left side:\n\n$$(A\\mid I)\\sim(I\\mid A^{-1}).$$\n\nIf the left side cannot be reduced to $I$, then $A$ is not invertible.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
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
      title: "A5.3 The $2\\times2$ Inverse Formula",
      bodyMarkdown:
        "What this means:\nFor a $2\\times2$ matrix, the inverse formula is\n\n$$\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},$$\n\nprovided $ad-bc\\neq0$. The denominator is the determinant.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}",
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
      title: "A5.3 Solving $Ax=b$ with an Inverse",
      bodyMarkdown:
        "What this means:\nIf $A$ is invertible, then $Ax=b$ has the unique solution\n\n$$x=A^{-1}b.$$\n\nFor hand computation and numerical work, Gaussian elimination is usually preferable to explicitly computing $A^{-1}$. The inverse method is best used as a theorem and for small exact examples.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x=A^{-1}b",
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
      title: "A5.3 Invertibility Criteria",
      bodyMarkdown:
        "What this means:\nThe course links invertibility, row reduction, and linear systems. For a square matrix,\n\n$$A\\text{ is invertible}\\iff Ax=0\\text{ has only }x=0\\iff Ax=b\\text{ has a unique solution for every }b.$$\n\nRow-reducing $(A\\mid I)$ is the constructive version of this theorem.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "A\\text{ invertible}\\iff Ax=0\\Rightarrow x=0",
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
      title: "A5.3 Inverse Worked Practice",
      bodyMarkdown:
        "What this means:\nIn inverse problems, first decide whether an inverse exists. For $2\\times2$ matrices, use the determinant. For larger matrices, row-reduce. If an inverse exists, use the required method and verify by multiplying if time permits.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\det A\\neq0",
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
      title: "A5.4 Determinants, Minors, and Geometric Meaning",
      bodyMarkdown:
        "What this means:\nThe determinant is a number attached to a square matrix. For $2\\times2$ matrices,\n\n$$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc.$$\n\nFor larger matrices the course defines determinants recursively using minors. Geometrically, determinants measure signed area or volume scale.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc",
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
      title: "A5.4 Recursive Determinant Expansion",
      bodyMarkdown:
        "What this means:\nFor an $n\\times n$ matrix, expand along a row or column by using minors and alternating signs. Along the first row,\n\n$$\\det A=\\sum_j(-1)^{1+j}a_{1j}M_{1j}.$$\n\nChoose rows or columns with zeros to reduce arithmetic.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\det A=\\sum_j(-1)^{1+j}a_{1j}M_{1j}",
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
      title: "A5.4 Determinant Row-Operation and Product Properties",
      bodyMarkdown:
        "What this means:\nKey determinant properties: swapping two rows changes the sign, multiplying a row by $\\lambda$ multiplies the determinant by $\\lambda$, adding a multiple of one row to another does not change the determinant, and\n\n$$\\det(AB)=\\det(A)\\det(B).$$\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\det(AB)=\\det(A)\\det(B)",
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
      title: "A5.4 Efficient Determinant Evaluation",
      bodyMarkdown:
        "What this means:\nIf $U$ is square and in row-echelon form, then\n\n$$\\det U=u_{11}u_{22}\\cdots u_{nn}.$$\n\nTo compute determinants efficiently, reduce to echelon form, multiply the diagonal entries, and adjust for row swaps and row scalings. Row replacement operations do not change the determinant.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\det U=u_{11}u_{22}\\cdots u_{nn}",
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
      title: "A5.4 Determinants and Solutions of $Ax=b$",
      bodyMarkdown:
        "What this means:\nFor a square matrix,\n\n$$\\det(A)\\neq0\\iff A\\text{ is invertible}.$$\n\nTherefore $Ax=b$ has a unique solution for every $b$ exactly when $\\det(A)\\neq0$. If $\\det(A)=0$, the matrix is singular and the system may have no solution or infinitely many solutions depending on $b$.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\det(A)\\neq0\\iff A\\text{ invertible}",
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
      title: "A5.4 Determinant Criteria and Inverse Determinant",
      bodyMarkdown:
        "What this means:\nThe determinant criteria combine the chapter: zero determinant means singular; non-zero determinant means invertible, unique solutions for all right-hand sides, and only the trivial homogeneous solution. If $A$ is invertible, then\n\n$$\\det(A^{-1})=\\frac{1}{\\det(A)}.$$\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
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
      title: "A5.4 Determinant Worked Practice",
      bodyMarkdown:
        "What this means:\nDeterminant practice asks you to choose the fastest method: direct $2\\times2$ formula, expansion along a sparse row or column, or row reduction with determinant bookkeeping. After computing, interpret the value when the question asks about invertibility or systems.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\det A=0",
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
      title: "A5.5 Maple-Style Matrix Commands",
      bodyMarkdown:
        "What this means:\nThe Maple-style workflow uses the LinearAlgebra package. Common commands include `Transpose(A)`, `MatrixInverse(A)`, `Determinant(A)`, and `LinearSolve(A,b)`. Use software to check arithmetic, but still state the mathematical criterion: compatible dimensions, invertibility, determinant value, or solution type.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\texttt{Transpose(A)},\\quad\\texttt{MatrixInverse(A)},\\quad\\texttt{Determinant(A)}",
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
      title: "A5.P Chapter 5 Problem Strategy",
      bodyMarkdown:
        "What this means:\nChapter 5 problems mix matrix arithmetic, transposes, inverses, determinants, systems, and Maple checks. The reliable order is\n\n$$\\text{dimensions}\\to\\text{operation}\\to\\text{criterion}\\to\\text{interpretation}.$$\n\nCheck whether products exist, whether inverse/determinant tests apply, and whether the final answer should be a matrix, scalar, vector, or classification.\n\nWhy this matters:\nMatrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.\n\nSmall example to anchor it:\nA $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.\n\nCommon trap:\nMultiplying matrices in an invalid order.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{dimensions}\\to\\text{operation}\\to\\text{criterion}\\to\\text{interpretation}",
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
      title: "Check compatible dimensions",
      promptMarkdown:
        "Goal: If $A$ is $2\\times3$ and $B$ is $3\\times4$, decide whether $AB$ exists and give its size. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The inner dimensions are $3$ and $3$, so $AB$ exists.",
        "The outer dimensions are $2$ and $4$.",
        "Therefore $AB$ is $2\\times4$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown:
        "Always check dimensions before multiplying; do not start entry calculations until compatibility is confirmed.",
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
      title: "Multiply two small matrices",
      promptMarkdown:
        "Goal: Compute $AB$ for $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ and $B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: matrix multiplication and compatible dimensions.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Entry $(1,1)$ is $1\\cdot0+2\\cdot1=2$.",
        "Entry $(1,2)$ is $1\\cdot1+2\\cdot0=1$.",
        "Entry $(2,1)$ is $3\\cdot0+4\\cdot1=4$ and entry $(2,2)$ is $3\\cdot1+4\\cdot0=3$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "$AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$.",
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
      title: "Expand a matrix equation",
      promptMarkdown:
        "Goal: Expand $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}5\\\\11\\end{pmatrix}$ as equations. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: matrix arithmetic and systems of linear equations.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "First row: $x+2y=5$.",
        "Second row: $3x+4y=11$.",
        "The matrix equation is exactly this system.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown:
        "Every row of $A$ gives one equation; every column corresponds to one unknown.",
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
      title: "Show non-commutativity",
      promptMarkdown:
        "Goal: Use $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$ to show $AB\\neq BA$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$.",
        "$BA=\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$.",
        "The two products are not equal.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown:
        "Do not rearrange matrix products unless a theorem specifically allows it.",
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
      title: "Compute a mixed matrix expression",
      promptMarkdown:
        "Goal: For $A=\\begin{pmatrix}1&2\\\\0&-1\\end{pmatrix}$ and $B=\\begin{pmatrix}3&0\\\\4&5\\end{pmatrix}$, compute $2A-B$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$2A=\\begin{pmatrix}2&4\\\\0&-2\\end{pmatrix}$.",
        "Subtract entrywise.",
        "$2A-B=\\begin{pmatrix}-1&4\\\\-4&-7\\end{pmatrix}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "Entrywise operations require equal-sized matrices.",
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
      title: "Transpose a matrix",
      promptMarkdown:
        "Goal: Find the transpose of $A=\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: transpose of a matrix; symmetric matrix; skew-symmetric matrix.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The first row becomes the first column.",
        "The second row becomes the second column.",
        "$A^T=\\begin{pmatrix}1&4\\\\2&5\\\\3&6\\end{pmatrix}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "A $2\\times3$ matrix transposes to a $3\\times2$ matrix.",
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
      title: "Use transpose for a dot product",
      promptMarkdown:
        "Goal: For $a=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}$ and $b=\\begin{pmatrix}4\\\\0\\\\-1\\end{pmatrix}$, compute $a^Tb$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: uses of transposes in dot products, products, and symmetry checks.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$a^Tb$ is a $1\\times1$ matrix.",
        "Compute $1\\cdot4+2\\cdot0+3\\cdot(-1)$.",
        "The value is $1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "The transpose product recovers the usual dot product.",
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
      title: "Apply the product transpose law",
      promptMarkdown:
        "Goal: Simplify $(ABC)^T$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: transpose of a transpose; transpose properties for sums, scalar multiples, and products.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Transpose reverses the order of a product.",
        "Apply the rule repeatedly.",
        "$(ABC)^T=C^TB^TA^T$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "The order reversal is not optional.",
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
      title: "Classify a symmetric matrix",
      promptMarkdown:
        "Goal: Decide whether $A=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}$ is symmetric. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: calculate transposes; use transpose identities.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Transpose the matrix.",
        "$A^T=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}$.",
        "This equals $A$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "The matrix is symmetric.",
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
      title: "Check an inverse",
      promptMarkdown:
        "Goal: Check whether $B=\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}$ is the inverse of $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: inverse of a matrix; left inverse; right inverse; invertible/singular matrix.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $AB=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$.",
        "Compute $BA=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$.",
        "Both products equal $I$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "Therefore $B=A^{-1}$.",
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
      title: "Simplify an inverse product",
      promptMarkdown:
        "Goal: Assuming all inverses exist, simplify $(FGH)^{-1}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Reverse the order of the factors.",
        "Invert each factor.",
        "$(FGH)^{-1}=H^{-1}G^{-1}F^{-1}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "Never write $F^{-1}G^{-1}H^{-1}$ for the inverse of $FGH$.",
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
      title: "Read the inverse from an augmented matrix",
      promptMarkdown:
        "Goal: If row reduction gives $(I\\mid X)$ from $(A\\mid I)$, what is $X$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: calculating the inverse of a matrix by row-reducing (A | I).",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The row operations turn $A$ into $I$.",
        "The same operations turn $I$ into the inverse of $A$.",
        "Therefore the right-hand block is $A^{-1}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "$X=A^{-1}$.",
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
      title: "Use the $2\\times2$ inverse formula",
      promptMarkdown:
        "Goal: Find the inverse of $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: inverse of a 2 x 2 matrix.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $ad-bc=1\\cdot4-2\\cdot3=-2$.",
        "Swap the diagonal entries and negate the off-diagonal entries.",
        "$A^{-1}=\\frac{1}{-2}\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "$A^{-1}=\\begin{pmatrix}-2&1\\\\3/2&-1/2\\end{pmatrix}$.",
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
      title: "Solve using a known inverse",
      promptMarkdown:
        "Goal: If $A^{-1}=\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}$ and $b=\\begin{pmatrix}3\\\\5\\end{pmatrix}$, find $x$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $x=A^{-1}b$.",
        "Compute $\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}$.",
        "The result is $\\begin{pmatrix}-2\\\\5\\end{pmatrix}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "The solution is $x=(-2,5)$.",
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
      title: "Use the homogeneous criterion",
      promptMarkdown:
        "Goal: Explain why a square matrix with a non-zero solution of $Ax=0$ cannot be invertible. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Assume $A$ were invertible.",
        "Multiply $Ax=0$ by $A^{-1}$ on the left.",
        "Then $x=A^{-1}0=0$, contradicting the non-zero solution.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "A non-trivial homogeneous solution proves singularity.",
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
      title: "Decide invertibility and compute",
      promptMarkdown:
        "Goal: Find the inverse of $\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute the determinant: $2\\cdot3-1\\cdot5=1$.",
        "Apply the formula.",
        "The inverse is $\\begin{pmatrix}3&-1\\\\-5&2\\end{pmatrix}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown:
        "Because the determinant is non-zero, the matrix is invertible.",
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
      title: "Compute a $2\\times2$ determinant",
      promptMarkdown:
        "Goal: Evaluate $\\det\\begin{pmatrix}2&-4\\\\-3&4\\end{pmatrix}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $ad-bc$.",
        "$2\\cdot4-(-4)(-3)=8-12$.",
        "The determinant is $-4$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "A negative determinant means orientation is reversed.",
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
      title: "Expand along a row",
      promptMarkdown:
        "Goal: Evaluate $\\det\\begin{pmatrix}1&0&2\\\\0&3&0\\\\4&0&5\\end{pmatrix}$ by expanding along row 2. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: definition of a determinant through minors and recursive expansion.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Only the middle entry of row 2 contributes.",
        "Its sign is positive because $(-1)^{2+2}=1$.",
        "The minor is $\\det\\begin{pmatrix}1&2\\\\4&5\\end{pmatrix}=5-8=-3$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "The determinant is $3(-3)=-9$.",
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
      title: "Track a row swap",
      promptMarkdown:
        "Goal: If $U$ is obtained from $A$ by one row swap and $\\det(U)=6$, find $\\det(A)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: properties of determinants, including row-operation effects and determinant of a product.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "One row swap changes the sign.",
        "$\\det(U)=-\\det(A)$.",
        "So $\\det(A)=-6$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown:
        "Track row-operation effects whenever using elimination for determinants.",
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
      title: "Use echelon form",
      promptMarkdown:
        "Goal: A matrix is row-reduced to upper triangular form with diagonal entries $2,-3,4$ using one row swap and no row scaling. Find the original determinant. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: efficient numerical evaluation of determinants using row-echelon form.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The triangular determinant is $2(-3)4=-24$.",
        "One row swap reversed the sign.",
        "The original determinant is $24$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown:
        "The determinant bookkeeping is as important as the elimination arithmetic.",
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
      title: "Use determinant to decide uniqueness",
      promptMarkdown:
        "Goal: For $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, decide whether $Ax=b$ has a unique solution for every $b\\in\\mathbb{R}^2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: determinants and solutions of Ax = b, including determinant tests for invertibility.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$\\det(A)=1\\cdot4-2\\cdot3=-2$.",
        "The determinant is non-zero.",
        "So $A$ is invertible.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "$Ax=b$ has a unique solution for every right-hand side $b$.",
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
      title: "Find determinant of an inverse",
      promptMarkdown:
        "Goal: If $\\det(A)=5$, find $\\det(A^{-1})$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $AA^{-1}=I$.",
        "$\\det(A)\\det(A^{-1})=\\det(I)=1$.",
        "So $\\det(A^{-1})=1/5$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "The inverse determinant is reciprocal, not negative.",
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
      title: "Compute and interpret",
      promptMarkdown:
        "Goal: Compute $\\det\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$ and interpret invertibility. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$\\det=1\\cdot4-2\\cdot2=0$.",
        "A zero determinant means the matrix is singular.",
        "So the matrix has no inverse.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown:
        "The determinant calculation gives the invertibility classification.",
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
      title: "Choose a Maple command",
      promptMarkdown:
        "Goal: Which Maple-style command computes $\\det(A)$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The determinant is a scalar attached to a square matrix.",
        "The LinearAlgebra command name is `Determinant`.",
        "Apply it to the matrix argument.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown: "Use `Determinant(A)`.",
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
      title: "Use the A5 checklist",
      promptMarkdown:
        "Goal: What should you check before multiplying $AB$ and before using $A^{-1}$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple.",
        "Write the formal anchor before calculating: $\\det A\\ne 0\\iff A^{-1}\\text{ exists}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "For $AB$, check inner dimensions.",
        "For $A^{-1}$, check that $A$ is square and invertible.",
        "Use determinant or row reduction to test invertibility when needed.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Multiplying matrices in an invalid order."
      ],
      conclusionMarkdown:
        "Most A5 errors come from using an operation before checking its hypotheses.",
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
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.1-D: Compute the matrix sum.",
      promptLatex:
        "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}3&2\\\\1&0\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [4, 4],
          [4, 4]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Add corresponding entries.",
      solutionLatex: "\\begin{pmatrix}4&4\\\\4&4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "definition",
        "A5.1-D",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.1-D: Compute the matrix product.",
      promptLatex:
        "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [2, 1],
          [4, 3]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Use row-column products: the columns of the second matrix are swapped standard basis vectors.",
      solutionLatex: "\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "definition",
        "A5.1-D",
        "exam-style",
        "authored-a5-practice"
      ],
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
        "A5.1-D: Choose the correct matrix multiplication dimension rule.",
      promptLatex: "A\\in M_{m\\times n},\\quad B\\in M_{n\\times p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001223-a",
          label: "A",
          bodyMarkdown:
            "If $A$ is $m\\times n$ and $B$ is $n\\times p$, then $AB$ is $m\\times p$."
        },
        {
          id: "00000007-0000-4000-8000-000000001223-b",
          label: "B",
          bodyMarkdown:
            "If $A$ is $m\\times n$ and $B$ is $p\\times n$, then $AB$ is always defined."
        },
        {
          id: "00000007-0000-4000-8000-000000001223-c",
          label: "C",
          bodyMarkdown:
            "Matrix multiplication is entrywise multiplication of equal-sized matrices."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001223-a"]
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The inner dimensions must match; the outer dimensions give the product size.",
      solutionLatex: "AB\\in M_{m\\times p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "definition",
        "A5.1-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000123",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A5.1-D: Fill a quick non-commutativity check for $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$.",
      promptLatex: "AB\\neq BA",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012311",
            promptMarkdown: "Value of $AB$.",
            acceptedLatex: ["\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}"],
            hintMarkdown: "Compute $AB$ by row-column multiplication."
          },
          {
            id: "00000012-0000-4000-8000-000000012312",
            promptMarkdown: "Value of $BA$.",
            acceptedLatex: ["\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}"],
            hintMarkdown: "Now multiply in the opposite order."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The products differ, so matrix multiplication is not commutative in general.",
      solutionLatex:
        "AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\neq\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}=BA",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "definition",
        "A5.1-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000123",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.1-D: If $AB$ exists, how many columns does $AB$ have?",
      promptLatex: "A\\in M_{2\\times3},\\quad B\\in M_{3\\times4}",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product has the outer dimensions $2\\times4$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-D"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "definition",
        "A5.1-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.1-T: Compute the matrix sum.",
      promptLatex:
        "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}3&2\\\\1&0\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [4, 4],
          [4, 4]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Add corresponding entries.",
      solutionLatex: "\\begin{pmatrix}4&4\\\\4&4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "computation",
        "A5.1-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.1-T: Compute the matrix product.",
      promptLatex:
        "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [2, 1],
          [4, 3]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Use row-column products: the columns of the second matrix are swapped standard basis vectors.",
      solutionLatex: "\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "computation",
        "A5.1-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
        "A5.1-T: Choose the correct matrix multiplication dimension rule.",
      promptLatex: "A\\in M_{m\\times n},\\quad B\\in M_{n\\times p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001233-a",
          label: "A",
          bodyMarkdown:
            "If $A$ is $m\\times n$ and $B$ is $n\\times p$, then $AB$ is $m\\times p$."
        },
        {
          id: "00000007-0000-4000-8000-000000001233-b",
          label: "B",
          bodyMarkdown:
            "If $A$ is $m\\times n$ and $B$ is $p\\times n$, then $AB$ is always defined."
        },
        {
          id: "00000007-0000-4000-8000-000000001233-c",
          label: "C",
          bodyMarkdown:
            "Matrix multiplication is entrywise multiplication of equal-sized matrices."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001233-a"]
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The inner dimensions must match; the outer dimensions give the product size.",
      solutionLatex: "AB\\in M_{m\\times p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "computation",
        "A5.1-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A5.1-T: Fill a quick non-commutativity check for $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$.",
      promptLatex: "AB\\neq BA",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012411",
            promptMarkdown: "Value of $AB$.",
            acceptedLatex: ["\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}"],
            hintMarkdown: "Compute $AB$ by row-column multiplication."
          },
          {
            id: "00000012-0000-4000-8000-000000012412",
            promptMarkdown: "Value of $BA$.",
            acceptedLatex: ["\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}"],
            hintMarkdown: "Now multiply in the opposite order."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The products differ, so matrix multiplication is not commutative in general.",
      solutionLatex:
        "AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\neq\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}=BA",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "computation",
        "A5.1-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000124",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.1-T: If $AB$ exists, how many columns does $AB$ have?",
      promptLatex: "A\\in M_{2\\times3},\\quad B\\in M_{3\\times4}",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product has the outer dimensions $2\\times4$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "computation",
        "A5.1-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.1-T: Compute the matrix sum.",
      promptLatex:
        "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}3&2\\\\1&0\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [4, 4],
          [4, 4]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Add corresponding entries.",
      solutionLatex: "\\begin{pmatrix}4&4\\\\4&4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "application",
        "A5.1-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.1-T: Compute the matrix product.",
      promptLatex:
        "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [2, 1],
          [4, 3]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Use row-column products: the columns of the second matrix are swapped standard basis vectors.",
      solutionLatex: "\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "application",
        "A5.1-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
        "A5.1-T: Choose the correct matrix multiplication dimension rule.",
      promptLatex: "A\\in M_{m\\times n},\\quad B\\in M_{n\\times p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001243-a",
          label: "A",
          bodyMarkdown:
            "If $A$ is $m\\times n$ and $B$ is $n\\times p$, then $AB$ is $m\\times p$."
        },
        {
          id: "00000007-0000-4000-8000-000000001243-b",
          label: "B",
          bodyMarkdown:
            "If $A$ is $m\\times n$ and $B$ is $p\\times n$, then $AB$ is always defined."
        },
        {
          id: "00000007-0000-4000-8000-000000001243-c",
          label: "C",
          bodyMarkdown:
            "Matrix multiplication is entrywise multiplication of equal-sized matrices."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001243-a"]
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The inner dimensions must match; the outer dimensions give the product size.",
      solutionLatex: "AB\\in M_{m\\times p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "application",
        "A5.1-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A5.1-T: Fill a quick non-commutativity check for $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$.",
      promptLatex: "AB\\neq BA",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012511",
            promptMarkdown: "Value of $AB$.",
            acceptedLatex: ["\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}"],
            hintMarkdown: "Compute $AB$ by row-column multiplication."
          },
          {
            id: "00000012-0000-4000-8000-000000012512",
            promptMarkdown: "Value of $BA$.",
            acceptedLatex: ["\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}"],
            hintMarkdown: "Now multiply in the opposite order."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The products differ, so matrix multiplication is not commutative in general.",
      solutionLatex:
        "AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\neq\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}=BA",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "application",
        "A5.1-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000125",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.1-T: If $AB$ exists, how many columns does $AB$ have?",
      promptLatex: "A\\in M_{2\\times3},\\quad B\\in M_{3\\times4}",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product has the outer dimensions $2\\times4$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-T"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "application",
        "A5.1-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000126",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.1-H: Compute the matrix sum.",
      promptLatex:
        "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}3&2\\\\1&0\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [4, 4],
          [4, 4]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Add corresponding entries.",
      solutionLatex: "\\begin{pmatrix}4&4\\\\4&4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      tags: ["A5", "A5.1", "theorem", "A5.1-H", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.1-H: Compute the matrix product.",
      promptLatex:
        "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [2, 1],
          [4, 3]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Use row-column products: the columns of the second matrix are swapped standard basis vectors.",
      solutionLatex: "\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      tags: ["A5", "A5.1", "theorem", "A5.1-H", "exam-style", "authored-a5-practice"],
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
        "A5.1-H: Choose the correct matrix multiplication dimension rule.",
      promptLatex: "A\\in M_{m\\times n},\\quad B\\in M_{n\\times p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001253-a",
          label: "A",
          bodyMarkdown:
            "If $A$ is $m\\times n$ and $B$ is $n\\times p$, then $AB$ is $m\\times p$."
        },
        {
          id: "00000007-0000-4000-8000-000000001253-b",
          label: "B",
          bodyMarkdown:
            "If $A$ is $m\\times n$ and $B$ is $p\\times n$, then $AB$ is always defined."
        },
        {
          id: "00000007-0000-4000-8000-000000001253-c",
          label: "C",
          bodyMarkdown:
            "Matrix multiplication is entrywise multiplication of equal-sized matrices."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001253-a"]
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The inner dimensions must match; the outer dimensions give the product size.",
      solutionLatex: "AB\\in M_{m\\times p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      tags: ["A5", "A5.1", "theorem", "A5.1-H", "exam-style", "authored-a5-practice"],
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
        "A5.1-H: Fill a quick non-commutativity check for $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$.",
      promptLatex: "AB\\neq BA",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012611",
            promptMarkdown: "Value of $AB$.",
            acceptedLatex: ["\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}"],
            hintMarkdown: "Compute $AB$ by row-column multiplication."
          },
          {
            id: "00000012-0000-4000-8000-000000012612",
            promptMarkdown: "Value of $BA$.",
            acceptedLatex: ["\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}"],
            hintMarkdown: "Now multiply in the opposite order."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The products differ, so matrix multiplication is not commutative in general.",
      solutionLatex:
        "AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\neq\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}=BA",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      tags: ["A5", "A5.1", "theorem", "A5.1-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000126",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.1-H: If $AB$ exists, how many columns does $AB$ have?",
      promptLatex: "A\\in M_{2\\times3},\\quad B\\in M_{3\\times4}",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product has the outer dimensions $2\\times4$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-H"
        }
      ],
      tags: ["A5", "A5.1", "theorem", "A5.1-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.1-C: Compute the matrix sum.",
      promptLatex:
        "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}3&2\\\\1&0\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [4, 4],
          [4, 4]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Add corresponding entries.",
      solutionLatex: "\\begin{pmatrix}4&4\\\\4&4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "computation",
        "A5.1-C",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.1-C: Compute the matrix product.",
      promptLatex:
        "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [2, 1],
          [4, 3]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Use row-column products: the columns of the second matrix are swapped standard basis vectors.",
      solutionLatex: "\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "computation",
        "A5.1-C",
        "exam-style",
        "authored-a5-practice"
      ],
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
        "A5.1-C: Choose the correct matrix multiplication dimension rule.",
      promptLatex: "A\\in M_{m\\times n},\\quad B\\in M_{n\\times p}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001263-a",
          label: "A",
          bodyMarkdown:
            "If $A$ is $m\\times n$ and $B$ is $n\\times p$, then $AB$ is $m\\times p$."
        },
        {
          id: "00000007-0000-4000-8000-000000001263-b",
          label: "B",
          bodyMarkdown:
            "If $A$ is $m\\times n$ and $B$ is $p\\times n$, then $AB$ is always defined."
        },
        {
          id: "00000007-0000-4000-8000-000000001263-c",
          label: "C",
          bodyMarkdown:
            "Matrix multiplication is entrywise multiplication of equal-sized matrices."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001263-a"]
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The inner dimensions must match; the outer dimensions give the product size.",
      solutionLatex: "AB\\in M_{m\\times p}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "computation",
        "A5.1-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A5.1-C: Fill a quick non-commutativity check for $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$.",
      promptLatex: "AB\\neq BA",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012711",
            promptMarkdown: "Value of $AB$.",
            acceptedLatex: ["\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}"],
            hintMarkdown: "Compute $AB$ by row-column multiplication."
          },
          {
            id: "00000012-0000-4000-8000-000000012712",
            promptMarkdown: "Value of $BA$.",
            acceptedLatex: ["\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}"],
            hintMarkdown: "Now multiply in the opposite order."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The products differ, so matrix multiplication is not commutative in general.",
      solutionLatex:
        "AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\neq\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}=BA",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "computation",
        "A5.1-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000127",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.1-C: If $AB$ exists, how many columns does $AB$ have?",
      promptLatex: "A\\in M_{2\\times3},\\quad B\\in M_{3\\times4}",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.1 Matrix arithmetic and algebra: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product has the outer dimensions $2\\times4$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.1",
          note: "A5.1-C"
        }
      ],
      tags: [
        "A5",
        "A5.1",
        "computation",
        "A5.1-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.2-D: Enter the transpose.",
      promptLatex: "\\left(\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}\\right)^T",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [2, 5],
          [3, 6]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Rows become columns.",
      solutionLatex: "\\begin{pmatrix}1&4\\\\2&5\\\\3&6\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "definition",
        "A5.2-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.2-D: Compute $a^Tb$ for $a=(1,2,3)$ and $b=(4,0,-1)$.",
      promptLatex:
        "\\begin{pmatrix}1&2&3\\end{pmatrix}\\begin{pmatrix}4\\\\0\\\\-1\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$1\\cdot4+2\\cdot0+3\\cdot(-1)=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "definition",
        "A5.2-D",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.2-D: Choose the correct transpose product law.",
      promptLatex: "(AB)^T",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001273-a",
          label: "A",
          bodyMarkdown: "The transpose of a product reverses order: $(AB)^T=B^TA^T$."
        },
        {
          id: "00000007-0000-4000-8000-000000001273-b",
          label: "B",
          bodyMarkdown: "The transpose of a product keeps order: $(AB)^T=A^TB^T$."
        },
        {
          id: "00000007-0000-4000-8000-000000001273-c",
          label: "C",
          bodyMarkdown: "The transpose is defined only for square matrices."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001273-a"]
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The dimensions work only when the order is reversed.",
      solutionLatex: "(AB)^T=B^TA^T",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "definition",
        "A5.2-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A5.2-D: Fill the symmetry check for $A=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}$.",
      promptLatex: "A^T=A",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012821",
            promptMarkdown: "Value of $A^T$.",
            acceptedLatex: ["\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}"],
            hintMarkdown: "Swap rows and columns."
          },
          {
            id: "00000012-0000-4000-8000-000000012822",
            promptMarkdown: "Classification.",
            acceptedLatex: ["A^T=A", "\\text{symmetric}"],
            hintMarkdown: "Compare the transpose with the original matrix."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The matrix equals its transpose, so it is symmetric.",
      solutionLatex: "A^T=A",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "definition",
        "A5.2-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000128",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A5.2-D: Simplify $(ABC)^T$.",
      promptLatex: "(ABC)^T",
      validation: {
        kind: "latex",
        acceptedLatex: ["C^TB^TA^T"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Transpose reverses the product order.",
      solutionLatex: "C^TB^TA^T",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-D"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "definition",
        "A5.2-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000129",
      kind: "matrix",
      difficulty: 2,
      promptMarkdown: "A5.2-T: Enter the transpose.",
      promptLatex: "\\left(\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}\\right)^T",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [2, 5],
          [3, 6]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Rows become columns.",
      solutionLatex: "\\begin{pmatrix}1&4\\\\2&5\\\\3&6\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "application",
        "A5.2-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000129",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "A5.2-T: Compute $a^Tb$ for $a=(1,2,3)$ and $b=(4,0,-1)$.",
      promptLatex:
        "\\begin{pmatrix}1&2&3\\end{pmatrix}\\begin{pmatrix}4\\\\0\\\\-1\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$1\\cdot4+2\\cdot0+3\\cdot(-1)=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "application",
        "A5.2-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.2-T: Choose the correct transpose product law.",
      promptLatex: "(AB)^T",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001283-a",
          label: "A",
          bodyMarkdown: "The transpose of a product reverses order: $(AB)^T=B^TA^T$."
        },
        {
          id: "00000007-0000-4000-8000-000000001283-b",
          label: "B",
          bodyMarkdown: "The transpose of a product keeps order: $(AB)^T=A^TB^T$."
        },
        {
          id: "00000007-0000-4000-8000-000000001283-c",
          label: "C",
          bodyMarkdown: "The transpose is defined only for square matrices."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001283-a"]
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The dimensions work only when the order is reversed.",
      solutionLatex: "(AB)^T=B^TA^T",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-T"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "application",
        "A5.2-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.2-H: Enter the transpose.",
      promptLatex: "\\left(\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}\\right)^T",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [2, 5],
          [3, 6]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Rows become columns.",
      solutionLatex: "\\begin{pmatrix}1&4\\\\2&5\\\\3&6\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      tags: ["A5", "A5.2", "theorem", "A5.2-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.2-H: Compute $a^Tb$ for $a=(1,2,3)$ and $b=(4,0,-1)$.",
      promptLatex:
        "\\begin{pmatrix}1&2&3\\end{pmatrix}\\begin{pmatrix}4\\\\0\\\\-1\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$1\\cdot4+2\\cdot0+3\\cdot(-1)=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      tags: ["A5", "A5.2", "theorem", "A5.2-H", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.2-H: Choose the correct transpose product law.",
      promptLatex: "(AB)^T",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001293-a",
          label: "A",
          bodyMarkdown: "The transpose of a product reverses order: $(AB)^T=B^TA^T$."
        },
        {
          id: "00000007-0000-4000-8000-000000001293-b",
          label: "B",
          bodyMarkdown: "The transpose of a product keeps order: $(AB)^T=A^TB^T$."
        },
        {
          id: "00000007-0000-4000-8000-000000001293-c",
          label: "C",
          bodyMarkdown: "The transpose is defined only for square matrices."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001293-a"]
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The dimensions work only when the order is reversed.",
      solutionLatex: "(AB)^T=B^TA^T",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      tags: ["A5", "A5.2", "theorem", "A5.2-H", "exam-style", "authored-a5-practice"],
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
        "A5.2-H: Fill the symmetry check for $A=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}$.",
      promptLatex: "A^T=A",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013021",
            promptMarkdown: "Value of $A^T$.",
            acceptedLatex: ["\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}"],
            hintMarkdown: "Swap rows and columns."
          },
          {
            id: "00000012-0000-4000-8000-000000013022",
            promptMarkdown: "Classification.",
            acceptedLatex: ["A^T=A", "\\text{symmetric}"],
            hintMarkdown: "Compare the transpose with the original matrix."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The matrix equals its transpose, so it is symmetric.",
      solutionLatex: "A^T=A",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      tags: ["A5", "A5.2", "theorem", "A5.2-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000130",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A5.2-H: Simplify $(ABC)^T$.",
      promptLatex: "(ABC)^T",
      validation: {
        kind: "latex",
        acceptedLatex: ["C^TB^TA^T"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Transpose reverses the product order.",
      solutionLatex: "C^TB^TA^T",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-H"
        }
      ],
      tags: ["A5", "A5.2", "theorem", "A5.2-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.2-C: Enter the transpose.",
      promptLatex: "\\left(\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}\\right)^T",
      validation: {
        kind: "matrix",
        expected: [
          [1, 4],
          [2, 5],
          [3, 6]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Rows become columns.",
      solutionLatex: "\\begin{pmatrix}1&4\\\\2&5\\\\3&6\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "computation",
        "A5.2-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.2-C: Compute $a^Tb$ for $a=(1,2,3)$ and $b=(4,0,-1)$.",
      promptLatex:
        "\\begin{pmatrix}1&2&3\\end{pmatrix}\\begin{pmatrix}4\\\\0\\\\-1\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$1\\cdot4+2\\cdot0+3\\cdot(-1)=1$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "computation",
        "A5.2-C",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.2-C: Choose the correct transpose product law.",
      promptLatex: "(AB)^T",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001303-a",
          label: "A",
          bodyMarkdown: "The transpose of a product reverses order: $(AB)^T=B^TA^T$."
        },
        {
          id: "00000007-0000-4000-8000-000000001303-b",
          label: "B",
          bodyMarkdown: "The transpose of a product keeps order: $(AB)^T=A^TB^T$."
        },
        {
          id: "00000007-0000-4000-8000-000000001303-c",
          label: "C",
          bodyMarkdown: "The transpose is defined only for square matrices."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001303-a"]
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The dimensions work only when the order is reversed.",
      solutionLatex: "(AB)^T=B^TA^T",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "computation",
        "A5.2-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A5.2-C: Fill the symmetry check for $A=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}$.",
      promptLatex: "A^T=A",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013121",
            promptMarkdown: "Value of $A^T$.",
            acceptedLatex: ["\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}"],
            hintMarkdown: "Swap rows and columns."
          },
          {
            id: "00000012-0000-4000-8000-000000013122",
            promptMarkdown: "Classification.",
            acceptedLatex: ["A^T=A", "\\text{symmetric}"],
            hintMarkdown: "Compare the transpose with the original matrix."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The matrix equals its transpose, so it is symmetric.",
      solutionLatex: "A^T=A",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "computation",
        "A5.2-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000131",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A5.2-C: Simplify $(ABC)^T$.",
      promptLatex: "(ABC)^T",
      validation: {
        kind: "latex",
        acceptedLatex: ["C^TB^TA^T"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.2 Transpose: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Transpose reverses the product order.",
      solutionLatex: "C^TB^TA^T",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.2",
          note: "A5.2-C"
        }
      ],
      tags: [
        "A5",
        "A5.2",
        "computation",
        "A5.2-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.3-D: Use the $2\\times2$ formula to find the inverse.",
      promptLatex: "\\left(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\right)^{-1}",
      validation: {
        kind: "matrix",
        expected: [
          [-2, 1],
          [1.5, -0.5]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The determinant is $-2$, so multiply the adjugate by $-1/2$.",
      solutionLatex: "\\begin{pmatrix}-2&1\\\\\\frac{3}{2}&-\\frac{1}{2}\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "definition",
        "A5.3-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A5.3-D: Assuming all inverses exist, simplify $(FGH)^{-1}$.",
      promptLatex: "(FGH)^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["H^{-1}G^{-1}F^{-1}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The inverse of a product reverses the order.",
      solutionLatex: "H^{-1}G^{-1}F^{-1}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "definition",
        "A5.3-D",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.3-D: Choose the correct invertibility criterion.",
      promptLatex: "Ax=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001313-a",
          label: "A",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has only the zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001313-b",
          label: "B",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has a non-zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001313-c",
          label: "C",
          bodyMarkdown: "Every square matrix has an inverse."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001313-a"]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "A non-trivial homogeneous solution proves singularity.",
      solutionLatex: "Ax=0\\Rightarrow x=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "definition",
        "A5.3-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000132",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A5.3-D: Fill the row-reduction inverse algorithm.",
      promptLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013231",
            promptMarkdown: "Starting augmented matrix.",
            acceptedLatex: ["(A\\mid I)"],
            hintMarkdown: "Start by augmenting the matrix with the identity."
          },
          {
            id: "00000012-0000-4000-8000-000000013232",
            promptMarkdown: "Successful final form.",
            acceptedLatex: ["(I\\mid A^{-1})"],
            hintMarkdown:
              "If the left block becomes the identity, the right block is the inverse."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "If the left block cannot become $I$, the matrix is singular.",
      solutionLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "definition",
        "A5.3-D",
        "exam-style",
        "authored-a5-practice"
      ],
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
        "A5.3-D: Solve $Ax=b$ by computing $A^{-1}b$ for the displayed $A^{-1}$ and $b$. Enter the solution as one row.",
      promptLatex:
        "\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [[-2, 5]],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product gives $x=(-2,5)$.",
      solutionLatex: "\\begin{pmatrix}-2\\\\5\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-D"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "definition",
        "A5.3-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.3-T: Use the $2\\times2$ formula to find the inverse.",
      promptLatex: "\\left(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\right)^{-1}",
      validation: {
        kind: "matrix",
        expected: [
          [-2, 1],
          [1.5, -0.5]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The determinant is $-2$, so multiply the adjugate by $-1/2$.",
      solutionLatex: "\\begin{pmatrix}-2&1\\\\\\frac{3}{2}&-\\frac{1}{2}\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A5.3-T: Assuming all inverses exist, simplify $(FGH)^{-1}$.",
      promptLatex: "(FGH)^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["H^{-1}G^{-1}F^{-1}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The inverse of a product reverses the order.",
      solutionLatex: "H^{-1}G^{-1}F^{-1}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.3-T: Choose the correct invertibility criterion.",
      promptLatex: "Ax=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001323-a",
          label: "A",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has only the zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001323-b",
          label: "B",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has a non-zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001323-c",
          label: "C",
          bodyMarkdown: "Every square matrix has an inverse."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001323-a"]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "A non-trivial homogeneous solution proves singularity.",
      solutionLatex: "Ax=0\\Rightarrow x=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.3-T: Fill the row-reduction inverse algorithm.",
      promptLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013331",
            promptMarkdown: "Starting augmented matrix.",
            acceptedLatex: ["(A\\mid I)"],
            hintMarkdown: "Start by augmenting the matrix with the identity."
          },
          {
            id: "00000012-0000-4000-8000-000000013332",
            promptMarkdown: "Successful final form.",
            acceptedLatex: ["(I\\mid A^{-1})"],
            hintMarkdown:
              "If the left block becomes the identity, the right block is the inverse."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "If the left block cannot become $I$, the matrix is singular.",
      solutionLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000133",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A5.3-T: Solve $Ax=b$ by computing $A^{-1}b$ for the displayed $A^{-1}$ and $b$. Enter the solution as one row.",
      promptLatex:
        "\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [[-2, 5]],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product gives $x=(-2,5)$.",
      solutionLatex: "\\begin{pmatrix}-2\\\\5\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.3-T: Use the $2\\times2$ formula to find the inverse.",
      promptLatex: "\\left(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\right)^{-1}",
      validation: {
        kind: "matrix",
        expected: [
          [-2, 1],
          [1.5, -0.5]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The determinant is $-2$, so multiply the adjugate by $-1/2$.",
      solutionLatex: "\\begin{pmatrix}-2&1\\\\\\frac{3}{2}&-\\frac{1}{2}\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "computation",
        "A5.3-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A5.3-T: Assuming all inverses exist, simplify $(FGH)^{-1}$.",
      promptLatex: "(FGH)^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["H^{-1}G^{-1}F^{-1}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The inverse of a product reverses the order.",
      solutionLatex: "H^{-1}G^{-1}F^{-1}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "computation",
        "A5.3-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.3-T: Choose the correct invertibility criterion.",
      promptLatex: "Ax=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001333-a",
          label: "A",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has only the zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001333-b",
          label: "B",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has a non-zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001333-c",
          label: "C",
          bodyMarkdown: "Every square matrix has an inverse."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001333-a"]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "A non-trivial homogeneous solution proves singularity.",
      solutionLatex: "Ax=0\\Rightarrow x=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "computation",
        "A5.3-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.3-T: Fill the row-reduction inverse algorithm.",
      promptLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013431",
            promptMarkdown: "Starting augmented matrix.",
            acceptedLatex: ["(A\\mid I)"],
            hintMarkdown: "Start by augmenting the matrix with the identity."
          },
          {
            id: "00000012-0000-4000-8000-000000013432",
            promptMarkdown: "Successful final form.",
            acceptedLatex: ["(I\\mid A^{-1})"],
            hintMarkdown:
              "If the left block becomes the identity, the right block is the inverse."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "If the left block cannot become $I$, the matrix is singular.",
      solutionLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "computation",
        "A5.3-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000134",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A5.3-T: Solve $Ax=b$ by computing $A^{-1}b$ for the displayed $A^{-1}$ and $b$. Enter the solution as one row.",
      promptLatex:
        "\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [[-2, 5]],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product gives $x=(-2,5)$.",
      solutionLatex: "\\begin{pmatrix}-2\\\\5\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "computation",
        "A5.3-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.3-T: Use the $2\\times2$ formula to find the inverse.",
      promptLatex: "\\left(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\right)^{-1}",
      validation: {
        kind: "matrix",
        expected: [
          [-2, 1],
          [1.5, -0.5]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The determinant is $-2$, so multiply the adjugate by $-1/2$.",
      solutionLatex: "\\begin{pmatrix}-2&1\\\\\\frac{3}{2}&-\\frac{1}{2}\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A5.3-T: Assuming all inverses exist, simplify $(FGH)^{-1}$.",
      promptLatex: "(FGH)^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["H^{-1}G^{-1}F^{-1}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The inverse of a product reverses the order.",
      solutionLatex: "H^{-1}G^{-1}F^{-1}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.3-T: Choose the correct invertibility criterion.",
      promptLatex: "Ax=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001343-a",
          label: "A",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has only the zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001343-b",
          label: "B",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has a non-zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001343-c",
          label: "C",
          bodyMarkdown: "Every square matrix has an inverse."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001343-a"]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "A non-trivial homogeneous solution proves singularity.",
      solutionLatex: "Ax=0\\Rightarrow x=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000135",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A5.3-T: Fill the row-reduction inverse algorithm.",
      promptLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013531",
            promptMarkdown: "Starting augmented matrix.",
            acceptedLatex: ["(A\\mid I)"],
            hintMarkdown: "Start by augmenting the matrix with the identity."
          },
          {
            id: "00000012-0000-4000-8000-000000013532",
            promptMarkdown: "Successful final form.",
            acceptedLatex: ["(I\\mid A^{-1})"],
            hintMarkdown:
              "If the left block becomes the identity, the right block is the inverse."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "If the left block cannot become $I$, the matrix is singular.",
      solutionLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style", "authored-a5-practice"],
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
        "A5.3-T: Solve $Ax=b$ by computing $A^{-1}b$ for the displayed $A^{-1}$ and $b$. Enter the solution as one row.",
      promptLatex:
        "\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [[-2, 5]],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product gives $x=(-2,5)$.",
      solutionLatex: "\\begin{pmatrix}-2\\\\5\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-T", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.3-T: Use the $2\\times2$ formula to find the inverse.",
      promptLatex: "\\left(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\right)^{-1}",
      validation: {
        kind: "matrix",
        expected: [
          [-2, 1],
          [1.5, -0.5]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The determinant is $-2$, so multiply the adjugate by $-1/2$.",
      solutionLatex: "\\begin{pmatrix}-2&1\\\\\\frac{3}{2}&-\\frac{1}{2}\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "application",
        "A5.3-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A5.3-T: Assuming all inverses exist, simplify $(FGH)^{-1}$.",
      promptLatex: "(FGH)^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["H^{-1}G^{-1}F^{-1}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The inverse of a product reverses the order.",
      solutionLatex: "H^{-1}G^{-1}F^{-1}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "application",
        "A5.3-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.3-T: Choose the correct invertibility criterion.",
      promptLatex: "Ax=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001353-a",
          label: "A",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has only the zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001353-b",
          label: "B",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has a non-zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001353-c",
          label: "C",
          bodyMarkdown: "Every square matrix has an inverse."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001353-a"]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "A non-trivial homogeneous solution proves singularity.",
      solutionLatex: "Ax=0\\Rightarrow x=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "application",
        "A5.3-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.3-T: Fill the row-reduction inverse algorithm.",
      promptLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013631",
            promptMarkdown: "Starting augmented matrix.",
            acceptedLatex: ["(A\\mid I)"],
            hintMarkdown: "Start by augmenting the matrix with the identity."
          },
          {
            id: "00000012-0000-4000-8000-000000013632",
            promptMarkdown: "Successful final form.",
            acceptedLatex: ["(I\\mid A^{-1})"],
            hintMarkdown:
              "If the left block becomes the identity, the right block is the inverse."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "If the left block cannot become $I$, the matrix is singular.",
      solutionLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "application",
        "A5.3-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000136",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A5.3-T: Solve $Ax=b$ by computing $A^{-1}b$ for the displayed $A^{-1}$ and $b$. Enter the solution as one row.",
      promptLatex:
        "\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [[-2, 5]],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product gives $x=(-2,5)$.",
      solutionLatex: "\\begin{pmatrix}-2\\\\5\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-T"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "application",
        "A5.3-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.3-H: Use the $2\\times2$ formula to find the inverse.",
      promptLatex: "\\left(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\right)^{-1}",
      validation: {
        kind: "matrix",
        expected: [
          [-2, 1],
          [1.5, -0.5]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The determinant is $-2$, so multiply the adjugate by $-1/2$.",
      solutionLatex: "\\begin{pmatrix}-2&1\\\\\\frac{3}{2}&-\\frac{1}{2}\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A5.3-H: Assuming all inverses exist, simplify $(FGH)^{-1}$.",
      promptLatex: "(FGH)^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["H^{-1}G^{-1}F^{-1}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The inverse of a product reverses the order.",
      solutionLatex: "H^{-1}G^{-1}F^{-1}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-H", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.3-H: Choose the correct invertibility criterion.",
      promptLatex: "Ax=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001363-a",
          label: "A",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has only the zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001363-b",
          label: "B",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has a non-zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001363-c",
          label: "C",
          bodyMarkdown: "Every square matrix has an inverse."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001363-a"]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "A non-trivial homogeneous solution proves singularity.",
      solutionLatex: "Ax=0\\Rightarrow x=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-H", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.3-H: Fill the row-reduction inverse algorithm.",
      promptLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013731",
            promptMarkdown: "Starting augmented matrix.",
            acceptedLatex: ["(A\\mid I)"],
            hintMarkdown: "Start by augmenting the matrix with the identity."
          },
          {
            id: "00000012-0000-4000-8000-000000013732",
            promptMarkdown: "Successful final form.",
            acceptedLatex: ["(I\\mid A^{-1})"],
            hintMarkdown:
              "If the left block becomes the identity, the right block is the inverse."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "If the left block cannot become $I$, the matrix is singular.",
      solutionLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000137",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A5.3-H: Solve $Ax=b$ by computing $A^{-1}b$ for the displayed $A^{-1}$ and $b$. Enter the solution as one row.",
      promptLatex:
        "\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [[-2, 5]],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product gives $x=(-2,5)$.",
      solutionLatex: "\\begin{pmatrix}-2\\\\5\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-H"
        }
      ],
      tags: ["A5", "A5.3", "theorem", "A5.3-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A5.3-C: Use the $2\\times2$ formula to find the inverse.",
      promptLatex: "\\left(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\right)^{-1}",
      validation: {
        kind: "matrix",
        expected: [
          [-2, 1],
          [1.5, -0.5]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The determinant is $-2$, so multiply the adjugate by $-1/2$.",
      solutionLatex: "\\begin{pmatrix}-2&1\\\\\\frac{3}{2}&-\\frac{1}{2}\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "computation",
        "A5.3-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A5.3-C: Assuming all inverses exist, simplify $(FGH)^{-1}$.",
      promptLatex: "(FGH)^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["H^{-1}G^{-1}F^{-1}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The inverse of a product reverses the order.",
      solutionLatex: "H^{-1}G^{-1}F^{-1}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "computation",
        "A5.3-C",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.3-C: Choose the correct invertibility criterion.",
      promptLatex: "Ax=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001373-a",
          label: "A",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has only the zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001373-b",
          label: "B",
          bodyMarkdown:
            "A square matrix is invertible iff $Ax=0$ has a non-zero solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001373-c",
          label: "C",
          bodyMarkdown: "Every square matrix has an inverse."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001373-a"]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "A non-trivial homogeneous solution proves singularity.",
      solutionLatex: "Ax=0\\Rightarrow x=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "computation",
        "A5.3-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000138",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A5.3-C: Fill the row-reduction inverse algorithm.",
      promptLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013831",
            promptMarkdown: "Starting augmented matrix.",
            acceptedLatex: ["(A\\mid I)"],
            hintMarkdown: "Start by augmenting the matrix with the identity."
          },
          {
            id: "00000012-0000-4000-8000-000000013832",
            promptMarkdown: "Successful final form.",
            acceptedLatex: ["(I\\mid A^{-1})"],
            hintMarkdown:
              "If the left block becomes the identity, the right block is the inverse."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "If the left block cannot become $I$, the matrix is singular.",
      solutionLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "computation",
        "A5.3-C",
        "exam-style",
        "authored-a5-practice"
      ],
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
        "A5.3-C: Solve $Ax=b$ by computing $A^{-1}b$ for the displayed $A^{-1}$ and $b$. Enter the solution as one row.",
      promptLatex:
        "\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [[-2, 5]],
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.3 Inverse: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The product gives $x=(-2,5)$.",
      solutionLatex: "\\begin{pmatrix}-2\\\\5\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.3",
          note: "A5.3-C"
        }
      ],
      tags: [
        "A5",
        "A5.3",
        "computation",
        "A5.3-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.4-D: Evaluate the determinant.",
      promptLatex: "\\det\\begin{pmatrix}2&-4\\\\-3&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$2\\cdot4-(-4)(-3)=8-12=-4$.",
      solutionLatex: "-4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "definition",
        "A5.4-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-D: Evaluate the determinant by expanding along the second row.",
      promptLatex: "\\det\\begin{pmatrix}1&0&2\\\\0&3&0\\\\4&0&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -9,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The only contributing term is $3\\det\\begin{pmatrix}1&2\\\\4&5\\end{pmatrix}=3(-3)$.",
      solutionLatex: "-9",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "definition",
        "A5.4-D",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.4-D: Choose the correct determinant row-operation rule.",
      promptLatex: "\\det(A)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001383-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another does not change the determinant."
        },
        {
          id: "00000007-0000-4000-8000-000000001383-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another multiplies the determinant by that multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001383-c",
          label: "C",
          bodyMarkdown: "Swapping two rows leaves the determinant unchanged."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001383-a"]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Row replacement preserves determinant value.",
      solutionLatex: "R_i\\mapsto R_i+\\lambda R_j\\Rightarrow\\det\\text{ unchanged}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "definition",
        "A5.4-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A5.4-D: Fill the determinant-of-inverse derivation.",
      promptLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000013941",
            promptMarkdown: "Matrix identity.",
            acceptedLatex: ["AA^{-1}=I"],
            hintMarkdown: "Start from the inverse identity."
          },
          {
            id: "00000012-0000-4000-8000-000000013942",
            promptMarkdown: "Determinant equation.",
            acceptedLatex: ["\\det(A)\\det(A^{-1})=1"],
            hintMarkdown: "Use $\\det(AB)=\\det(A)\\det(B)$ and $\\det(I)=1$."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Divide by $\\det(A)$ because an invertible matrix has non-zero determinant.",
      solutionLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "definition",
        "A5.4-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000139",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-D: Compute the determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$.",
      promptLatex: "\\det\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The second row is twice the first, so the determinant is zero.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-D"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "definition",
        "A5.4-D",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.4-T: Evaluate the determinant.",
      promptLatex: "\\det\\begin{pmatrix}2&-4\\\\-3&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$2\\cdot4-(-4)(-3)=8-12=-4$.",
      solutionLatex: "-4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "definition",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-T: Evaluate the determinant by expanding along the second row.",
      promptLatex: "\\det\\begin{pmatrix}1&0&2\\\\0&3&0\\\\4&0&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -9,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The only contributing term is $3\\det\\begin{pmatrix}1&2\\\\4&5\\end{pmatrix}=3(-3)$.",
      solutionLatex: "-9",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "definition",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.4-T: Choose the correct determinant row-operation rule.",
      promptLatex: "\\det(A)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001393-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another does not change the determinant."
        },
        {
          id: "00000007-0000-4000-8000-000000001393-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another multiplies the determinant by that multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001393-c",
          label: "C",
          bodyMarkdown: "Swapping two rows leaves the determinant unchanged."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001393-a"]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Row replacement preserves determinant value.",
      solutionLatex: "R_i\\mapsto R_i+\\lambda R_j\\Rightarrow\\det\\text{ unchanged}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "definition",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.4-T: Fill the determinant-of-inverse derivation.",
      promptLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014041",
            promptMarkdown: "Matrix identity.",
            acceptedLatex: ["AA^{-1}=I"],
            hintMarkdown: "Start from the inverse identity."
          },
          {
            id: "00000012-0000-4000-8000-000000014042",
            promptMarkdown: "Determinant equation.",
            acceptedLatex: ["\\det(A)\\det(A^{-1})=1"],
            hintMarkdown: "Use $\\det(AB)=\\det(A)\\det(B)$ and $\\det(I)=1$."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Divide by $\\det(A)$ because an invertible matrix has non-zero determinant.",
      solutionLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "definition",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000140",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-T: Compute the determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$.",
      promptLatex: "\\det\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The second row is twice the first, so the determinant is zero.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "definition",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.4-T: Evaluate the determinant.",
      promptLatex: "\\det\\begin{pmatrix}2&-4\\\\-3&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$2\\cdot4-(-4)(-3)=8-12=-4$.",
      solutionLatex: "-4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-T", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-T: Evaluate the determinant by expanding along the second row.",
      promptLatex: "\\det\\begin{pmatrix}1&0&2\\\\0&3&0\\\\4&0&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -9,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The only contributing term is $3\\det\\begin{pmatrix}1&2\\\\4&5\\end{pmatrix}=3(-3)$.",
      solutionLatex: "-9",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-T", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.4-T: Choose the correct determinant row-operation rule.",
      promptLatex: "\\det(A)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001403-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another does not change the determinant."
        },
        {
          id: "00000007-0000-4000-8000-000000001403-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another multiplies the determinant by that multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001403-c",
          label: "C",
          bodyMarkdown: "Swapping two rows leaves the determinant unchanged."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001403-a"]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Row replacement preserves determinant value.",
      solutionLatex: "R_i\\mapsto R_i+\\lambda R_j\\Rightarrow\\det\\text{ unchanged}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-T", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.4-T: Fill the determinant-of-inverse derivation.",
      promptLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014141",
            promptMarkdown: "Matrix identity.",
            acceptedLatex: ["AA^{-1}=I"],
            hintMarkdown: "Start from the inverse identity."
          },
          {
            id: "00000012-0000-4000-8000-000000014142",
            promptMarkdown: "Determinant equation.",
            acceptedLatex: ["\\det(A)\\det(A^{-1})=1"],
            hintMarkdown: "Use $\\det(AB)=\\det(A)\\det(B)$ and $\\det(I)=1$."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Divide by $\\det(A)$ because an invertible matrix has non-zero determinant.",
      solutionLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-T", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000141",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-T: Compute the determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$.",
      promptLatex: "\\det\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The second row is twice the first, so the determinant is zero.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-T", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.4-T: Evaluate the determinant.",
      promptLatex: "\\det\\begin{pmatrix}2&-4\\\\-3&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$2\\cdot4-(-4)(-3)=8-12=-4$.",
      solutionLatex: "-4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "computation",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-T: Evaluate the determinant by expanding along the second row.",
      promptLatex: "\\det\\begin{pmatrix}1&0&2\\\\0&3&0\\\\4&0&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -9,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The only contributing term is $3\\det\\begin{pmatrix}1&2\\\\4&5\\end{pmatrix}=3(-3)$.",
      solutionLatex: "-9",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "computation",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.4-T: Choose the correct determinant row-operation rule.",
      promptLatex: "\\det(A)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001413-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another does not change the determinant."
        },
        {
          id: "00000007-0000-4000-8000-000000001413-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another multiplies the determinant by that multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001413-c",
          label: "C",
          bodyMarkdown: "Swapping two rows leaves the determinant unchanged."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001413-a"]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Row replacement preserves determinant value.",
      solutionLatex: "R_i\\mapsto R_i+\\lambda R_j\\Rightarrow\\det\\text{ unchanged}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "computation",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.4-T: Fill the determinant-of-inverse derivation.",
      promptLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014241",
            promptMarkdown: "Matrix identity.",
            acceptedLatex: ["AA^{-1}=I"],
            hintMarkdown: "Start from the inverse identity."
          },
          {
            id: "00000012-0000-4000-8000-000000014242",
            promptMarkdown: "Determinant equation.",
            acceptedLatex: ["\\det(A)\\det(A^{-1})=1"],
            hintMarkdown: "Use $\\det(AB)=\\det(A)\\det(B)$ and $\\det(I)=1$."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Divide by $\\det(A)$ because an invertible matrix has non-zero determinant.",
      solutionLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "computation",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000142",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-T: Compute the determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$.",
      promptLatex: "\\det\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The second row is twice the first, so the determinant is zero.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "computation",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.4-T: Evaluate the determinant.",
      promptLatex: "\\det\\begin{pmatrix}2&-4\\\\-3&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$2\\cdot4-(-4)(-3)=8-12=-4$.",
      solutionLatex: "-4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "application",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-T: Evaluate the determinant by expanding along the second row.",
      promptLatex: "\\det\\begin{pmatrix}1&0&2\\\\0&3&0\\\\4&0&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -9,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The only contributing term is $3\\det\\begin{pmatrix}1&2\\\\4&5\\end{pmatrix}=3(-3)$.",
      solutionLatex: "-9",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "application",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.4-T: Choose the correct determinant row-operation rule.",
      promptLatex: "\\det(A)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001423-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another does not change the determinant."
        },
        {
          id: "00000007-0000-4000-8000-000000001423-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another multiplies the determinant by that multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001423-c",
          label: "C",
          bodyMarkdown: "Swapping two rows leaves the determinant unchanged."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001423-a"]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Row replacement preserves determinant value.",
      solutionLatex: "R_i\\mapsto R_i+\\lambda R_j\\Rightarrow\\det\\text{ unchanged}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "application",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A5.4-T: Fill the determinant-of-inverse derivation.",
      promptLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014341",
            promptMarkdown: "Matrix identity.",
            acceptedLatex: ["AA^{-1}=I"],
            hintMarkdown: "Start from the inverse identity."
          },
          {
            id: "00000012-0000-4000-8000-000000014342",
            promptMarkdown: "Determinant equation.",
            acceptedLatex: ["\\det(A)\\det(A^{-1})=1"],
            hintMarkdown: "Use $\\det(AB)=\\det(A)\\det(B)$ and $\\det(I)=1$."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Divide by $\\det(A)$ because an invertible matrix has non-zero determinant.",
      solutionLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "application",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000143",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-T: Compute the determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$.",
      promptLatex: "\\det\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The second row is twice the first, so the determinant is zero.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-T"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "application",
        "A5.4-T",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.4-H: Evaluate the determinant.",
      promptLatex: "\\det\\begin{pmatrix}2&-4\\\\-3&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$2\\cdot4-(-4)(-3)=8-12=-4$.",
      solutionLatex: "-4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-H: Evaluate the determinant by expanding along the second row.",
      promptLatex: "\\det\\begin{pmatrix}1&0&2\\\\0&3&0\\\\4&0&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -9,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The only contributing term is $3\\det\\begin{pmatrix}1&2\\\\4&5\\end{pmatrix}=3(-3)$.",
      solutionLatex: "-9",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-H", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.4-H: Choose the correct determinant row-operation rule.",
      promptLatex: "\\det(A)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001433-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another does not change the determinant."
        },
        {
          id: "00000007-0000-4000-8000-000000001433-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another multiplies the determinant by that multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001433-c",
          label: "C",
          bodyMarkdown: "Swapping two rows leaves the determinant unchanged."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001433-a"]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Row replacement preserves determinant value.",
      solutionLatex: "R_i\\mapsto R_i+\\lambda R_j\\Rightarrow\\det\\text{ unchanged}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-H", "exam-style", "authored-a5-practice"],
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
      promptMarkdown: "A5.4-H: Fill the determinant-of-inverse derivation.",
      promptLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014441",
            promptMarkdown: "Matrix identity.",
            acceptedLatex: ["AA^{-1}=I"],
            hintMarkdown: "Start from the inverse identity."
          },
          {
            id: "00000012-0000-4000-8000-000000014442",
            promptMarkdown: "Determinant equation.",
            acceptedLatex: ["\\det(A)\\det(A^{-1})=1"],
            hintMarkdown: "Use $\\det(AB)=\\det(A)\\det(B)$ and $\\det(I)=1$."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Divide by $\\det(A)$ because an invertible matrix has non-zero determinant.",
      solutionLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000144",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-H: Compute the determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$.",
      promptLatex: "\\det\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The second row is twice the first, so the determinant is zero.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-H"
        }
      ],
      tags: ["A5", "A5.4", "theorem", "A5.4-H", "exam-style", "authored-a5-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A5.4-C: Evaluate the determinant.",
      promptLatex: "\\det\\begin{pmatrix}2&-4\\\\-3&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -4,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "$2\\cdot4-(-4)(-3)=8-12=-4$.",
      solutionLatex: "-4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "computation",
        "A5.4-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-C: Evaluate the determinant by expanding along the second row.",
      promptLatex: "\\det\\begin{pmatrix}1&0&2\\\\0&3&0\\\\4&0&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: -9,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The only contributing term is $3\\det\\begin{pmatrix}1&2\\\\4&5\\end{pmatrix}=3(-3)$.",
      solutionLatex: "-9",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "computation",
        "A5.4-C",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.4-C: Choose the correct determinant row-operation rule.",
      promptLatex: "\\det(A)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001443-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another does not change the determinant."
        },
        {
          id: "00000007-0000-4000-8000-000000001443-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another multiplies the determinant by that multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001443-c",
          label: "C",
          bodyMarkdown: "Swapping two rows leaves the determinant unchanged."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001443-a"]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Row replacement preserves determinant value.",
      solutionLatex: "R_i\\mapsto R_i+\\lambda R_j\\Rightarrow\\det\\text{ unchanged}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "computation",
        "A5.4-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A5.4-C: Fill the determinant-of-inverse derivation.",
      promptLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000014541",
            promptMarkdown: "Matrix identity.",
            acceptedLatex: ["AA^{-1}=I"],
            hintMarkdown: "Start from the inverse identity."
          },
          {
            id: "00000012-0000-4000-8000-000000014542",
            promptMarkdown: "Determinant equation.",
            acceptedLatex: ["\\det(A)\\det(A^{-1})=1"],
            hintMarkdown: "Use $\\det(AB)=\\det(A)\\det(B)$ and $\\det(I)=1$."
          }
        ]
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Divide by $\\det(A)$ because an invertible matrix has non-zero determinant.",
      solutionLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "computation",
        "A5.4-C",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000145",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A5.4-C: Compute the determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$.",
      promptLatex: "\\det\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.4 Determinants: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "The second row is twice the first, so the determinant is zero.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.4",
          note: "A5.4-C"
        }
      ],
      tags: [
        "A5",
        "A5.4",
        "computation",
        "A5.4-C",
        "exam-style",
        "authored-a5-practice"
      ],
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
        "A5.5-A: Type the Maple-style command for the determinant of $A$.",
      promptLatex: "\\det(A)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{Determinant}(A)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.5 Matrices and Maple: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "The LinearAlgebra command is `Determinant(A)`.",
      solutionLatex: "\\texttt{Determinant}(A)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ],
      tags: [
        "A5",
        "A5.5",
        "application",
        "A5.5-A",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000146",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "A5.5-A: Type the Maple-style command for the inverse of $A$.",
      promptLatex: "A^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{MatrixInverse}(A)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.5 Matrices and Maple: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Use this only after checking that the matrix is square and invertible.",
      solutionLatex: "\\texttt{MatrixInverse}(A)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ],
      tags: [
        "A5",
        "A5.5",
        "application",
        "A5.5-A",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.5-A: Choose the correct Maple workflow habit.",
      promptLatex: "\\texttt{with(LinearAlgebra):}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001453-a",
          label: "A",
          bodyMarkdown:
            "Use Maple to check arithmetic, then still interpret dimensions, invertibility, and determinant criteria."
        },
        {
          id: "00000007-0000-4000-8000-000000001453-b",
          label: "B",
          bodyMarkdown:
            "Maple output removes the need to check whether a product or inverse is defined."
        },
        {
          id: "00000007-0000-4000-8000-000000001453-c",
          label: "C",
          bodyMarkdown: "Maple determinant commands apply to non-square matrices."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001453-a"]
      },
      hints: [
        "Use the A5 method from A5.5 Matrices and Maple: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Software checks computation; the student still supplies the mathematical conditions.",
      solutionLatex: "\\text{check and interpret}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.5",
          note: "A5.5-A"
        }
      ],
      tags: [
        "A5",
        "A5.5",
        "application",
        "A5.5-A",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.P-Q: Type the first three stages of the A5 checklist.",
      promptLatex: "A5\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{dimensions}\\to\\text{operation}\\to\\text{criterion}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A5 method from A5.P Problems for Chapter 5: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown:
        "Check whether the operation is defined before applying inverse or determinant criteria.",
      solutionLatex: "\\text{dimensions}\\to\\text{operation}\\to\\text{criterion}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ],
      tags: [
        "A5",
        "A5.P",
        "computation",
        "A5.P-Q",
        "exam-style",
        "authored-a5-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000006",
      subTopicId: "00000003-0000-4000-8000-000000000147",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "A5.P-Q: If $\\det(A)=0$, enter 1 if $A$ is invertible and 0 if it is singular.",
      promptLatex: "\\det(A)=0",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A5 method from A5.P Problems for Chapter 5: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "A square matrix with zero determinant is singular.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ],
      tags: [
        "A5",
        "A5.P",
        "computation",
        "A5.P-Q",
        "exam-style",
        "authored-a5-practice"
      ],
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
      promptMarkdown: "A5.P-Q: Choose the safest A5 exam habit.",
      promptLatex: "A^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001463-a",
          label: "A",
          bodyMarkdown:
            "Use determinants or row reduction to test invertibility before using inverse formulas."
        },
        {
          id: "00000007-0000-4000-8000-000000001463-b",
          label: "B",
          bodyMarkdown: "Use $A^{-1}$ first, then check whether it existed."
        },
        {
          id: "00000007-0000-4000-8000-000000001463-c",
          label: "C",
          bodyMarkdown:
            "For matrix products, dimensions can be checked after multiplying."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001463-a"]
      },
      hints: [
        "Use the A5 method from A5.P Problems for Chapter 5: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
      ],
      solutionMarkdown: "Inverse methods require an invertibility check.",
      solutionLatex: "\\det(A)\\neq0\\text{ or }A\\sim I",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A5.P",
          note: "A5.P-Q"
        }
      ],
      tags: [
        "A5",
        "A5.P",
        "computation",
        "A5.P-Q",
        "exam-style",
        "authored-a5-practice"
      ],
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
        "Use the inverse and determinant trainer to connect the visual model to the formal course technique.",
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
        "Use the line and plane explorer to connect the visual model to the formal course technique.",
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
        "Use the proof step-fill trainer to connect the visual model to the formal course technique.",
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
        "Use the parameter system and gaussian elimination trainer to connect the visual model to the formal course technique.",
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
        "Use the scalar triple product and volume lab to connect the visual model to the formal course technique.",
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
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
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
      title: "A5.1-D A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-D A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-D A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-D A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-D A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-T A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-T A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-H A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-H A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-H A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-H A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-H A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-C A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-C A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-C A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-C A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.1-C A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-D A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-D A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-D A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-D A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-D A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-H A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-H A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-H A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-H A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-H A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-C A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-C A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-C A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-C A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.2-C A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-D A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-D A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-D A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-D A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-D A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-T A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-H A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-H A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-H A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-H A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-H A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-C A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-C A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-C A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-C A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.3-C A5 answer help",
      examples: ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-D A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-D A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-D A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-D A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-D A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-T A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-H A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-H A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-H A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-H A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-H A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-C A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-C A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-C A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-C A5 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.4-C A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.5-A A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.5-A A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.5-A A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.P-Q A5 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.P-Q A5 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A5.P-Q A5 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      latex: "(a)/(b)",
      renderedHint: "Use parentheses around grouped numerators and denominators."
    },
    {
      id: "00000015-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "root",
      label: "Square root",
      latex: "sqrt(x)",
      renderedHint: "Use sqrt(...) for radicals."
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
      latex: "<1,-2,3>",
      renderedHint: "Use angle brackets for vectors."
    },
    {
      id: "00000015-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "matrix",
      label: "Matrix",
      latex: "<<1,3>|<1,2>>",
      renderedHint: "Use Maple column notation: each <...> is one column."
    },
    {
      id: "00000015-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "trig",
      label: "Trigonometry",
      latex: "sin(x)",
      renderedHint: "Use function notation for trig functions."
    },
    {
      id: "00000015-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "limit",
      label: "Limit",
      latex: "limit(f(x), x=a)",
      renderedHint: "Use function-style notation when a typed limit is requested."
    },
    {
      id: "00000015-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "derivative",
      label: "Derivative",
      latex: "diff(x^2,x)",
      renderedHint: "Use diff(expression, variable) for derivative notation."
    },
    {
      id: "00000015-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "integral",
      label: "Integral",
      latex: "int(x,x)",
      renderedHint: "Use int(expression, variable) when typing an integral formula."
    },
    {
      id: "00000015-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "complex",
      label: "Complex",
      latex: "r*(cos(theta)+i*sin(theta))",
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
      "00000007-0000-4000-8000-000000001225",
      "00000007-0000-4000-8000-000000001231",
      "00000007-0000-4000-8000-000000001232",
      "00000007-0000-4000-8000-000000001233",
      "00000007-0000-4000-8000-000000001235",
      "00000007-0000-4000-8000-000000001241",
      "00000007-0000-4000-8000-000000001242"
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
      questionKinds: ["matrix", "matrix", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001221",
        "00000007-0000-4000-8000-000000001222",
        "00000007-0000-4000-8000-000000001223",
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
      questionKinds: ["matrix", "matrix", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001231",
        "00000007-0000-4000-8000-000000001232",
        "00000007-0000-4000-8000-000000001233",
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
      questionKinds: ["matrix", "matrix", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001241",
        "00000007-0000-4000-8000-000000001242",
        "00000007-0000-4000-8000-000000001243",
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
      questionKinds: ["matrix", "matrix", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001251",
        "00000007-0000-4000-8000-000000001252",
        "00000007-0000-4000-8000-000000001253",
        "00000007-0000-4000-8000-000000001255"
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
      questionKinds: ["matrix", "matrix", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001261",
        "00000007-0000-4000-8000-000000001262",
        "00000007-0000-4000-8000-000000001263",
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
      questionKinds: ["matrix", "numeric", "mcq", "step-derivation", "free-form-latex"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001271",
        "00000007-0000-4000-8000-000000001272",
        "00000007-0000-4000-8000-000000001273",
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
      questionKinds: ["matrix", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 3,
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
      questionKinds: ["matrix", "numeric", "mcq", "step-derivation", "free-form-latex"],
      questionCount: 5,
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001291",
        "00000007-0000-4000-8000-000000001292",
        "00000007-0000-4000-8000-000000001293",
        "00000007-0000-4000-8000-000000001295"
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
      questionKinds: ["matrix", "numeric", "mcq", "step-derivation", "free-form-latex"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001301",
        "00000007-0000-4000-8000-000000001302",
        "00000007-0000-4000-8000-000000001303",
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001311",
        "00000007-0000-4000-8000-000000001312",
        "00000007-0000-4000-8000-000000001313",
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001321",
        "00000007-0000-4000-8000-000000001322",
        "00000007-0000-4000-8000-000000001323",
        "00000007-0000-4000-8000-000000001325"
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001331",
        "00000007-0000-4000-8000-000000001332",
        "00000007-0000-4000-8000-000000001333",
        "00000007-0000-4000-8000-000000001335"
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001341",
        "00000007-0000-4000-8000-000000001342",
        "00000007-0000-4000-8000-000000001343",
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001351",
        "00000007-0000-4000-8000-000000001352",
        "00000007-0000-4000-8000-000000001353",
        "00000007-0000-4000-8000-000000001355"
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001361",
        "00000007-0000-4000-8000-000000001362",
        "00000007-0000-4000-8000-000000001363",
        "00000007-0000-4000-8000-000000001365"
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001371",
        "00000007-0000-4000-8000-000000001372",
        "00000007-0000-4000-8000-000000001373",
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
      questionKinds: ["numeric", "numeric", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "scalar-triple-volume",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001381",
        "00000007-0000-4000-8000-000000001382",
        "00000007-0000-4000-8000-000000001383",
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
      questionKinds: ["numeric", "numeric", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001391",
        "00000007-0000-4000-8000-000000001392",
        "00000007-0000-4000-8000-000000001393",
        "00000007-0000-4000-8000-000000001395"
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
      questionKinds: ["numeric", "numeric", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001401",
        "00000007-0000-4000-8000-000000001402",
        "00000007-0000-4000-8000-000000001403",
        "00000007-0000-4000-8000-000000001405"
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
      questionKinds: ["numeric", "numeric", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001411",
        "00000007-0000-4000-8000-000000001412",
        "00000007-0000-4000-8000-000000001413",
        "00000007-0000-4000-8000-000000001415"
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
      questionKinds: ["numeric", "numeric", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001421",
        "00000007-0000-4000-8000-000000001422",
        "00000007-0000-4000-8000-000000001423",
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
      questionKinds: ["numeric", "numeric", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001431",
        "00000007-0000-4000-8000-000000001432",
        "00000007-0000-4000-8000-000000001433",
        "00000007-0000-4000-8000-000000001435"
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
      questionKinds: ["numeric", "numeric", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001441",
        "00000007-0000-4000-8000-000000001442",
        "00000007-0000-4000-8000-000000001443",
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
      questionKinds: ["free-form-latex", "free-form-latex", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 3,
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
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A5 manual authored exam-quality pass",
      authoredQuestionCount: 3,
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
