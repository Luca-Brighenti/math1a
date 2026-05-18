import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000002",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A1",
    strand: "algebra",
    title: "Introduction to Vectors",
    order: 2,
    topicIds: ["00000002-0000-4000-8000-000000000002"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A1",
        note: "A1"
      }
    ],
    summary: "Full-course study track for Introduction to Vectors."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000002",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A1",
    strand: "algebra",
    course: "shared",
    title: "Introduction to Vectors",
    summary:
      "scalar versus vector quantities; magnitude and direction; geometric vector notation. geometric vectors as the notes' first model of vectors before the algebraic R^n definition. two-dimensional vector quantities, bearings, component resol...",
    order: 2,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000001"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000004",
      "00000003-0000-4000-8000-000000000005",
      "00000003-0000-4000-8000-000000000006",
      "00000003-0000-4000-8000-000000000007",
      "00000003-0000-4000-8000-000000000008",
      "00000003-0000-4000-8000-000000000009",
      "00000003-0000-4000-8000-000000000010",
      "00000003-0000-4000-8000-000000000011",
      "00000003-0000-4000-8000-000000000012",
      "00000003-0000-4000-8000-000000000013",
      "00000003-0000-4000-8000-000000000014",
      "00000003-0000-4000-8000-000000000015",
      "00000003-0000-4000-8000-000000000016",
      "00000003-0000-4000-8000-000000000017",
      "00000003-0000-4000-8000-000000000018",
      "00000003-0000-4000-8000-000000000019",
      "00000003-0000-4000-8000-000000000020",
      "00000003-0000-4000-8000-000000000021",
      "00000003-0000-4000-8000-000000000022",
      "00000003-0000-4000-8000-000000000023",
      "00000003-0000-4000-8000-000000000024",
      "00000003-0000-4000-8000-000000000025",
      "00000003-0000-4000-8000-000000000026",
      "00000003-0000-4000-8000-000000000027",
      "00000003-0000-4000-8000-000000000028",
      "00000003-0000-4000-8000-000000000029",
      "00000003-0000-4000-8000-000000000030",
      "00000003-0000-4000-8000-000000000031",
      "00000003-0000-4000-8000-000000000032",
      "00000003-0000-4000-8000-000000000033",
      "00000003-0000-4000-8000-000000000034",
      "00000003-0000-4000-8000-000000000035",
      "00000003-0000-4000-8000-000000000036"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A1",
        note: "A1"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.1-T",
      title: "Topic: scalar versus vector quantities",
      order: 4,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. scalar versus vector quantities; magnitude and direction; geometric vector notation. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.1 Vector quantities and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.1-T",
      title:
        "Subtopic: geometric vectors as the notes' first model of vectors before the algebraic R^n d...",
      order: 5,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000041",
        "00000007-0000-4000-8000-000000000042",
        "00000007-0000-4000-8000-000000000043",
        "00000007-0000-4000-8000-000000000044",
        "00000007-0000-4000-8000-000000000045"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.1 Vector quantities and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.1-T",
      title:
        "Subtopic: two-dimensional vector quantities, bearings, component resolution, and displaceme...",
      order: 6,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000051",
        "00000007-0000-4000-8000-000000000052",
        "00000007-0000-4000-8000-000000000053",
        "00000007-0000-4000-8000-000000000054",
        "00000007-0000-4000-8000-000000000055"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. two-dimensional vector quantities, bearings, component resolution, and displacement applications. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.1 Vector quantities and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.1-D",
      title: "Definitions: zero vector",
      order: 7,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000061",
        "00000007-0000-4000-8000-000000000062",
        "00000007-0000-4000-8000-000000000063",
        "00000007-0000-4000-8000-000000000064",
        "00000007-0000-4000-8000-000000000065"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.1 Vector quantities and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.1-C",
      title: "Worked examples: simplify vector expressions",
      order: 8,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000071",
        "00000007-0000-4000-8000-000000000072",
        "00000007-0000-4000-8000-000000000073",
        "00000007-0000-4000-8000-000000000074",
        "00000007-0000-4000-8000-000000000075"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.1 Vector quantities and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-T",
      title: "Topic: coordinate vectors in R^2 and R^n",
      order: 9,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000081",
        "00000007-0000-4000-8000-000000000082",
        "00000007-0000-4000-8000-000000000083",
        "00000007-0000-4000-8000-000000000084",
        "00000007-0000-4000-8000-000000000085"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-T",
      title:
        "Subtopic: vectors in R^2 and agreement between coordinate vectors and geometric vectors",
      order: 10,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000091",
        "00000007-0000-4000-8000-000000000092",
        "00000007-0000-4000-8000-000000000093",
        "00000007-0000-4000-8000-000000000094",
        "00000007-0000-4000-8000-000000000095"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. vectors in R^2 and agreement between coordinate vectors and geometric vectors. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-T",
      title:
        "Subtopic: vectors in R^n, including higher-dimensional coordinates and component notation",
      order: 11,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000101",
        "00000007-0000-4000-8000-000000000102",
        "00000007-0000-4000-8000-000000000103",
        "00000007-0000-4000-8000-000000000104",
        "00000007-0000-4000-8000-000000000105"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. vectors in R^n, including higher-dimensional coordinates and component notation. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-D",
      title: "Definitions: R^n",
      order: 12,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000111",
        "00000007-0000-4000-8000-000000000112",
        "00000007-0000-4000-8000-000000000113",
        "00000007-0000-4000-8000-000000000114",
        "00000007-0000-4000-8000-000000000115"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-H",
      title:
        "Theorem/proposition family: algebraic component operations agree with geometric vector operations in R^2",
      order: 13,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000121",
        "00000007-0000-4000-8000-000000000122",
        "00000007-0000-4000-8000-000000000123"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.2-C",
      title: "Worked examples: identify elements of R^n",
      order: 14,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000131",
        "00000007-0000-4000-8000-000000000132",
        "00000007-0000-4000-8000-000000000133",
        "00000007-0000-4000-8000-000000000134",
        "00000007-0000-4000-8000-000000000135"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-T",
      title: "Topic: analytic geometry in two, three, and n dimensions",
      order: 15,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000141",
        "00000007-0000-4000-8000-000000000142",
        "00000007-0000-4000-8000-000000000143",
        "00000007-0000-4000-8000-000000000144",
        "00000007-0000-4000-8000-000000000145"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-T",
      title:
        "Subtopic: two-dimensional analytic geometry with coordinates and displacement vectors",
      order: 16,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000151",
        "00000007-0000-4000-8000-000000000152",
        "00000007-0000-4000-8000-000000000153",
        "00000007-0000-4000-8000-000000000154",
        "00000007-0000-4000-8000-000000000155"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. two-dimensional analytic geometry with coordinates and displacement vectors. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000017",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-T",
      title:
        "Subtopic: three-dimensional analytic geometry with position vectors and coordinate displace...",
      order: 17,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000161",
        "00000007-0000-4000-8000-000000000162",
        "00000007-0000-4000-8000-000000000163",
        "00000007-0000-4000-8000-000000000164",
        "00000007-0000-4000-8000-000000000165"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. three-dimensional analytic geometry with position vectors and coordinate displacement. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000018",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-T",
      title:
        "Subtopic: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length...",
      order: 18,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000171",
        "00000007-0000-4000-8000-000000000172",
        "00000007-0000-4000-8000-000000000173",
        "00000007-0000-4000-8000-000000000174",
        "00000007-0000-4000-8000-000000000175"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000019",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-D",
      title: "Definitions: parallel non-zero vectors",
      order: 19,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000181",
        "00000007-0000-4000-8000-000000000182",
        "00000007-0000-4000-8000-000000000183",
        "00000007-0000-4000-8000-000000000184",
        "00000007-0000-4000-8000-000000000185"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000020",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.3-C",
      title: "Worked examples: test parallelism",
      order: 20,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000191",
        "00000007-0000-4000-8000-000000000192",
        "00000007-0000-4000-8000-000000000193",
        "00000007-0000-4000-8000-000000000194",
        "00000007-0000-4000-8000-000000000195"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-T",
      title:
        "Topic: lines through the origin, translated lines, parametric vector form, Cartesian for...",
      order: 21,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000201",
        "00000007-0000-4000-8000-000000000202",
        "00000007-0000-4000-8000-000000000203",
        "00000007-0000-4000-8000-000000000204",
        "00000007-0000-4000-8000-000000000205"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-T",
      title:
        "Subtopic: lines in R^2, including parametric vector form and Cartesian form conversion",
      order: 22,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000211",
        "00000007-0000-4000-8000-000000000212",
        "00000007-0000-4000-8000-000000000213",
        "00000007-0000-4000-8000-000000000214",
        "00000007-0000-4000-8000-000000000215"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. lines in R^2, including parametric vector form and Cartesian form conversion. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-T",
      title:
        "Subtopic: lines in R^3, including parametric vector equations and Cartesian/symmetric descr...",
      order: 23,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000221",
        "00000007-0000-4000-8000-000000000222",
        "00000007-0000-4000-8000-000000000223",
        "00000007-0000-4000-8000-000000000224",
        "00000007-0000-4000-8000-000000000225"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-T",
      title:
        "Subtopic: lines through two given points in R^n, using point-difference direction vectors",
      order: 24,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000231",
        "00000007-0000-4000-8000-000000000232",
        "00000007-0000-4000-8000-000000000233",
        "00000007-0000-4000-8000-000000000234",
        "00000007-0000-4000-8000-000000000235"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. lines through two given points in R^n, using point-difference direction vectors. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-D",
      title: "Definitions: span of a non-zero vector",
      order: 25,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000241",
        "00000007-0000-4000-8000-000000000242",
        "00000007-0000-4000-8000-000000000243",
        "00000007-0000-4000-8000-000000000244",
        "00000007-0000-4000-8000-000000000245"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000026",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.4-C",
      title: "Worked examples: draw spanned lines in R^2",
      order: 26,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000251",
        "00000007-0000-4000-8000-000000000252",
        "00000007-0000-4000-8000-000000000253",
        "00000007-0000-4000-8000-000000000254",
        "00000007-0000-4000-8000-000000000255"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000027",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-T",
      title: "Topic: planes through the origin and translated planes",
      order: 27,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000261",
        "00000007-0000-4000-8000-000000000262",
        "00000007-0000-4000-8000-000000000263",
        "00000007-0000-4000-8000-000000000264",
        "00000007-0000-4000-8000-000000000265"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-T",
      title:
        "Subtopic: linear combination and span as the language for constructing planes",
      order: 28,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000271",
        "00000007-0000-4000-8000-000000000272",
        "00000007-0000-4000-8000-000000000273",
        "00000007-0000-4000-8000-000000000274",
        "00000007-0000-4000-8000-000000000275"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. linear combination and span as the language for constructing planes. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-T",
      title: "Subtopic: parametric vector form of a plane",
      order: 29,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000281",
        "00000007-0000-4000-8000-000000000282",
        "00000007-0000-4000-8000-000000000283",
        "00000007-0000-4000-8000-000000000284",
        "00000007-0000-4000-8000-000000000285"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. parametric vector form of a plane. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-T",
      title: "Subtopic: Cartesian form of a plane in R^3",
      order: 30,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000291",
        "00000007-0000-4000-8000-000000000292",
        "00000007-0000-4000-8000-000000000293",
        "00000007-0000-4000-8000-000000000294",
        "00000007-0000-4000-8000-000000000295"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. Cartesian form of a plane in R^3. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-D",
      title: "Definitions: linear combination",
      order: 31,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000301",
        "00000007-0000-4000-8000-000000000302",
        "00000007-0000-4000-8000-000000000303",
        "00000007-0000-4000-8000-000000000304",
        "00000007-0000-4000-8000-000000000305"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-H",
      title:
        "Theorem: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin",
      order: 32,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000311",
        "00000007-0000-4000-8000-000000000312",
        "00000007-0000-4000-8000-000000000313"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. in R^3, the span of two non-zero non-parallel vectors is a plane through the origin. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.5-C",
      title: "Worked examples: express vectors as linear combinations",
      order: 33,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000321",
        "00000007-0000-4000-8000-000000000322",
        "00000007-0000-4000-8000-000000000323",
        "00000007-0000-4000-8000-000000000324",
        "00000007-0000-4000-8000-000000000325"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.6-A",
      title:
        "Application: Maple vector syntax for creating vectors, vector operations, lines, and planes",
      order: 34,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple vector syntax for creating vectors, vector operations, lines, and planes. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.6 Vectors and Maple and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.6-C",
      title:
        "Worked examples: use Maple-style commands to calculate vector arithmetic and geometry outputs",
      order: 35,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. use Maple-style commands to calculate vector arithmetic and geometry outputs. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.6 Vectors and Maple and is included as an exam-ready study unit for A1. Introduction to Vectors."
    },
    {
      id: "00000003-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A1.P-Q",
      title:
        "Practice categories: vector arithmetic, geometry proofs, R^n operations, line equations, plane equatio...",
      order: 36,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.P Problems for Chapter 1 and is included as an exam-ready study unit for A1. Introduction to Vectors."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      inventoryCode: "A1.1-T",
      kind: "definition",
      title: "A1.1-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. scalar versus vector quantities; magnitude and direction; geometric vector notation. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.1 Vector quantities and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      inventoryCode: "A1.1-T",
      kind: "definition",
      title: "A1.1-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.1 Vector quantities and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000041",
        "00000007-0000-4000-8000-000000000042",
        "00000007-0000-4000-8000-000000000043",
        "00000007-0000-4000-8000-000000000044",
        "00000007-0000-4000-8000-000000000045"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      inventoryCode: "A1.1-T",
      kind: "application",
      title: "A1.1-T Subtopic",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. two-dimensional vector quantities, bearings, component resolution, and displacement applications. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.1 Vector quantities and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000051",
        "00000007-0000-4000-8000-000000000052",
        "00000007-0000-4000-8000-000000000053",
        "00000007-0000-4000-8000-000000000054",
        "00000007-0000-4000-8000-000000000055"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      inventoryCode: "A1.1-D",
      kind: "definition",
      title: "A1.1-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.1 Vector quantities and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000061",
        "00000007-0000-4000-8000-000000000062",
        "00000007-0000-4000-8000-000000000063",
        "00000007-0000-4000-8000-000000000064",
        "00000007-0000-4000-8000-000000000065"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      inventoryCode: "A1.1-C",
      kind: "computation",
      title: "A1.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.1 Vector quantities and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000000071",
        "00000007-0000-4000-8000-000000000072",
        "00000007-0000-4000-8000-000000000073",
        "00000007-0000-4000-8000-000000000074",
        "00000007-0000-4000-8000-000000000075"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      inventoryCode: "A1.2-T",
      kind: "definition",
      title: "A1.2-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000081",
        "00000007-0000-4000-8000-000000000082",
        "00000007-0000-4000-8000-000000000083",
        "00000007-0000-4000-8000-000000000084",
        "00000007-0000-4000-8000-000000000085"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      inventoryCode: "A1.2-T",
      kind: "definition",
      title: "A1.2-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. vectors in R^2 and agreement between coordinate vectors and geometric vectors. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000091",
        "00000007-0000-4000-8000-000000000092",
        "00000007-0000-4000-8000-000000000093",
        "00000007-0000-4000-8000-000000000094",
        "00000007-0000-4000-8000-000000000095"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      inventoryCode: "A1.2-T",
      kind: "definition",
      title: "A1.2-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. vectors in R^n, including higher-dimensional coordinates and component notation. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000101",
        "00000007-0000-4000-8000-000000000102",
        "00000007-0000-4000-8000-000000000103",
        "00000007-0000-4000-8000-000000000104",
        "00000007-0000-4000-8000-000000000105"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      inventoryCode: "A1.2-D",
      kind: "definition",
      title: "A1.2-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000111",
        "00000007-0000-4000-8000-000000000112",
        "00000007-0000-4000-8000-000000000113",
        "00000007-0000-4000-8000-000000000114",
        "00000007-0000-4000-8000-000000000115"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      inventoryCode: "A1.2-H",
      kind: "theorem",
      title: "A1.2-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000000121",
        "00000007-0000-4000-8000-000000000122",
        "00000007-0000-4000-8000-000000000123"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      inventoryCode: "A1.2-C",
      kind: "computation",
      title: "A1.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.2 Vector quantities and R^n and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000131",
        "00000007-0000-4000-8000-000000000132",
        "00000007-0000-4000-8000-000000000133",
        "00000007-0000-4000-8000-000000000134",
        "00000007-0000-4000-8000-000000000135"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      inventoryCode: "A1.3-T",
      kind: "definition",
      title: "A1.3-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000141",
        "00000007-0000-4000-8000-000000000142",
        "00000007-0000-4000-8000-000000000143",
        "00000007-0000-4000-8000-000000000144",
        "00000007-0000-4000-8000-000000000145"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      inventoryCode: "A1.3-T",
      kind: "definition",
      title: "A1.3-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. two-dimensional analytic geometry with coordinates and displacement vectors. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000000151",
        "00000007-0000-4000-8000-000000000152",
        "00000007-0000-4000-8000-000000000153",
        "00000007-0000-4000-8000-000000000154",
        "00000007-0000-4000-8000-000000000155"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000017",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      inventoryCode: "A1.3-T",
      kind: "definition",
      title: "A1.3-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. three-dimensional analytic geometry with position vectors and coordinate displacement. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000161",
        "00000007-0000-4000-8000-000000000162",
        "00000007-0000-4000-8000-000000000163",
        "00000007-0000-4000-8000-000000000164",
        "00000007-0000-4000-8000-000000000165"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000018",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      inventoryCode: "A1.3-T",
      kind: "definition",
      title: "A1.3-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000171",
        "00000007-0000-4000-8000-000000000172",
        "00000007-0000-4000-8000-000000000173",
        "00000007-0000-4000-8000-000000000174",
        "00000007-0000-4000-8000-000000000175"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000019",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      inventoryCode: "A1.3-D",
      kind: "definition",
      title: "A1.3-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000181",
        "00000007-0000-4000-8000-000000000182",
        "00000007-0000-4000-8000-000000000183",
        "00000007-0000-4000-8000-000000000184",
        "00000007-0000-4000-8000-000000000185"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000020",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      inventoryCode: "A1.3-C",
      kind: "computation",
      title: "A1.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.3 R^n and analytic geometry and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000191",
        "00000007-0000-4000-8000-000000000192",
        "00000007-0000-4000-8000-000000000193",
        "00000007-0000-4000-8000-000000000194",
        "00000007-0000-4000-8000-000000000195"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      inventoryCode: "A1.4-T",
      kind: "definition",
      title: "A1.4-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000201",
        "00000007-0000-4000-8000-000000000202",
        "00000007-0000-4000-8000-000000000203",
        "00000007-0000-4000-8000-000000000204",
        "00000007-0000-4000-8000-000000000205"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      inventoryCode: "A1.4-T",
      kind: "definition",
      title: "A1.4-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. lines in R^2, including parametric vector form and Cartesian form conversion. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000211",
        "00000007-0000-4000-8000-000000000212",
        "00000007-0000-4000-8000-000000000213",
        "00000007-0000-4000-8000-000000000214",
        "00000007-0000-4000-8000-000000000215"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      inventoryCode: "A1.4-T",
      kind: "definition",
      title: "A1.4-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000221",
        "00000007-0000-4000-8000-000000000222",
        "00000007-0000-4000-8000-000000000223",
        "00000007-0000-4000-8000-000000000224",
        "00000007-0000-4000-8000-000000000225"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      inventoryCode: "A1.4-T",
      kind: "definition",
      title: "A1.4-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. lines through two given points in R^n, using point-difference direction vectors. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000231",
        "00000007-0000-4000-8000-000000000232",
        "00000007-0000-4000-8000-000000000233",
        "00000007-0000-4000-8000-000000000234",
        "00000007-0000-4000-8000-000000000235"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      inventoryCode: "A1.4-D",
      kind: "definition",
      title: "A1.4-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000241",
        "00000007-0000-4000-8000-000000000242",
        "00000007-0000-4000-8000-000000000243",
        "00000007-0000-4000-8000-000000000244",
        "00000007-0000-4000-8000-000000000245"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000026",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      inventoryCode: "A1.4-C",
      kind: "computation",
      title: "A1.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.4 Lines and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000251",
        "00000007-0000-4000-8000-000000000252",
        "00000007-0000-4000-8000-000000000253",
        "00000007-0000-4000-8000-000000000254",
        "00000007-0000-4000-8000-000000000255"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000027",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      inventoryCode: "A1.5-T",
      kind: "definition",
      title: "A1.5-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000261",
        "00000007-0000-4000-8000-000000000262",
        "00000007-0000-4000-8000-000000000263",
        "00000007-0000-4000-8000-000000000264",
        "00000007-0000-4000-8000-000000000265"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      inventoryCode: "A1.5-T",
      kind: "definition",
      title: "A1.5-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. linear combination and span as the language for constructing planes. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000271",
        "00000007-0000-4000-8000-000000000272",
        "00000007-0000-4000-8000-000000000273",
        "00000007-0000-4000-8000-000000000274",
        "00000007-0000-4000-8000-000000000275"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      inventoryCode: "A1.5-T",
      kind: "definition",
      title: "A1.5-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. parametric vector form of a plane. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000281",
        "00000007-0000-4000-8000-000000000282",
        "00000007-0000-4000-8000-000000000283",
        "00000007-0000-4000-8000-000000000284",
        "00000007-0000-4000-8000-000000000285"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      inventoryCode: "A1.5-T",
      kind: "definition",
      title: "A1.5-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. Cartesian form of a plane in R^3. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000291",
        "00000007-0000-4000-8000-000000000292",
        "00000007-0000-4000-8000-000000000293",
        "00000007-0000-4000-8000-000000000294",
        "00000007-0000-4000-8000-000000000295"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      inventoryCode: "A1.5-D",
      kind: "definition",
      title: "A1.5-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000301",
        "00000007-0000-4000-8000-000000000302",
        "00000007-0000-4000-8000-000000000303",
        "00000007-0000-4000-8000-000000000304",
        "00000007-0000-4000-8000-000000000305"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      inventoryCode: "A1.5-H",
      kind: "theorem",
      title: "A1.5-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. in R^3, the span of two non-zero non-parallel vectors is a plane through the origin. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000311",
        "00000007-0000-4000-8000-000000000312",
        "00000007-0000-4000-8000-000000000313"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      inventoryCode: "A1.5-C",
      kind: "computation",
      title: "A1.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.5 Planes and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000321",
        "00000007-0000-4000-8000-000000000322",
        "00000007-0000-4000-8000-000000000323",
        "00000007-0000-4000-8000-000000000324",
        "00000007-0000-4000-8000-000000000325"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      inventoryCode: "A1.6-A",
      kind: "application",
      title: "A1.6-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple vector syntax for creating vectors, vector operations, lines, and planes. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.6 Vectors and Maple and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      inventoryCode: "A1.6-C",
      kind: "computation",
      title: "A1.6-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. use Maple-style commands to calculate vector arithmetic and geometry outputs. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.6 Vectors and Maple and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      inventoryCode: "A1.P-Q",
      kind: "computation",
      title: "A1.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions. Core method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically. Formal anchor: \\mathbf{u}+\\mathbf{v}. Common trap: Confusing a vector with its magnitude. Exam move: Translate the geometric statement into component arithmetic before simplifying. This lesson is tied to A1.P Problems for Chapter 1 and is included as an exam-ready study unit for A1. Introduction to Vectors.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      inventoryCode: "A1.1-T",
      title: "Worked example for A1.1-T",
      promptMarkdown:
        "Use the notes' topic material to handle: scalar versus vector quantities; magnitude and direction; geometric vector notation.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.1 Vector quantities.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      inventoryCode: "A1.1-T",
      title: "Worked example for A1.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: geometric vectors as the notes' first model of vectors before the algebraic R^n definition.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.1 Vector quantities.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      inventoryCode: "A1.1-T",
      title: "Worked example for A1.1-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: two-dimensional vector quantities, bearings, component resolution, and displacement applications.",
      stepsMarkdown: [
        "Identify the item as a application task from A1.1 Vector quantities.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      inventoryCode: "A1.1-D",
      title: "Worked example for A1.1-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.1 Vector quantities.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      inventoryCode: "A1.1-C",
      title: "Worked example for A1.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems.",
      stepsMarkdown: [
        "Identify the item as a computation task from A1.1 Vector quantities.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      inventoryCode: "A1.2-T",
      title: "Worked example for A1.2-T",
      promptMarkdown:
        "Use the notes' topic material to handle: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.2 Vector quantities and R^n.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      inventoryCode: "A1.2-T",
      title: "Worked example for A1.2-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: vectors in R^2 and agreement between coordinate vectors and geometric vectors.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.2 Vector quantities and R^n.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      inventoryCode: "A1.2-T",
      title: "Worked example for A1.2-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: vectors in R^n, including higher-dimensional coordinates and component notation.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.2 Vector quantities and R^n.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      inventoryCode: "A1.2-D",
      title: "Worked example for A1.2-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.2 Vector quantities and R^n.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      inventoryCode: "A1.2-H",
      title: "Worked example for A1.2-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A1.2 Vector quantities and R^n.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      inventoryCode: "A1.2-C",
      title: "Worked example for A1.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors.",
      stepsMarkdown: [
        "Identify the item as a computation task from A1.2 Vector quantities and R^n.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      inventoryCode: "A1.3-T",
      title: "Worked example for A1.3-T",
      promptMarkdown:
        "Use the notes' topic material to handle: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.3 R^n and analytic geometry.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      inventoryCode: "A1.3-T",
      title: "Worked example for A1.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: two-dimensional analytic geometry with coordinates and displacement vectors.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.3 R^n and analytic geometry.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000017",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      inventoryCode: "A1.3-T",
      title: "Worked example for A1.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: three-dimensional analytic geometry with position vectors and coordinate displacement.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.3 R^n and analytic geometry.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000018",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      inventoryCode: "A1.3-T",
      title: "Worked example for A1.3-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.3 R^n and analytic geometry.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000019",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      inventoryCode: "A1.3-D",
      title: "Worked example for A1.3-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.3 R^n and analytic geometry.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000020",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      inventoryCode: "A1.3-C",
      title: "Worked example for A1.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n.",
      stepsMarkdown: [
        "Identify the item as a computation task from A1.3 R^n and analytic geometry.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      inventoryCode: "A1.4-T",
      title: "Worked example for A1.4-T",
      promptMarkdown:
        "Use the notes' topic material to handle: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.4 Lines.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      inventoryCode: "A1.4-T",
      title: "Worked example for A1.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: lines in R^2, including parametric vector form and Cartesian form conversion.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.4 Lines.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      inventoryCode: "A1.4-T",
      title: "Worked example for A1.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.4 Lines.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      inventoryCode: "A1.4-T",
      title: "Worked example for A1.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: lines through two given points in R^n, using point-difference direction vectors.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.4 Lines.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      inventoryCode: "A1.4-D",
      title: "Worked example for A1.4-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.4 Lines.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000026",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      inventoryCode: "A1.4-C",
      title: "Worked example for A1.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection.",
      stepsMarkdown: [
        "Identify the item as a computation task from A1.4 Lines.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000027",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      inventoryCode: "A1.5-T",
      title: "Worked example for A1.5-T",
      promptMarkdown:
        "Use the notes' topic material to handle: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.5 Planes.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      inventoryCode: "A1.5-T",
      title: "Worked example for A1.5-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: linear combination and span as the language for constructing planes.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.5 Planes.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      inventoryCode: "A1.5-T",
      title: "Worked example for A1.5-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: parametric vector form of a plane.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.5 Planes.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      inventoryCode: "A1.5-T",
      title: "Worked example for A1.5-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: Cartesian form of a plane in R^3.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.5 Planes.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      inventoryCode: "A1.5-D",
      title: "Worked example for A1.5-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane.",
      stepsMarkdown: [
        "Identify the item as a definition task from A1.5 Planes.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      inventoryCode: "A1.5-H",
      title: "Worked example for A1.5-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A1.5 Planes.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      inventoryCode: "A1.5-C",
      title: "Worked example for A1.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations.",
      stepsMarkdown: [
        "Identify the item as a computation task from A1.5 Planes.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      inventoryCode: "A1.6-A",
      title: "Worked example for A1.6-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple vector syntax for creating vectors, vector operations, lines, and planes.",
      stepsMarkdown: [
        "Identify the item as a application task from A1.6 Vectors and Maple.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      inventoryCode: "A1.6-C",
      title: "Worked example for A1.6-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: use Maple-style commands to calculate vector arithmetic and geometry outputs.",
      stepsMarkdown: [
        "Identify the item as a computation task from A1.6 Vectors and Maple.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      inventoryCode: "A1.P-Q",
      title: "Worked example for A1.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions.",
      stepsMarkdown: [
        "Identify the item as a computation task from A1.P Problems for Chapter 1.",
        "Write the formal anchor first: \\mathbf{u}+\\mathbf{v}.",
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Translate the geometric statement into component arithmetic before simplifying."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      inventoryCode: "A1.1-T",
      title: "Practice set: A1.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      inventoryCode: "A1.1-T",
      title: "Practice set: A1.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000041",
        "00000007-0000-4000-8000-000000000042",
        "00000007-0000-4000-8000-000000000043",
        "00000007-0000-4000-8000-000000000044",
        "00000007-0000-4000-8000-000000000045"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      inventoryCode: "A1.1-T",
      title: "Practice set: A1.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000051",
        "00000007-0000-4000-8000-000000000052",
        "00000007-0000-4000-8000-000000000053",
        "00000007-0000-4000-8000-000000000054",
        "00000007-0000-4000-8000-000000000055"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      inventoryCode: "A1.1-D",
      title: "Practice set: A1.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000061",
        "00000007-0000-4000-8000-000000000062",
        "00000007-0000-4000-8000-000000000063",
        "00000007-0000-4000-8000-000000000064",
        "00000007-0000-4000-8000-000000000065"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      inventoryCode: "A1.1-C",
      title: "Practice set: A1.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000071",
        "00000007-0000-4000-8000-000000000072",
        "00000007-0000-4000-8000-000000000073",
        "00000007-0000-4000-8000-000000000074",
        "00000007-0000-4000-8000-000000000075"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      inventoryCode: "A1.2-T",
      title: "Practice set: A1.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000081",
        "00000007-0000-4000-8000-000000000082",
        "00000007-0000-4000-8000-000000000083",
        "00000007-0000-4000-8000-000000000084",
        "00000007-0000-4000-8000-000000000085"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      inventoryCode: "A1.2-T",
      title: "Practice set: A1.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000091",
        "00000007-0000-4000-8000-000000000092",
        "00000007-0000-4000-8000-000000000093",
        "00000007-0000-4000-8000-000000000094",
        "00000007-0000-4000-8000-000000000095"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      inventoryCode: "A1.2-T",
      title: "Practice set: A1.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000101",
        "00000007-0000-4000-8000-000000000102",
        "00000007-0000-4000-8000-000000000103",
        "00000007-0000-4000-8000-000000000104",
        "00000007-0000-4000-8000-000000000105"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      inventoryCode: "A1.2-D",
      title: "Practice set: A1.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000111",
        "00000007-0000-4000-8000-000000000112",
        "00000007-0000-4000-8000-000000000113",
        "00000007-0000-4000-8000-000000000114",
        "00000007-0000-4000-8000-000000000115"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      inventoryCode: "A1.2-H",
      title: "Practice set: A1.2-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000121",
        "00000007-0000-4000-8000-000000000122",
        "00000007-0000-4000-8000-000000000123"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      inventoryCode: "A1.2-C",
      title: "Practice set: A1.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000131",
        "00000007-0000-4000-8000-000000000132",
        "00000007-0000-4000-8000-000000000133",
        "00000007-0000-4000-8000-000000000134",
        "00000007-0000-4000-8000-000000000135"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      inventoryCode: "A1.3-T",
      title: "Practice set: A1.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000141",
        "00000007-0000-4000-8000-000000000142",
        "00000007-0000-4000-8000-000000000143",
        "00000007-0000-4000-8000-000000000144",
        "00000007-0000-4000-8000-000000000145"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      inventoryCode: "A1.3-T",
      title: "Practice set: A1.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000151",
        "00000007-0000-4000-8000-000000000152",
        "00000007-0000-4000-8000-000000000153",
        "00000007-0000-4000-8000-000000000154",
        "00000007-0000-4000-8000-000000000155"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000017",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      inventoryCode: "A1.3-T",
      title: "Practice set: A1.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000161",
        "00000007-0000-4000-8000-000000000162",
        "00000007-0000-4000-8000-000000000163",
        "00000007-0000-4000-8000-000000000164",
        "00000007-0000-4000-8000-000000000165"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000018",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      inventoryCode: "A1.3-T",
      title: "Practice set: A1.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000171",
        "00000007-0000-4000-8000-000000000172",
        "00000007-0000-4000-8000-000000000173",
        "00000007-0000-4000-8000-000000000174",
        "00000007-0000-4000-8000-000000000175"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000019",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      inventoryCode: "A1.3-D",
      title: "Practice set: A1.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000181",
        "00000007-0000-4000-8000-000000000182",
        "00000007-0000-4000-8000-000000000183",
        "00000007-0000-4000-8000-000000000184",
        "00000007-0000-4000-8000-000000000185"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000020",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      inventoryCode: "A1.3-C",
      title: "Practice set: A1.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000191",
        "00000007-0000-4000-8000-000000000192",
        "00000007-0000-4000-8000-000000000193",
        "00000007-0000-4000-8000-000000000194",
        "00000007-0000-4000-8000-000000000195"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      inventoryCode: "A1.4-T",
      title: "Practice set: A1.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000201",
        "00000007-0000-4000-8000-000000000202",
        "00000007-0000-4000-8000-000000000203",
        "00000007-0000-4000-8000-000000000204",
        "00000007-0000-4000-8000-000000000205"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      inventoryCode: "A1.4-T",
      title: "Practice set: A1.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000211",
        "00000007-0000-4000-8000-000000000212",
        "00000007-0000-4000-8000-000000000213",
        "00000007-0000-4000-8000-000000000214",
        "00000007-0000-4000-8000-000000000215"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      inventoryCode: "A1.4-T",
      title: "Practice set: A1.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000221",
        "00000007-0000-4000-8000-000000000222",
        "00000007-0000-4000-8000-000000000223",
        "00000007-0000-4000-8000-000000000224",
        "00000007-0000-4000-8000-000000000225"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      inventoryCode: "A1.4-T",
      title: "Practice set: A1.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000231",
        "00000007-0000-4000-8000-000000000232",
        "00000007-0000-4000-8000-000000000233",
        "00000007-0000-4000-8000-000000000234",
        "00000007-0000-4000-8000-000000000235"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      inventoryCode: "A1.4-D",
      title: "Practice set: A1.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000241",
        "00000007-0000-4000-8000-000000000242",
        "00000007-0000-4000-8000-000000000243",
        "00000007-0000-4000-8000-000000000244",
        "00000007-0000-4000-8000-000000000245"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000026",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      inventoryCode: "A1.4-C",
      title: "Practice set: A1.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000251",
        "00000007-0000-4000-8000-000000000252",
        "00000007-0000-4000-8000-000000000253",
        "00000007-0000-4000-8000-000000000254",
        "00000007-0000-4000-8000-000000000255"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000027",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      inventoryCode: "A1.5-T",
      title: "Practice set: A1.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000261",
        "00000007-0000-4000-8000-000000000262",
        "00000007-0000-4000-8000-000000000263",
        "00000007-0000-4000-8000-000000000264",
        "00000007-0000-4000-8000-000000000265"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000028",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      inventoryCode: "A1.5-T",
      title: "Practice set: A1.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000271",
        "00000007-0000-4000-8000-000000000272",
        "00000007-0000-4000-8000-000000000273",
        "00000007-0000-4000-8000-000000000274",
        "00000007-0000-4000-8000-000000000275"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000029",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      inventoryCode: "A1.5-T",
      title: "Practice set: A1.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000281",
        "00000007-0000-4000-8000-000000000282",
        "00000007-0000-4000-8000-000000000283",
        "00000007-0000-4000-8000-000000000284",
        "00000007-0000-4000-8000-000000000285"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000030",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      inventoryCode: "A1.5-T",
      title: "Practice set: A1.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000291",
        "00000007-0000-4000-8000-000000000292",
        "00000007-0000-4000-8000-000000000293",
        "00000007-0000-4000-8000-000000000294",
        "00000007-0000-4000-8000-000000000295"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      inventoryCode: "A1.5-D",
      title: "Practice set: A1.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000301",
        "00000007-0000-4000-8000-000000000302",
        "00000007-0000-4000-8000-000000000303",
        "00000007-0000-4000-8000-000000000304",
        "00000007-0000-4000-8000-000000000305"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      inventoryCode: "A1.5-H",
      title: "Practice set: A1.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000311",
        "00000007-0000-4000-8000-000000000312",
        "00000007-0000-4000-8000-000000000313"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      inventoryCode: "A1.5-C",
      title: "Practice set: A1.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000321",
        "00000007-0000-4000-8000-000000000322",
        "00000007-0000-4000-8000-000000000323",
        "00000007-0000-4000-8000-000000000324",
        "00000007-0000-4000-8000-000000000325"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      inventoryCode: "A1.6-A",
      title: "Practice set: A1.6-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      inventoryCode: "A1.6-C",
      title: "Practice set: A1.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      inventoryCode: "A1.P-Q",
      title: "Practice set: A1.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.1-T: scalar versus vector quantities; magnitude and direction; geometric vector notation. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a definition study unit: scalar versus vector quantities; magnitude and direction; geometric vector notation. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-T: scalar versus vector quantities; magnitude and direction; geometric vector notation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a definition study unit: scalar versus vector quantities; magnitude and direction; geometric vector notation. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.1-T: scalar versus vector quantities; magnitude and direction; geometric vector notation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000033-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000033-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000033-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000033-3"]
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.1-T as a definition study unit: scalar versus vector quantities; magnitude and direction; geometric vector notation. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-T: scalar versus vector quantities; magnitude and direction; geometric vector notation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a definition study unit: scalar versus vector quantities; magnitude and direction; geometric vector notation. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000004",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-T: scalar versus vector quantities; magnitude and direction; geometric vector notation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a definition study unit: scalar versus vector quantities; magnitude and direction; geometric vector notation. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.1-T: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a definition study unit: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-T: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a definition study unit: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.1-T: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000043-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000043-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000043-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000043-3"]
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.1-T as a definition study unit: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-T: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a definition study unit: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000005",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-T: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a definition study unit: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.1-T: two-dimensional vector quantities, bearings, component resolution, and displacement applications. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a application study unit: two-dimensional vector quantities, bearings, component resolution, and displacement applications. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "application", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-T: two-dimensional vector quantities, bearings, component resolution, and displacement applications. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a application study unit: two-dimensional vector quantities, bearings, component resolution, and displacement applications. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "application", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.1-T: two-dimensional vector quantities, bearings, component resolution, and displacement applications. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000053-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000053-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000053-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000053-3"]
      },
      hints: [
        "Use the application role and the section A1.1 Vector quantities.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.1-T as a application study unit: two-dimensional vector quantities, bearings, component resolution, and displacement applications. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "application", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-T: two-dimensional vector quantities, bearings, component resolution, and displacement applications. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a application study unit: two-dimensional vector quantities, bearings, component resolution, and displacement applications. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "application", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000006",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-T: two-dimensional vector quantities, bearings, component resolution, and displacement applications. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-T as a application study unit: two-dimensional vector quantities, bearings, component resolution, and displacement applications. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ],
      tags: ["A1", "A1.1", "application", "A1.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.1-D: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-D as a definition study unit: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-D: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-D as a definition study unit: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.1-D: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000063-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000063-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000063-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000063-3"]
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.1-D as a definition study unit: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-D: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-D as a definition study unit: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000007",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-D: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-D as a definition study unit: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ],
      tags: ["A1", "A1.1", "definition", "A1.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.1-C: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-C as a computation study unit: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      tags: ["A1", "A1.1", "computation", "A1.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.1-C: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-C as a computation study unit: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      tags: ["A1", "A1.1", "computation", "A1.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.1-C: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000073-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000073-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000073-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000073-3"]
      },
      hints: [
        "Use the computation role and the section A1.1 Vector quantities.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.1-C as a computation study unit: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      tags: ["A1", "A1.1", "computation", "A1.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A1.1-C: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000002031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000002032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-C as a computation study unit: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      tags: ["A1", "A1.1", "computation", "A1.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000008",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A1.1-C: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000002041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000002042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A1.1 Vector quantities.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.1-C as a computation study unit: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ],
      tags: ["A1", "A1.1", "computation", "A1.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.2-T: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-T: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.2-T: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000083-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000083-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000083-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000083-3"]
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-T: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000009",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-T: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.2-T: vectors in R^2 and agreement between coordinate vectors and geometric vectors. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: vectors in R^2 and agreement between coordinate vectors and geometric vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-T: vectors in R^2 and agreement between coordinate vectors and geometric vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: vectors in R^2 and agreement between coordinate vectors and geometric vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.2-T: vectors in R^2 and agreement between coordinate vectors and geometric vectors. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000093-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000093-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000093-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000093-3"]
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: vectors in R^2 and agreement between coordinate vectors and geometric vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-T: vectors in R^2 and agreement between coordinate vectors and geometric vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: vectors in R^2 and agreement between coordinate vectors and geometric vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000010",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-T: vectors in R^2 and agreement between coordinate vectors and geometric vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: vectors in R^2 and agreement between coordinate vectors and geometric vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.2-T: vectors in R^n, including higher-dimensional coordinates and component notation. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: vectors in R^n, including higher-dimensional coordinates and component notation. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-T: vectors in R^n, including higher-dimensional coordinates and component notation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: vectors in R^n, including higher-dimensional coordinates and component notation. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.2-T: vectors in R^n, including higher-dimensional coordinates and component notation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000103-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000103-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000103-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000103-3"]
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: vectors in R^n, including higher-dimensional coordinates and component notation. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-T: vectors in R^n, including higher-dimensional coordinates and component notation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: vectors in R^n, including higher-dimensional coordinates and component notation. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000011",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-T: vectors in R^n, including higher-dimensional coordinates and component notation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-T as a definition study unit: vectors in R^n, including higher-dimensional coordinates and component notation. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.2-D: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-D as a definition study unit: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-D: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-D as a definition study unit: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.2-D: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000113-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000113-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000113-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000113-3"]
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.2-D as a definition study unit: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-D: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-D as a definition study unit: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000012",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-D: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-D as a definition study unit: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ],
      tags: ["A1", "A1.2", "definition", "A1.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A1.2-H: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-H as a theorem study unit: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ],
      tags: ["A1", "A1.2", "theorem", "A1.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. A1.2-H: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-H as a theorem study unit: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ],
      tags: ["A1", "A1.2", "theorem", "A1.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000013",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A1.2-H: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000123-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000123-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000123-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000123-3"]
      },
      hints: [
        "Use the theorem role and the section A1.2 Vector quantities and R^n.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.2-H as a theorem study unit: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ],
      tags: ["A1", "A1.2", "theorem", "A1.2-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.2-C: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-C as a computation study unit: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      tags: ["A1", "A1.2", "computation", "A1.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-C: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-C as a computation study unit: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      tags: ["A1", "A1.2", "computation", "A1.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.2-C: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000133-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000133-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000133-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000133-3"]
      },
      hints: [
        "Use the computation role and the section A1.2 Vector quantities and R^n.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.2-C as a computation study unit: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      tags: ["A1", "A1.2", "computation", "A1.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-C: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-C as a computation study unit: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      tags: ["A1", "A1.2", "computation", "A1.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000014",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.2-C: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.2 Vector quantities and R^n.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.2-C as a computation study unit: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ],
      tags: ["A1", "A1.2", "computation", "A1.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.3-T: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.3-T: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000143-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000143-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000143-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000143-3"]
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000015",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.3-T: two-dimensional analytic geometry with coordinates and displacement vectors. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: two-dimensional analytic geometry with coordinates and displacement vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: two-dimensional analytic geometry with coordinates and displacement vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: two-dimensional analytic geometry with coordinates and displacement vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.3-T: two-dimensional analytic geometry with coordinates and displacement vectors. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000153-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000153-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000153-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000153-3"]
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: two-dimensional analytic geometry with coordinates and displacement vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: two-dimensional analytic geometry with coordinates and displacement vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: two-dimensional analytic geometry with coordinates and displacement vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000016",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: two-dimensional analytic geometry with coordinates and displacement vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: two-dimensional analytic geometry with coordinates and displacement vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.3-T: three-dimensional analytic geometry with position vectors and coordinate displacement. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: three-dimensional analytic geometry with position vectors and coordinate displacement. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: three-dimensional analytic geometry with position vectors and coordinate displacement. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: three-dimensional analytic geometry with position vectors and coordinate displacement. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.3-T: three-dimensional analytic geometry with position vectors and coordinate displacement. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000163-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000163-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000163-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000163-3"]
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: three-dimensional analytic geometry with position vectors and coordinate displacement. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: three-dimensional analytic geometry with position vectors and coordinate displacement. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: three-dimensional analytic geometry with position vectors and coordinate displacement. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000017",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: three-dimensional analytic geometry with position vectors and coordinate displacement. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: three-dimensional analytic geometry with position vectors and coordinate displacement. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.3-T: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.3-T: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000173-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000173-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000173-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000173-3"]
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000018",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-T: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-T as a definition study unit: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.3-D: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-D as a definition study unit: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-D: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-D as a definition study unit: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.3-D: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000183-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000183-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000183-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000183-3"]
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.3-D as a definition study unit: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-D: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-D as a definition study unit: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000019",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-D: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-D as a definition study unit: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ],
      tags: ["A1", "A1.3", "definition", "A1.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.3-C: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-C as a computation study unit: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      tags: ["A1", "A1.3", "computation", "A1.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-C: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-C as a computation study unit: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      tags: ["A1", "A1.3", "computation", "A1.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.3-C: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000193-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000193-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000193-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000193-3"]
      },
      hints: [
        "Use the computation role and the section A1.3 R^n and analytic geometry.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.3-C as a computation study unit: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      tags: ["A1", "A1.3", "computation", "A1.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-C: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-C as a computation study unit: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      tags: ["A1", "A1.3", "computation", "A1.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000020",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.3-C: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.3 R^n and analytic geometry.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.3-C as a computation study unit: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ],
      tags: ["A1", "A1.3", "computation", "A1.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.4-T: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.4-T: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000203-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000203-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000203-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000203-3"]
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000021",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.4-T: lines in R^2, including parametric vector form and Cartesian form conversion. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines in R^2, including parametric vector form and Cartesian form conversion. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines in R^2, including parametric vector form and Cartesian form conversion. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines in R^2, including parametric vector form and Cartesian form conversion. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.4-T: lines in R^2, including parametric vector form and Cartesian form conversion. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000213-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000213-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000213-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000213-3"]
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines in R^2, including parametric vector form and Cartesian form conversion. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines in R^2, including parametric vector form and Cartesian form conversion. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines in R^2, including parametric vector form and Cartesian form conversion. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000022",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines in R^2, including parametric vector form and Cartesian form conversion. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines in R^2, including parametric vector form and Cartesian form conversion. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.4-T: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.4-T: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000223-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000223-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000223-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000223-3"]
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000023",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.4-T: lines through two given points in R^n, using point-difference direction vectors. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines through two given points in R^n, using point-difference direction vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines through two given points in R^n, using point-difference direction vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines through two given points in R^n, using point-difference direction vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.4-T: lines through two given points in R^n, using point-difference direction vectors. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000233-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000233-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000233-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000233-3"]
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines through two given points in R^n, using point-difference direction vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines through two given points in R^n, using point-difference direction vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines through two given points in R^n, using point-difference direction vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000024",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-T: lines through two given points in R^n, using point-difference direction vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-T as a definition study unit: lines through two given points in R^n, using point-difference direction vectors. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.4-D: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-D as a definition study unit: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-D: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-D as a definition study unit: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.4-D: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000243-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000243-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000243-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000243-3"]
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.4-D as a definition study unit: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-D: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-D as a definition study unit: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000025",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-D: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-D as a definition study unit: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ],
      tags: ["A1", "A1.4", "definition", "A1.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.4-C: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-C as a computation study unit: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      tags: ["A1", "A1.4", "computation", "A1.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-C: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-C as a computation study unit: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      tags: ["A1", "A1.4", "computation", "A1.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.4-C: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000253-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000253-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000253-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000253-3"]
      },
      hints: [
        "Use the computation role and the section A1.4 Lines.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.4-C as a computation study unit: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      tags: ["A1", "A1.4", "computation", "A1.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-C: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-C as a computation study unit: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      tags: ["A1", "A1.4", "computation", "A1.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000026",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.4-C: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.4 Lines.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.4-C as a computation study unit: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ],
      tags: ["A1", "A1.4", "computation", "A1.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.5-T: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.5-T: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000263-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000263-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000263-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000263-3"]
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000027",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.5-T: linear combination and span as the language for constructing planes. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: linear combination and span as the language for constructing planes. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: linear combination and span as the language for constructing planes. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: linear combination and span as the language for constructing planes. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.5-T: linear combination and span as the language for constructing planes. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000273-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000273-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000273-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000273-3"]
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: linear combination and span as the language for constructing planes. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: linear combination and span as the language for constructing planes. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: linear combination and span as the language for constructing planes. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000028",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: linear combination and span as the language for constructing planes. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: linear combination and span as the language for constructing planes. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.5-T: parametric vector form of a plane. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: parametric vector form of a plane. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: parametric vector form of a plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: parametric vector form of a plane. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.5-T: parametric vector form of a plane. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000283-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000283-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000283-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000283-3"]
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: parametric vector form of a plane. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: parametric vector form of a plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: parametric vector form of a plane. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000029",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: parametric vector form of a plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: parametric vector form of a plane. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.5-T: Cartesian form of a plane in R^3. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: Cartesian form of a plane in R^3. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: Cartesian form of a plane in R^3. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: Cartesian form of a plane in R^3. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.5-T: Cartesian form of a plane in R^3. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000293-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000293-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000293-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000293-3"]
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: Cartesian form of a plane in R^3. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: Cartesian form of a plane in R^3. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: Cartesian form of a plane in R^3. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000030",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-T: Cartesian form of a plane in R^3. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-T as a definition study unit: Cartesian form of a plane in R^3. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.5-D: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-D as a definition study unit: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-D: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-D as a definition study unit: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.5-D: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000303-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000303-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000303-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000303-3"]
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.5-D as a definition study unit: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-D: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-D as a definition study unit: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000031",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-D: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-D as a definition study unit: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ],
      tags: ["A1", "A1.5", "definition", "A1.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A1.5-H: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-H as a theorem study unit: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ],
      tags: ["A1", "A1.5", "theorem", "A1.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. A1.5-H: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-H as a theorem study unit: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ],
      tags: ["A1", "A1.5", "theorem", "A1.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000032",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A1.5-H: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000313-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000313-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000313-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000313-3"]
      },
      hints: [
        "Use the theorem role and the section A1.5 Planes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.5-H as a theorem study unit: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ],
      tags: ["A1", "A1.5", "theorem", "A1.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A1.5-C: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-C as a computation study unit: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      tags: ["A1", "A1.5", "computation", "A1.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-C: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-C as a computation study unit: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      tags: ["A1", "A1.5", "computation", "A1.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A1.5-C: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000323-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000323-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000323-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000323-3"]
      },
      hints: [
        "Use the computation role and the section A1.5 Planes.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.5-C as a computation study unit: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      tags: ["A1", "A1.5", "computation", "A1.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-C: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-C as a computation study unit: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      tags: ["A1", "A1.5", "computation", "A1.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000033",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A1.5-C: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.5 Planes.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.5-C as a computation study unit: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ],
      tags: ["A1", "A1.5", "computation", "A1.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A1.6-A: Maple vector syntax for creating vectors, vector operations, lines, and planes. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A1.6 Vectors and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.6-A as a application study unit: Maple vector syntax for creating vectors, vector operations, lines, and planes. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ],
      tags: ["A1", "A1.6", "application", "A1.6-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. A1.6-A: Maple vector syntax for creating vectors, vector operations, lines, and planes. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A1.6 Vectors and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.6-A as a application study unit: Maple vector syntax for creating vectors, vector operations, lines, and planes. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ],
      tags: ["A1", "A1.6", "application", "A1.6-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A1.6-A: Maple vector syntax for creating vectors, vector operations, lines, and planes. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000333-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000333-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000333-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000333-3"]
      },
      hints: [
        "Use the application role and the section A1.6 Vectors and Maple.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.6-A as a application study unit: Maple vector syntax for creating vectors, vector operations, lines, and planes. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ],
      tags: ["A1", "A1.6", "application", "A1.6-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A1.6-C: use Maple-style commands to calculate vector arithmetic and geometry outputs. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A1.6 Vectors and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.6-C as a computation study unit: use Maple-style commands to calculate vector arithmetic and geometry outputs. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ],
      tags: ["A1", "A1.6", "computation", "A1.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. A1.6-C: use Maple-style commands to calculate vector arithmetic and geometry outputs. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.6 Vectors and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.6-C as a computation study unit: use Maple-style commands to calculate vector arithmetic and geometry outputs. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ],
      tags: ["A1", "A1.6", "computation", "A1.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A1.6-C: use Maple-style commands to calculate vector arithmetic and geometry outputs. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000343-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000343-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000343-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000343-3"]
      },
      hints: [
        "Use the computation role and the section A1.6 Vectors and Maple.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.6-C as a computation study unit: use Maple-style commands to calculate vector arithmetic and geometry outputs. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ],
      tags: ["A1", "A1.6", "computation", "A1.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A1.P-Q: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions. Translate the geometric statement into component arithmetic before simplifying.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}", "u+v"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A1.P Problems for Chapter 1.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.P-Q as a computation study unit: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ],
      tags: ["A1", "A1.P", "computation", "A1.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. A1.P-Q: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 2],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A1.P Problems for Chapter 1.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A1.P-Q as a computation study unit: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ],
      tags: ["A1", "A1.P", "computation", "A1.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A1.P-Q: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000353-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically."
        },
        {
          id: "00000007-0000-4000-8000-000000000353-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000353-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000353-3"]
      },
      hints: [
        "Use the computation role and the section A1.P Problems for Chapter 1.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A1.P-Q as a computation study unit: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions. Start from \\mathbf{u}+\\mathbf{v}, apply the chapter method (Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.), and avoid the common trap: Confusing a vector with its magnitude.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\mathbf{u}+\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ],
      tags: ["A1", "A1.P", "computation", "A1.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      title: "A1 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035",
        "00000007-0000-4000-8000-000000000041"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ],
      tags: ["A1", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "line-plane-explorer",
      title: "A1: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "scalar-triple-volume",
      title: "A1: Scalar Triple Product and Volume Lab",
      promptMarkdown:
        "Use the scalar triple product and volume lab to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "proof-step-fill",
      title: "A1: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "function-inequality-refresher",
      title: "A1: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A1",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "maple-sandbox",
      title: "A1: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A1",
          note: "A1"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000000031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000031",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000032",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000033",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000034",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000035",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000041",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000042",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000043",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000044",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000045",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000051",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000052",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000053",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000054",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000055",
      title: "A1.1-T answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000061",
      title: "A1.1-D answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000062",
      title: "A1.1-D answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000063",
      title: "A1.1-D answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000064",
      title: "A1.1-D answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000065",
      title: "A1.1-D answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000071",
      title: "A1.1-C answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000072",
      title: "A1.1-C answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000073",
      title: "A1.1-C answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000074",
      title: "A1.1-C answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000075",
      title: "A1.1-C answer help",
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
          sectionCode: "A1.1",
          note: "A1.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000081",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000082",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000083",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000084",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000085",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000091",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000092",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000093",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000094",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000095",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000101",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000102",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000103",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000104",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000105",
      title: "A1.2-T answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000111",
      title: "A1.2-D answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000112",
      title: "A1.2-D answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000113",
      title: "A1.2-D answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000114",
      title: "A1.2-D answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000115",
      title: "A1.2-D answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000121",
      title: "A1.2-H answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000122",
      title: "A1.2-H answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000123",
      title: "A1.2-H answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000131",
      title: "A1.2-C answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000132",
      title: "A1.2-C answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000133",
      title: "A1.2-C answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000134",
      title: "A1.2-C answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000135",
      title: "A1.2-C answer help",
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
          sectionCode: "A1.2",
          note: "A1.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000141",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000142",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000143",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000144",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000145",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000151",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000152",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000153",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000154",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000155",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000161",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000162",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000163",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000164",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000165",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000171",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000172",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000173",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000174",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000175",
      title: "A1.3-T answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000181",
      title: "A1.3-D answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000182",
      title: "A1.3-D answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000183",
      title: "A1.3-D answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000184",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000184",
      title: "A1.3-D answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000185",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000185",
      title: "A1.3-D answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000191",
      title: "A1.3-C answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000192",
      title: "A1.3-C answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000193",
      title: "A1.3-C answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000194",
      title: "A1.3-C answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000195",
      title: "A1.3-C answer help",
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
          sectionCode: "A1.3",
          note: "A1.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000201",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000202",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000203",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000204",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000204",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000205",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000205",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000211",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000212",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000213",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000214",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000214",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000215",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000215",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000221",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000221",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000222",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000222",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000223",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000223",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000224",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000224",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000225",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000231",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000232",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000232",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000233",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000233",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000234",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000234",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000235",
      title: "A1.4-T answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000241",
      title: "A1.4-D answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000242",
      title: "A1.4-D answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000243",
      title: "A1.4-D answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000244",
      title: "A1.4-D answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000245",
      title: "A1.4-D answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000251",
      title: "A1.4-C answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000252",
      title: "A1.4-C answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000253",
      title: "A1.4-C answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000254",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000254",
      title: "A1.4-C answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000255",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000255",
      title: "A1.4-C answer help",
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
          sectionCode: "A1.4",
          note: "A1.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000261",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000261",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000262",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000262",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000263",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000263",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000264",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000264",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000265",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000265",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000271",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000271",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000272",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000273",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000274",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000275",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000281",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000282",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000283",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000284",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000285",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000291",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000292",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000293",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000294",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000295",
      title: "A1.5-T answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000301",
      title: "A1.5-D answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000302",
      title: "A1.5-D answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000303",
      title: "A1.5-D answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000304",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000304",
      title: "A1.5-D answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000305",
      title: "A1.5-D answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000311",
      title: "A1.5-H answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000312",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000312",
      title: "A1.5-H answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000313",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000313",
      title: "A1.5-H answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000321",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000321",
      title: "A1.5-C answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000322",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000322",
      title: "A1.5-C answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000323",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000323",
      title: "A1.5-C answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000324",
      title: "A1.5-C answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000325",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000325",
      title: "A1.5-C answer help",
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
          sectionCode: "A1.5",
          note: "A1.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000331",
      title: "A1.6-A answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000332",
      title: "A1.6-A answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000333",
      title: "A1.6-A answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000341",
      title: "A1.6-C answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000342",
      title: "A1.6-C answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000343",
      title: "A1.6-C answer help",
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
          sectionCode: "A1.6",
          note: "A1.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000351",
      title: "A1.P-Q answer help",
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
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000352",
      title: "A1.P-Q answer help",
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
          sectionCode: "A1.P",
          note: "A1.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000353",
      title: "A1.P-Q answer help",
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
          sectionCode: "A1.P",
          note: "A1.P-Q"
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
    id: "00000008-0000-4000-8000-000000000002",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "a1-boss",
    title: "A1 Boss Fight: Introduction to Vectors",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000002",
    questionIds: [
      "00000007-0000-4000-8000-000000000031",
      "00000007-0000-4000-8000-000000000032",
      "00000007-0000-4000-8000-000000000033",
      "00000007-0000-4000-8000-000000000034",
      "00000007-0000-4000-8000-000000000035",
      "00000007-0000-4000-8000-000000000041",
      "00000007-0000-4000-8000-000000000042",
      "00000007-0000-4000-8000-000000000043",
      "00000007-0000-4000-8000-000000000044",
      "00000007-0000-4000-8000-000000000045"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000003"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A1",
        note: "A1"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "A1.1-T#004",
      code: "A1.1-T",
      chapterCode: "A1",
      sectionCode: "A1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000031",
        "00000007-0000-4000-8000-000000000032",
        "00000007-0000-4000-8000-000000000033",
        "00000007-0000-4000-8000-000000000034",
        "00000007-0000-4000-8000-000000000035"
      ]
    },
    {
      leafKey: "A1.1-T#005",
      code: "A1.1-T",
      chapterCode: "A1",
      sectionCode: "A1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000041",
        "00000007-0000-4000-8000-000000000042",
        "00000007-0000-4000-8000-000000000043",
        "00000007-0000-4000-8000-000000000044",
        "00000007-0000-4000-8000-000000000045"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000041",
        "00000007-0000-4000-8000-000000000042",
        "00000007-0000-4000-8000-000000000043",
        "00000007-0000-4000-8000-000000000044",
        "00000007-0000-4000-8000-000000000045"
      ]
    },
    {
      leafKey: "A1.1-T#006",
      code: "A1.1-T",
      chapterCode: "A1",
      sectionCode: "A1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000051",
        "00000007-0000-4000-8000-000000000052",
        "00000007-0000-4000-8000-000000000053",
        "00000007-0000-4000-8000-000000000054",
        "00000007-0000-4000-8000-000000000055"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000051",
        "00000007-0000-4000-8000-000000000052",
        "00000007-0000-4000-8000-000000000053",
        "00000007-0000-4000-8000-000000000054",
        "00000007-0000-4000-8000-000000000055"
      ]
    },
    {
      leafKey: "A1.1-D#007",
      code: "A1.1-D",
      chapterCode: "A1",
      sectionCode: "A1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000061",
        "00000007-0000-4000-8000-000000000062",
        "00000007-0000-4000-8000-000000000063",
        "00000007-0000-4000-8000-000000000064",
        "00000007-0000-4000-8000-000000000065"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000061",
        "00000007-0000-4000-8000-000000000062",
        "00000007-0000-4000-8000-000000000063",
        "00000007-0000-4000-8000-000000000064",
        "00000007-0000-4000-8000-000000000065"
      ]
    },
    {
      leafKey: "A1.1-C#008",
      code: "A1.1-C",
      chapterCode: "A1",
      sectionCode: "A1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000071",
        "00000007-0000-4000-8000-000000000072",
        "00000007-0000-4000-8000-000000000073",
        "00000007-0000-4000-8000-000000000074",
        "00000007-0000-4000-8000-000000000075"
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
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000071",
        "00000007-0000-4000-8000-000000000072",
        "00000007-0000-4000-8000-000000000073"
      ]
    },
    {
      leafKey: "A1.2-T#009",
      code: "A1.2-T",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000081",
        "00000007-0000-4000-8000-000000000082",
        "00000007-0000-4000-8000-000000000083",
        "00000007-0000-4000-8000-000000000084",
        "00000007-0000-4000-8000-000000000085"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000081",
        "00000007-0000-4000-8000-000000000082",
        "00000007-0000-4000-8000-000000000083",
        "00000007-0000-4000-8000-000000000084",
        "00000007-0000-4000-8000-000000000085"
      ]
    },
    {
      leafKey: "A1.2-T#010",
      code: "A1.2-T",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000091",
        "00000007-0000-4000-8000-000000000092",
        "00000007-0000-4000-8000-000000000093",
        "00000007-0000-4000-8000-000000000094",
        "00000007-0000-4000-8000-000000000095"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000091",
        "00000007-0000-4000-8000-000000000092",
        "00000007-0000-4000-8000-000000000093",
        "00000007-0000-4000-8000-000000000094",
        "00000007-0000-4000-8000-000000000095"
      ]
    },
    {
      leafKey: "A1.2-T#011",
      code: "A1.2-T",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000101",
        "00000007-0000-4000-8000-000000000102",
        "00000007-0000-4000-8000-000000000103",
        "00000007-0000-4000-8000-000000000104",
        "00000007-0000-4000-8000-000000000105"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "active-recall",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000101",
        "00000007-0000-4000-8000-000000000102",
        "00000007-0000-4000-8000-000000000103",
        "00000007-0000-4000-8000-000000000104",
        "00000007-0000-4000-8000-000000000105"
      ]
    },
    {
      leafKey: "A1.2-D#012",
      code: "A1.2-D",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000111",
        "00000007-0000-4000-8000-000000000112",
        "00000007-0000-4000-8000-000000000113",
        "00000007-0000-4000-8000-000000000114",
        "00000007-0000-4000-8000-000000000115"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000111",
        "00000007-0000-4000-8000-000000000112",
        "00000007-0000-4000-8000-000000000113",
        "00000007-0000-4000-8000-000000000114",
        "00000007-0000-4000-8000-000000000115"
      ]
    },
    {
      leafKey: "A1.2-H#013",
      code: "A1.2-H",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000121",
        "00000007-0000-4000-8000-000000000122",
        "00000007-0000-4000-8000-000000000123"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "proof-step-fill",
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000121",
        "00000007-0000-4000-8000-000000000122",
        "00000007-0000-4000-8000-000000000123"
      ]
    },
    {
      leafKey: "A1.2-C#014",
      code: "A1.2-C",
      chapterCode: "A1",
      sectionCode: "A1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000131",
        "00000007-0000-4000-8000-000000000132",
        "00000007-0000-4000-8000-000000000133",
        "00000007-0000-4000-8000-000000000134",
        "00000007-0000-4000-8000-000000000135"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000131",
        "00000007-0000-4000-8000-000000000132",
        "00000007-0000-4000-8000-000000000133",
        "00000007-0000-4000-8000-000000000134",
        "00000007-0000-4000-8000-000000000135"
      ]
    },
    {
      leafKey: "A1.3-T#015",
      code: "A1.3-T",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000141",
        "00000007-0000-4000-8000-000000000142",
        "00000007-0000-4000-8000-000000000143",
        "00000007-0000-4000-8000-000000000144",
        "00000007-0000-4000-8000-000000000145"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000141",
        "00000007-0000-4000-8000-000000000142",
        "00000007-0000-4000-8000-000000000143",
        "00000007-0000-4000-8000-000000000144",
        "00000007-0000-4000-8000-000000000145"
      ]
    },
    {
      leafKey: "A1.3-T#016",
      code: "A1.3-T",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000151",
        "00000007-0000-4000-8000-000000000152",
        "00000007-0000-4000-8000-000000000153",
        "00000007-0000-4000-8000-000000000154",
        "00000007-0000-4000-8000-000000000155"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000151",
        "00000007-0000-4000-8000-000000000152",
        "00000007-0000-4000-8000-000000000153",
        "00000007-0000-4000-8000-000000000154",
        "00000007-0000-4000-8000-000000000155"
      ]
    },
    {
      leafKey: "A1.3-T#017",
      code: "A1.3-T",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000161",
        "00000007-0000-4000-8000-000000000162",
        "00000007-0000-4000-8000-000000000163",
        "00000007-0000-4000-8000-000000000164",
        "00000007-0000-4000-8000-000000000165"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000161",
        "00000007-0000-4000-8000-000000000162",
        "00000007-0000-4000-8000-000000000163",
        "00000007-0000-4000-8000-000000000164",
        "00000007-0000-4000-8000-000000000165"
      ]
    },
    {
      leafKey: "A1.3-T#018",
      code: "A1.3-T",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000171",
        "00000007-0000-4000-8000-000000000172",
        "00000007-0000-4000-8000-000000000173",
        "00000007-0000-4000-8000-000000000174",
        "00000007-0000-4000-8000-000000000175"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "active-recall",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000171",
        "00000007-0000-4000-8000-000000000172",
        "00000007-0000-4000-8000-000000000173",
        "00000007-0000-4000-8000-000000000174",
        "00000007-0000-4000-8000-000000000175"
      ]
    },
    {
      leafKey: "A1.3-D#019",
      code: "A1.3-D",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000181",
        "00000007-0000-4000-8000-000000000182",
        "00000007-0000-4000-8000-000000000183",
        "00000007-0000-4000-8000-000000000184",
        "00000007-0000-4000-8000-000000000185"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000181",
        "00000007-0000-4000-8000-000000000182",
        "00000007-0000-4000-8000-000000000183",
        "00000007-0000-4000-8000-000000000184",
        "00000007-0000-4000-8000-000000000185"
      ]
    },
    {
      leafKey: "A1.3-C#020",
      code: "A1.3-C",
      chapterCode: "A1",
      sectionCode: "A1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000191",
        "00000007-0000-4000-8000-000000000192",
        "00000007-0000-4000-8000-000000000193",
        "00000007-0000-4000-8000-000000000194",
        "00000007-0000-4000-8000-000000000195"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000191",
        "00000007-0000-4000-8000-000000000192",
        "00000007-0000-4000-8000-000000000193",
        "00000007-0000-4000-8000-000000000194",
        "00000007-0000-4000-8000-000000000195"
      ]
    },
    {
      leafKey: "A1.4-T#021",
      code: "A1.4-T",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000201",
        "00000007-0000-4000-8000-000000000202",
        "00000007-0000-4000-8000-000000000203",
        "00000007-0000-4000-8000-000000000204",
        "00000007-0000-4000-8000-000000000205"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000201",
        "00000007-0000-4000-8000-000000000202",
        "00000007-0000-4000-8000-000000000203",
        "00000007-0000-4000-8000-000000000204",
        "00000007-0000-4000-8000-000000000205"
      ]
    },
    {
      leafKey: "A1.4-T#022",
      code: "A1.4-T",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000211",
        "00000007-0000-4000-8000-000000000212",
        "00000007-0000-4000-8000-000000000213",
        "00000007-0000-4000-8000-000000000214",
        "00000007-0000-4000-8000-000000000215"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000211",
        "00000007-0000-4000-8000-000000000212",
        "00000007-0000-4000-8000-000000000213",
        "00000007-0000-4000-8000-000000000214",
        "00000007-0000-4000-8000-000000000215"
      ]
    },
    {
      leafKey: "A1.4-T#023",
      code: "A1.4-T",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000221",
        "00000007-0000-4000-8000-000000000222",
        "00000007-0000-4000-8000-000000000223",
        "00000007-0000-4000-8000-000000000224",
        "00000007-0000-4000-8000-000000000225"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000221",
        "00000007-0000-4000-8000-000000000222",
        "00000007-0000-4000-8000-000000000223",
        "00000007-0000-4000-8000-000000000224",
        "00000007-0000-4000-8000-000000000225"
      ]
    },
    {
      leafKey: "A1.4-T#024",
      code: "A1.4-T",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000231",
        "00000007-0000-4000-8000-000000000232",
        "00000007-0000-4000-8000-000000000233",
        "00000007-0000-4000-8000-000000000234",
        "00000007-0000-4000-8000-000000000235"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000231",
        "00000007-0000-4000-8000-000000000232",
        "00000007-0000-4000-8000-000000000233",
        "00000007-0000-4000-8000-000000000234",
        "00000007-0000-4000-8000-000000000235"
      ]
    },
    {
      leafKey: "A1.4-D#025",
      code: "A1.4-D",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000241",
        "00000007-0000-4000-8000-000000000242",
        "00000007-0000-4000-8000-000000000243",
        "00000007-0000-4000-8000-000000000244",
        "00000007-0000-4000-8000-000000000245"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000241",
        "00000007-0000-4000-8000-000000000242",
        "00000007-0000-4000-8000-000000000243",
        "00000007-0000-4000-8000-000000000244",
        "00000007-0000-4000-8000-000000000245"
      ]
    },
    {
      leafKey: "A1.4-C#026",
      code: "A1.4-C",
      chapterCode: "A1",
      sectionCode: "A1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000251",
        "00000007-0000-4000-8000-000000000252",
        "00000007-0000-4000-8000-000000000253",
        "00000007-0000-4000-8000-000000000254",
        "00000007-0000-4000-8000-000000000255"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000251",
        "00000007-0000-4000-8000-000000000252",
        "00000007-0000-4000-8000-000000000253",
        "00000007-0000-4000-8000-000000000254",
        "00000007-0000-4000-8000-000000000255"
      ]
    },
    {
      leafKey: "A1.5-T#027",
      code: "A1.5-T",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000261",
        "00000007-0000-4000-8000-000000000262",
        "00000007-0000-4000-8000-000000000263",
        "00000007-0000-4000-8000-000000000264",
        "00000007-0000-4000-8000-000000000265"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000261",
        "00000007-0000-4000-8000-000000000262",
        "00000007-0000-4000-8000-000000000263",
        "00000007-0000-4000-8000-000000000264",
        "00000007-0000-4000-8000-000000000265"
      ]
    },
    {
      leafKey: "A1.5-T#028",
      code: "A1.5-T",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000271",
        "00000007-0000-4000-8000-000000000272",
        "00000007-0000-4000-8000-000000000273",
        "00000007-0000-4000-8000-000000000274",
        "00000007-0000-4000-8000-000000000275"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000271",
        "00000007-0000-4000-8000-000000000272",
        "00000007-0000-4000-8000-000000000273",
        "00000007-0000-4000-8000-000000000274",
        "00000007-0000-4000-8000-000000000275"
      ]
    },
    {
      leafKey: "A1.5-T#029",
      code: "A1.5-T",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000281",
        "00000007-0000-4000-8000-000000000282",
        "00000007-0000-4000-8000-000000000283",
        "00000007-0000-4000-8000-000000000284",
        "00000007-0000-4000-8000-000000000285"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000281",
        "00000007-0000-4000-8000-000000000282",
        "00000007-0000-4000-8000-000000000283",
        "00000007-0000-4000-8000-000000000284",
        "00000007-0000-4000-8000-000000000285"
      ]
    },
    {
      leafKey: "A1.5-T#030",
      code: "A1.5-T",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000291",
        "00000007-0000-4000-8000-000000000292",
        "00000007-0000-4000-8000-000000000293",
        "00000007-0000-4000-8000-000000000294",
        "00000007-0000-4000-8000-000000000295"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000291",
        "00000007-0000-4000-8000-000000000292",
        "00000007-0000-4000-8000-000000000293",
        "00000007-0000-4000-8000-000000000294",
        "00000007-0000-4000-8000-000000000295"
      ]
    },
    {
      leafKey: "A1.5-D#031",
      code: "A1.5-D",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000301",
        "00000007-0000-4000-8000-000000000302",
        "00000007-0000-4000-8000-000000000303",
        "00000007-0000-4000-8000-000000000304",
        "00000007-0000-4000-8000-000000000305"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000301",
        "00000007-0000-4000-8000-000000000302",
        "00000007-0000-4000-8000-000000000303",
        "00000007-0000-4000-8000-000000000304",
        "00000007-0000-4000-8000-000000000305"
      ]
    },
    {
      leafKey: "A1.5-H#032",
      code: "A1.5-H",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000311",
        "00000007-0000-4000-8000-000000000312",
        "00000007-0000-4000-8000-000000000313"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000311",
        "00000007-0000-4000-8000-000000000312",
        "00000007-0000-4000-8000-000000000313"
      ]
    },
    {
      leafKey: "A1.5-C#033",
      code: "A1.5-C",
      chapterCode: "A1",
      sectionCode: "A1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000321",
        "00000007-0000-4000-8000-000000000322",
        "00000007-0000-4000-8000-000000000323",
        "00000007-0000-4000-8000-000000000324",
        "00000007-0000-4000-8000-000000000325"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000321",
        "00000007-0000-4000-8000-000000000322",
        "00000007-0000-4000-8000-000000000323",
        "00000007-0000-4000-8000-000000000324",
        "00000007-0000-4000-8000-000000000325"
      ]
    },
    {
      leafKey: "A1.6-A#034",
      code: "A1.6-A",
      chapterCode: "A1",
      sectionCode: "A1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333"
      ]
    },
    {
      leafKey: "A1.6-C#035",
      code: "A1.6-C",
      chapterCode: "A1",
      sectionCode: "A1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343"
      ]
    },
    {
      leafKey: "A1.P-Q#036",
      code: "A1.P-Q",
      chapterCode: "A1",
      sectionCode: "A1.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353"
      ]
    }
  ]
};
