import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000005",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A4",
    strand: "algebra",
    title: "Linear Equations and Matrices",
    order: 5,
    topicIds: ["00000002-0000-4000-8000-000000000005"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A4",
        note: "A4"
      }
    ],
    summary: "Full-course study track for Linear Equations and Matrices."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000005",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A4",
    strand: "algebra",
    course: "shared",
    title: "Linear Equations and Matrices",
    summary:
      "linear equations, unknowns, coefficients, and solution sets. linear equation; solution; system of equations. classify and solve small systems; interpret solution sets.",
    order: 5,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000004"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000101",
      "00000003-0000-4000-8000-000000000102",
      "00000003-0000-4000-8000-000000000103",
      "00000003-0000-4000-8000-000000000104",
      "00000003-0000-4000-8000-000000000105",
      "00000003-0000-4000-8000-000000000106",
      "00000003-0000-4000-8000-000000000107",
      "00000003-0000-4000-8000-000000000108",
      "00000003-0000-4000-8000-000000000109",
      "00000003-0000-4000-8000-000000000110",
      "00000003-0000-4000-8000-000000000111",
      "00000003-0000-4000-8000-000000000112",
      "00000003-0000-4000-8000-000000000113",
      "00000003-0000-4000-8000-000000000114",
      "00000003-0000-4000-8000-000000000115",
      "00000003-0000-4000-8000-000000000116",
      "00000003-0000-4000-8000-000000000117",
      "00000003-0000-4000-8000-000000000118",
      "00000003-0000-4000-8000-000000000119",
      "00000003-0000-4000-8000-000000000120",
      "00000003-0000-4000-8000-000000000121",
      "00000003-0000-4000-8000-000000000122"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A4",
        note: "A4"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.1-T",
      title: "Topic: linear equations, unknowns, coefficients, and solution sets",
      order: 101,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001001",
        "00000007-0000-4000-8000-000000001002",
        "00000007-0000-4000-8000-000000001003",
        "00000007-0000-4000-8000-000000001004",
        "00000007-0000-4000-8000-000000001005"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. linear equations, unknowns, coefficients, and solution sets. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.1 Introduction to linear equations and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.1-D",
      title: "Definitions: linear equation",
      order: 102,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001011",
        "00000007-0000-4000-8000-000000001012",
        "00000007-0000-4000-8000-000000001013",
        "00000007-0000-4000-8000-000000001014",
        "00000007-0000-4000-8000-000000001015"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. linear equation; solution; system of equations. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.1 Introduction to linear equations and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.1-C",
      title: "Worked examples: classify and solve small systems",
      order: 103,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001021",
        "00000007-0000-4000-8000-000000001022",
        "00000007-0000-4000-8000-000000001023",
        "00000007-0000-4000-8000-000000001024",
        "00000007-0000-4000-8000-000000001025"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. classify and solve small systems; interpret solution sets. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.1 Introduction to linear equations and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.2-D",
      title: "Definitions: systems of linear equations and matrix notation",
      order: 104,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001031",
        "00000007-0000-4000-8000-000000001032",
        "00000007-0000-4000-8000-000000001033",
        "00000007-0000-4000-8000-000000001034",
        "00000007-0000-4000-8000-000000001035"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.2 Systems and matrix notation and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.2-C",
      title: "Worked examples: translate between systems and augmented matrices",
      order: 105,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001041",
        "00000007-0000-4000-8000-000000001042",
        "00000007-0000-4000-8000-000000001043",
        "00000007-0000-4000-8000-000000001044",
        "00000007-0000-4000-8000-000000001045"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. translate between systems and augmented matrices. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.2 Systems and matrix notation and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000106",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.3-D",
      title: "Definitions: row interchange",
      order: 106,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001051",
        "00000007-0000-4000-8000-000000001052",
        "00000007-0000-4000-8000-000000001053",
        "00000007-0000-4000-8000-000000001054",
        "00000007-0000-4000-8000-000000001055"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.3 Elementary row operations and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000107",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.3-H",
      title:
        "Theorem/proposition family: elementary row operations preserve the solution set of a linear system",
      order: 107,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001061",
        "00000007-0000-4000-8000-000000001062",
        "00000007-0000-4000-8000-000000001063",
        "00000007-0000-4000-8000-000000001064",
        "00000007-0000-4000-8000-000000001065"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. elementary row operations preserve the solution set of a linear system. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.3 Elementary row operations and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000108",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.3-C",
      title: "Worked examples: apply row operations while preserving solution sets",
      order: 108,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001071",
        "00000007-0000-4000-8000-000000001072",
        "00000007-0000-4000-8000-000000001073",
        "00000007-0000-4000-8000-000000001074",
        "00000007-0000-4000-8000-000000001075"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. apply row operations while preserving solution sets. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.3 Elementary row operations and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000109",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.4-D",
      title: "Definitions: solving systems of equations",
      order: 109,
      contentType: "definition",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001081",
        "00000007-0000-4000-8000-000000001082",
        "00000007-0000-4000-8000-000000001083",
        "00000007-0000-4000-8000-000000001084",
        "00000007-0000-4000-8000-000000001085"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.4 Solving systems and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000110",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.4-T",
      title:
        "Subtopic: Gaussian elimination from an augmented matrix to row-echelon form",
      order: 110,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001091",
        "00000007-0000-4000-8000-000000001092",
        "00000007-0000-4000-8000-000000001093",
        "00000007-0000-4000-8000-000000001094",
        "00000007-0000-4000-8000-000000001095"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. Gaussian elimination from an augmented matrix to row-echelon form. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.4 Solving systems and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.4-T",
      title: "Subtopic: transformation to reduced row-echelon form",
      order: 111,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001101",
        "00000007-0000-4000-8000-000000001102",
        "00000007-0000-4000-8000-000000001103",
        "00000007-0000-4000-8000-000000001104",
        "00000007-0000-4000-8000-000000001105"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. transformation to reduced row-echelon form. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.4 Solving systems and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.4-C",
      title: "Worked examples: Gaussian elimination",
      order: 112,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001111",
        "00000007-0000-4000-8000-000000001112",
        "00000007-0000-4000-8000-000000001113",
        "00000007-0000-4000-8000-000000001114",
        "00000007-0000-4000-8000-000000001115"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.4 Solving systems and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.5-H",
      title: "Theorem/proposition family: deducing solubility from row-echelon form",
      order: 113,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001121",
        "00000007-0000-4000-8000-000000001122",
        "00000007-0000-4000-8000-000000001123",
        "00000007-0000-4000-8000-000000001124",
        "00000007-0000-4000-8000-000000001125"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.5 Solubility from row-echelon form and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.5-C",
      title: "Worked examples: diagnose consistency from echelon form",
      order: 114,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001131",
        "00000007-0000-4000-8000-000000001132",
        "00000007-0000-4000-8000-000000001133",
        "00000007-0000-4000-8000-000000001134",
        "00000007-0000-4000-8000-000000001135"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. diagnose consistency from echelon form. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.5 Solubility from row-echelon form and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.6-T",
      title: "Topic: parameter-dependent right-hand sides and consistency conditions",
      order: 115,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001141",
        "00000007-0000-4000-8000-000000001142",
        "00000007-0000-4000-8000-000000001143",
        "00000007-0000-4000-8000-000000001144",
        "00000007-0000-4000-8000-000000001145"
      ],
      lessonMarkdown:
        "Know the precise meaning and the conditions under which it applies. parameter-dependent right-hand sides and consistency conditions. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.6 Solving Ax = b for indeterminate b and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000116",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.6-C",
      title: "Worked examples: find conditions on b for solvability",
      order: 116,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153",
        "00000007-0000-4000-8000-000000001154",
        "00000007-0000-4000-8000-000000001155"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. find conditions on b for solvability. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.6 Solving Ax = b for indeterminate b and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000117",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.7-H",
      title: "Theorem/proposition family: general properties of the solution of Ax = b",
      order: 117,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001161",
        "00000007-0000-4000-8000-000000001162",
        "00000007-0000-4000-8000-000000001163",
        "00000007-0000-4000-8000-000000001164",
        "00000007-0000-4000-8000-000000001165"
      ],
      lessonMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.7 General properties of Ax = b and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000118",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.7-C",
      title:
        "Worked examples: express general solution sets and relate Ax = b to Ax = 0",
      order: 118,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173",
        "00000007-0000-4000-8000-000000001174",
        "00000007-0000-4000-8000-000000001175"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. express general solution sets and relate Ax = b to Ax = 0. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.7 General properties of Ax = b and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000119",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.8-A",
      title:
        "Applications: geometry, chemical engineering mixture/balance problems, and economics/input-outp...",
      order: 119,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001181",
        "00000007-0000-4000-8000-000000001182",
        "00000007-0000-4000-8000-000000001183"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. geometry, chemical engineering mixture/balance problems, and economics/input-output problems. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.8 Applications and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000120",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.8-C",
      title:
        "Worked examples: model real scenarios as linear systems and interpret solution parameters",
      order: 120,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001191",
        "00000007-0000-4000-8000-000000001192",
        "00000007-0000-4000-8000-000000001193",
        "00000007-0000-4000-8000-000000001194",
        "00000007-0000-4000-8000-000000001195"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. model real scenarios as linear systems and interpret solution parameters. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.8 Applications and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.9-A",
      title:
        "Application: Maple commands for augmented matrices, row reduction, and solving systems",
      order: 121,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001201",
        "00000007-0000-4000-8000-000000001202",
        "00000007-0000-4000-8000-000000001203"
      ],
      lessonMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple commands for augmented matrices, row reduction, and solving systems. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.9 Matrix reduction and Maple and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    },
    {
      id: "00000003-0000-4000-8000-000000000122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      code: "A4.P-Q",
      title:
        "Practice categories: systems, augmented matrices, row operations, Gaussian elimination, RREF, consiste...",
      order: 122,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001211",
        "00000007-0000-4000-8000-000000001212",
        "00000007-0000-4000-8000-000000001213"
      ],
      lessonMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.P Problems for Chapter 4 and is included as an exam-ready study unit for A4. Linear Equations and Matrices."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      inventoryCode: "A4.1-T",
      kind: "definition",
      title: "A4.1-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. linear equations, unknowns, coefficients, and solution sets. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.1 Introduction to linear equations and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001001",
        "00000007-0000-4000-8000-000000001002",
        "00000007-0000-4000-8000-000000001003",
        "00000007-0000-4000-8000-000000001004",
        "00000007-0000-4000-8000-000000001005"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      inventoryCode: "A4.1-D",
      kind: "definition",
      title: "A4.1-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. linear equation; solution; system of equations. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.1 Introduction to linear equations and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001011",
        "00000007-0000-4000-8000-000000001012",
        "00000007-0000-4000-8000-000000001013",
        "00000007-0000-4000-8000-000000001014",
        "00000007-0000-4000-8000-000000001015"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      inventoryCode: "A4.1-C",
      kind: "computation",
      title: "A4.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. classify and solve small systems; interpret solution sets. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.1 Introduction to linear equations and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001021",
        "00000007-0000-4000-8000-000000001022",
        "00000007-0000-4000-8000-000000001023",
        "00000007-0000-4000-8000-000000001024",
        "00000007-0000-4000-8000-000000001025"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      inventoryCode: "A4.2-D",
      kind: "definition",
      title: "A4.2-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.2 Systems and matrix notation and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001031",
        "00000007-0000-4000-8000-000000001032",
        "00000007-0000-4000-8000-000000001033",
        "00000007-0000-4000-8000-000000001034",
        "00000007-0000-4000-8000-000000001035"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      inventoryCode: "A4.2-C",
      kind: "computation",
      title: "A4.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. translate between systems and augmented matrices. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.2 Systems and matrix notation and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "matrix-inverse-determinant",
      questionIds: [
        "00000007-0000-4000-8000-000000001041",
        "00000007-0000-4000-8000-000000001042",
        "00000007-0000-4000-8000-000000001043",
        "00000007-0000-4000-8000-000000001044",
        "00000007-0000-4000-8000-000000001045"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000106",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      inventoryCode: "A4.3-D",
      kind: "definition",
      title: "A4.3-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.3 Elementary row operations and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001051",
        "00000007-0000-4000-8000-000000001052",
        "00000007-0000-4000-8000-000000001053",
        "00000007-0000-4000-8000-000000001054",
        "00000007-0000-4000-8000-000000001055"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000107",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      inventoryCode: "A4.3-H",
      kind: "theorem",
      title: "A4.3-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. elementary row operations preserve the solution set of a linear system. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.3 Elementary row operations and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001061",
        "00000007-0000-4000-8000-000000001062",
        "00000007-0000-4000-8000-000000001063",
        "00000007-0000-4000-8000-000000001064",
        "00000007-0000-4000-8000-000000001065"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000108",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      inventoryCode: "A4.3-C",
      kind: "computation",
      title: "A4.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. apply row operations while preserving solution sets. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.3 Elementary row operations and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000001071",
        "00000007-0000-4000-8000-000000001072",
        "00000007-0000-4000-8000-000000001073",
        "00000007-0000-4000-8000-000000001074",
        "00000007-0000-4000-8000-000000001075"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000109",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      inventoryCode: "A4.4-D",
      kind: "definition",
      title: "A4.4-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.4 Solving systems and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000001081",
        "00000007-0000-4000-8000-000000001082",
        "00000007-0000-4000-8000-000000001083",
        "00000007-0000-4000-8000-000000001084",
        "00000007-0000-4000-8000-000000001085"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000110",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      inventoryCode: "A4.4-T",
      kind: "computation",
      title: "A4.4-T Subtopic",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. Gaussian elimination from an augmented matrix to row-echelon form. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.4 Solving systems and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "parameter-gaussian-trainer",
      questionIds: [
        "00000007-0000-4000-8000-000000001091",
        "00000007-0000-4000-8000-000000001092",
        "00000007-0000-4000-8000-000000001093",
        "00000007-0000-4000-8000-000000001094",
        "00000007-0000-4000-8000-000000001095"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      inventoryCode: "A4.4-T",
      kind: "computation",
      title: "A4.4-T Subtopic",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. transformation to reduced row-echelon form. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.4 Solving systems and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000001101",
        "00000007-0000-4000-8000-000000001102",
        "00000007-0000-4000-8000-000000001103",
        "00000007-0000-4000-8000-000000001104",
        "00000007-0000-4000-8000-000000001105"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      inventoryCode: "A4.4-C",
      kind: "computation",
      title: "A4.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.4 Solving systems and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "parameter-gaussian-trainer",
      questionIds: [
        "00000007-0000-4000-8000-000000001111",
        "00000007-0000-4000-8000-000000001112",
        "00000007-0000-4000-8000-000000001113",
        "00000007-0000-4000-8000-000000001114",
        "00000007-0000-4000-8000-000000001115"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      inventoryCode: "A4.5-H",
      kind: "theorem",
      title: "A4.5-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.5 Solubility from row-echelon form and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "proof-step-fill",
      questionIds: [
        "00000007-0000-4000-8000-000000001121",
        "00000007-0000-4000-8000-000000001122",
        "00000007-0000-4000-8000-000000001123",
        "00000007-0000-4000-8000-000000001124",
        "00000007-0000-4000-8000-000000001125"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      inventoryCode: "A4.5-C",
      kind: "computation",
      title: "A4.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. diagnose consistency from echelon form. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.5 Solubility from row-echelon form and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001131",
        "00000007-0000-4000-8000-000000001132",
        "00000007-0000-4000-8000-000000001133",
        "00000007-0000-4000-8000-000000001134",
        "00000007-0000-4000-8000-000000001135"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      inventoryCode: "A4.6-T",
      kind: "definition",
      title: "A4.6-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. parameter-dependent right-hand sides and consistency conditions. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.6 Solving Ax = b for indeterminate b and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "parameter-gaussian-trainer",
      questionIds: [
        "00000007-0000-4000-8000-000000001141",
        "00000007-0000-4000-8000-000000001142",
        "00000007-0000-4000-8000-000000001143",
        "00000007-0000-4000-8000-000000001144",
        "00000007-0000-4000-8000-000000001145"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000116",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      inventoryCode: "A4.6-C",
      kind: "computation",
      title: "A4.6-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. find conditions on b for solvability. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.6 Solving Ax = b for indeterminate b and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153",
        "00000007-0000-4000-8000-000000001154",
        "00000007-0000-4000-8000-000000001155"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000117",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      inventoryCode: "A4.7-H",
      kind: "theorem",
      title: "A4.7-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.7 General properties of Ax = b and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001161",
        "00000007-0000-4000-8000-000000001162",
        "00000007-0000-4000-8000-000000001163",
        "00000007-0000-4000-8000-000000001164",
        "00000007-0000-4000-8000-000000001165"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000118",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      inventoryCode: "A4.7-C",
      kind: "computation",
      title: "A4.7-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. express general solution sets and relate Ax = b to Ax = 0. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.7 General properties of Ax = b and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173",
        "00000007-0000-4000-8000-000000001174",
        "00000007-0000-4000-8000-000000001175"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000119",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      inventoryCode: "A4.8-A",
      kind: "application",
      title: "A4.8-A Applications",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. geometry, chemical engineering mixture/balance problems, and economics/input-output problems. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.8 Applications and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001181",
        "00000007-0000-4000-8000-000000001182",
        "00000007-0000-4000-8000-000000001183"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000120",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      inventoryCode: "A4.8-C",
      kind: "computation",
      title: "A4.8-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. model real scenarios as linear systems and interpret solution parameters. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.8 Applications and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000001191",
        "00000007-0000-4000-8000-000000001192",
        "00000007-0000-4000-8000-000000001193",
        "00000007-0000-4000-8000-000000001194",
        "00000007-0000-4000-8000-000000001195"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000121",
      inventoryCode: "A4.9-A",
      kind: "application",
      title: "A4.9-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple commands for augmented matrices, row reduction, and solving systems. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.9 Matrix reduction and Maple and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001201",
        "00000007-0000-4000-8000-000000001202",
        "00000007-0000-4000-8000-000000001203"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000122",
      inventoryCode: "A4.P-Q",
      kind: "computation",
      title: "A4.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple. Core method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters. Formal anchor: $Ax=b$. Common trap: Declaring no solution before checking the final row condition. Exam move: Show row operations clearly and classify the solution set. This lesson is tied to A4.P Problems for Chapter 4 and is included as an exam-ready study unit for A4. Linear Equations and Matrices.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001211",
        "00000007-0000-4000-8000-000000001212",
        "00000007-0000-4000-8000-000000001213"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      inventoryCode: "A4.1-T",
      title: "Worked example for A4.1-T",
      promptMarkdown:
        "Use the notes' topic material to handle: linear equations, unknowns, coefficients, and solution sets.",
      stepsMarkdown: [
        "Identify the item as a definition task from A4.1 Introduction to linear equations.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      inventoryCode: "A4.1-D",
      title: "Worked example for A4.1-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: linear equation; solution; system of equations.",
      stepsMarkdown: [
        "Identify the item as a definition task from A4.1 Introduction to linear equations.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      inventoryCode: "A4.1-C",
      title: "Worked example for A4.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: classify and solve small systems; interpret solution sets.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.1 Introduction to linear equations.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      inventoryCode: "A4.2-D",
      title: "Worked example for A4.2-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation.",
      stepsMarkdown: [
        "Identify the item as a definition task from A4.2 Systems and matrix notation.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      inventoryCode: "A4.2-C",
      title: "Worked example for A4.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: translate between systems and augmented matrices.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.2 Systems and matrix notation.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000106",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      inventoryCode: "A4.3-D",
      title: "Worked example for A4.3-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems.",
      stepsMarkdown: [
        "Identify the item as a definition task from A4.3 Elementary row operations.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000107",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      inventoryCode: "A4.3-H",
      title: "Worked example for A4.3-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: elementary row operations preserve the solution set of a linear system.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A4.3 Elementary row operations.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000108",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      inventoryCode: "A4.3-C",
      title: "Worked example for A4.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: apply row operations while preserving solution sets.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.3 Elementary row operations.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000109",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      inventoryCode: "A4.4-D",
      title: "Worked example for A4.4-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution.",
      stepsMarkdown: [
        "Identify the item as a definition task from A4.4 Solving systems.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000110",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      inventoryCode: "A4.4-T",
      title: "Worked example for A4.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: Gaussian elimination from an augmented matrix to row-echelon form.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.4 Solving systems.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      inventoryCode: "A4.4-T",
      title: "Worked example for A4.4-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: transformation to reduced row-echelon form.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.4 Solving systems.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      inventoryCode: "A4.4-C",
      title: "Worked example for A4.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.4 Solving systems.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      inventoryCode: "A4.5-H",
      title: "Worked example for A4.5-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A4.5 Solubility from row-echelon form.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      inventoryCode: "A4.5-C",
      title: "Worked example for A4.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: diagnose consistency from echelon form.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.5 Solubility from row-echelon form.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      inventoryCode: "A4.6-T",
      title: "Worked example for A4.6-T",
      promptMarkdown:
        "Use the notes' topic material to handle: parameter-dependent right-hand sides and consistency conditions.",
      stepsMarkdown: [
        "Identify the item as a definition task from A4.6 Solving Ax = b for indeterminate b.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000116",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      inventoryCode: "A4.6-C",
      title: "Worked example for A4.6-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: find conditions on b for solvability.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.6 Solving Ax = b for indeterminate b.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000117",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      inventoryCode: "A4.7-H",
      title: "Worked example for A4.7-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A4.7 General properties of Ax = b.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000118",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      inventoryCode: "A4.7-C",
      title: "Worked example for A4.7-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: express general solution sets and relate Ax = b to Ax = 0.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.7 General properties of Ax = b.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000119",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      inventoryCode: "A4.8-A",
      title: "Worked example for A4.8-A",
      promptMarkdown:
        "Use the notes' applications material to handle: geometry, chemical engineering mixture/balance problems, and economics/input-output problems.",
      stepsMarkdown: [
        "Identify the item as a application task from A4.8 Applications.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000120",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      inventoryCode: "A4.8-C",
      title: "Worked example for A4.8-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: model real scenarios as linear systems and interpret solution parameters.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.8 Applications.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000121",
      inventoryCode: "A4.9-A",
      title: "Worked example for A4.9-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple commands for augmented matrices, row reduction, and solving systems.",
      stepsMarkdown: [
        "Identify the item as a application task from A4.9 Matrix reduction and Maple.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000122",
      inventoryCode: "A4.P-Q",
      title: "Worked example for A4.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from A4.P Problems for Chapter 4.",
        "Write the formal anchor first: $Ax=b$.",
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Show row operations clearly and classify the solution set."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      inventoryCode: "A4.1-T",
      title: "Practice set: A4.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001001",
        "00000007-0000-4000-8000-000000001002",
        "00000007-0000-4000-8000-000000001003",
        "00000007-0000-4000-8000-000000001004",
        "00000007-0000-4000-8000-000000001005"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      inventoryCode: "A4.1-D",
      title: "Practice set: A4.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001011",
        "00000007-0000-4000-8000-000000001012",
        "00000007-0000-4000-8000-000000001013",
        "00000007-0000-4000-8000-000000001014",
        "00000007-0000-4000-8000-000000001015"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      inventoryCode: "A4.1-C",
      title: "Practice set: A4.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001021",
        "00000007-0000-4000-8000-000000001022",
        "00000007-0000-4000-8000-000000001023",
        "00000007-0000-4000-8000-000000001024",
        "00000007-0000-4000-8000-000000001025"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      inventoryCode: "A4.2-D",
      title: "Practice set: A4.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001031",
        "00000007-0000-4000-8000-000000001032",
        "00000007-0000-4000-8000-000000001033",
        "00000007-0000-4000-8000-000000001034",
        "00000007-0000-4000-8000-000000001035"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      inventoryCode: "A4.2-C",
      title: "Practice set: A4.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001041",
        "00000007-0000-4000-8000-000000001042",
        "00000007-0000-4000-8000-000000001043",
        "00000007-0000-4000-8000-000000001044",
        "00000007-0000-4000-8000-000000001045"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000106",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      inventoryCode: "A4.3-D",
      title: "Practice set: A4.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001051",
        "00000007-0000-4000-8000-000000001052",
        "00000007-0000-4000-8000-000000001053",
        "00000007-0000-4000-8000-000000001054",
        "00000007-0000-4000-8000-000000001055"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000107",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      inventoryCode: "A4.3-H",
      title: "Practice set: A4.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001061",
        "00000007-0000-4000-8000-000000001062",
        "00000007-0000-4000-8000-000000001063",
        "00000007-0000-4000-8000-000000001064",
        "00000007-0000-4000-8000-000000001065"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000108",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      inventoryCode: "A4.3-C",
      title: "Practice set: A4.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001071",
        "00000007-0000-4000-8000-000000001072",
        "00000007-0000-4000-8000-000000001073",
        "00000007-0000-4000-8000-000000001074",
        "00000007-0000-4000-8000-000000001075"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000109",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      inventoryCode: "A4.4-D",
      title: "Practice set: A4.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000001081",
        "00000007-0000-4000-8000-000000001082",
        "00000007-0000-4000-8000-000000001083",
        "00000007-0000-4000-8000-000000001084",
        "00000007-0000-4000-8000-000000001085"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000110",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      inventoryCode: "A4.4-T",
      title: "Practice set: A4.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001091",
        "00000007-0000-4000-8000-000000001092",
        "00000007-0000-4000-8000-000000001093",
        "00000007-0000-4000-8000-000000001094",
        "00000007-0000-4000-8000-000000001095"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      inventoryCode: "A4.4-T",
      title: "Practice set: A4.4-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001101",
        "00000007-0000-4000-8000-000000001102",
        "00000007-0000-4000-8000-000000001103",
        "00000007-0000-4000-8000-000000001104",
        "00000007-0000-4000-8000-000000001105"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      inventoryCode: "A4.4-C",
      title: "Practice set: A4.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001111",
        "00000007-0000-4000-8000-000000001112",
        "00000007-0000-4000-8000-000000001113",
        "00000007-0000-4000-8000-000000001114",
        "00000007-0000-4000-8000-000000001115"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      inventoryCode: "A4.5-H",
      title: "Practice set: A4.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001121",
        "00000007-0000-4000-8000-000000001122",
        "00000007-0000-4000-8000-000000001123",
        "00000007-0000-4000-8000-000000001124",
        "00000007-0000-4000-8000-000000001125"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      inventoryCode: "A4.5-C",
      title: "Practice set: A4.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001131",
        "00000007-0000-4000-8000-000000001132",
        "00000007-0000-4000-8000-000000001133",
        "00000007-0000-4000-8000-000000001134",
        "00000007-0000-4000-8000-000000001135"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      inventoryCode: "A4.6-T",
      title: "Practice set: A4.6-T",
      questionIds: [
        "00000007-0000-4000-8000-000000001141",
        "00000007-0000-4000-8000-000000001142",
        "00000007-0000-4000-8000-000000001143",
        "00000007-0000-4000-8000-000000001144",
        "00000007-0000-4000-8000-000000001145"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000116",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      inventoryCode: "A4.6-C",
      title: "Practice set: A4.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153",
        "00000007-0000-4000-8000-000000001154",
        "00000007-0000-4000-8000-000000001155"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000117",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      inventoryCode: "A4.7-H",
      title: "Practice set: A4.7-H",
      questionIds: [
        "00000007-0000-4000-8000-000000001161",
        "00000007-0000-4000-8000-000000001162",
        "00000007-0000-4000-8000-000000001163",
        "00000007-0000-4000-8000-000000001164",
        "00000007-0000-4000-8000-000000001165"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000118",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      inventoryCode: "A4.7-C",
      title: "Practice set: A4.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173",
        "00000007-0000-4000-8000-000000001174",
        "00000007-0000-4000-8000-000000001175"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000119",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      inventoryCode: "A4.8-A",
      title: "Practice set: A4.8-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001181",
        "00000007-0000-4000-8000-000000001182",
        "00000007-0000-4000-8000-000000001183"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000120",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      inventoryCode: "A4.8-C",
      title: "Practice set: A4.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001191",
        "00000007-0000-4000-8000-000000001192",
        "00000007-0000-4000-8000-000000001193",
        "00000007-0000-4000-8000-000000001194",
        "00000007-0000-4000-8000-000000001195"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000121",
      inventoryCode: "A4.9-A",
      title: "Practice set: A4.9-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001201",
        "00000007-0000-4000-8000-000000001202",
        "00000007-0000-4000-8000-000000001203"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000005",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000122",
      inventoryCode: "A4.P-Q",
      title: "Practice set: A4.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000001211",
        "00000007-0000-4000-8000-000000001212",
        "00000007-0000-4000-8000-000000001213"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.1-T: linear equations, unknowns, coefficients, and solution sets. Show row operations clearly and classify the solution set.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-T as a definition study unit: linear equations, unknowns, coefficients, and solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      tags: ["A4", "A4.1", "definition", "A4.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.1-T: linear equations, unknowns, coefficients, and solution sets. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-T as a definition study unit: linear equations, unknowns, coefficients, and solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      tags: ["A4", "A4.1", "definition", "A4.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.1-T: linear equations, unknowns, coefficients, and solution sets. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001003-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001003-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001003-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001003-3"]
      },
      hints: [
        "Use the definition role and the section A4.1 Introduction to linear equations.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.1-T as a definition study unit: linear equations, unknowns, coefficients, and solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      tags: ["A4", "A4.1", "definition", "A4.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.1-T: linear equations, unknowns, coefficients, and solution sets. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-T as a definition study unit: linear equations, unknowns, coefficients, and solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      tags: ["A4", "A4.1", "definition", "A4.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.1-T: linear equations, unknowns, coefficients, and solution sets. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-T as a definition study unit: linear equations, unknowns, coefficients, and solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      tags: ["A4", "A4.1", "definition", "A4.1-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.1-D: linear equation; solution; system of equations. Show row operations clearly and classify the solution set.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-D as a definition study unit: linear equation; solution; system of equations. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      tags: ["A4", "A4.1", "definition", "A4.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.1-D: linear equation; solution; system of equations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-D as a definition study unit: linear equation; solution; system of equations. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      tags: ["A4", "A4.1", "definition", "A4.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.1-D: linear equation; solution; system of equations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001013-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001013-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001013-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001013-3"]
      },
      hints: [
        "Use the definition role and the section A4.1 Introduction to linear equations.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.1-D as a definition study unit: linear equation; solution; system of equations. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      tags: ["A4", "A4.1", "definition", "A4.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.1-D: linear equation; solution; system of equations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-D as a definition study unit: linear equation; solution; system of equations. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      tags: ["A4", "A4.1", "definition", "A4.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.1-D: linear equation; solution; system of equations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-D as a definition study unit: linear equation; solution; system of equations. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      tags: ["A4", "A4.1", "definition", "A4.1-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.1-C: classify and solve small systems; interpret solution sets. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-C as a computation study unit: classify and solve small systems; interpret solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      tags: ["A4", "A4.1", "computation", "A4.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.1-C: classify and solve small systems; interpret solution sets. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-C as a computation study unit: classify and solve small systems; interpret solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      tags: ["A4", "A4.1", "computation", "A4.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.1-C: classify and solve small systems; interpret solution sets. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001023-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001023-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001023-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001023-3"]
      },
      hints: [
        "Use the computation role and the section A4.1 Introduction to linear equations.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.1-C as a computation study unit: classify and solve small systems; interpret solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      tags: ["A4", "A4.1", "computation", "A4.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.1-C: classify and solve small systems; interpret solution sets. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-C as a computation study unit: classify and solve small systems; interpret solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      tags: ["A4", "A4.1", "computation", "A4.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.1-C: classify and solve small systems; interpret solution sets. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A4.1 Introduction to linear equations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.1-C as a computation study unit: classify and solve small systems; interpret solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      tags: ["A4", "A4.1", "computation", "A4.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.2-D: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Show row operations clearly and classify the solution set.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A4.2 Systems and matrix notation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.2-D as a definition study unit: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      tags: ["A4", "A4.2", "definition", "A4.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.2-D: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A4.2 Systems and matrix notation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.2-D as a definition study unit: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      tags: ["A4", "A4.2", "definition", "A4.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.2-D: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001033-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001033-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001033-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001033-3"]
      },
      hints: [
        "Use the definition role and the section A4.2 Systems and matrix notation.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.2-D as a definition study unit: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      tags: ["A4", "A4.2", "definition", "A4.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.2-D: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A4.2 Systems and matrix notation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.2-D as a definition study unit: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      tags: ["A4", "A4.2", "definition", "A4.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.2-D: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A4.2 Systems and matrix notation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.2-D as a definition study unit: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      tags: ["A4", "A4.2", "definition", "A4.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.2-C: translate between systems and augmented matrices. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.2 Systems and matrix notation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.2-C as a computation study unit: translate between systems and augmented matrices. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      tags: ["A4", "A4.2", "computation", "A4.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.2-C: translate between systems and augmented matrices. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.2 Systems and matrix notation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.2-C as a computation study unit: translate between systems and augmented matrices. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      tags: ["A4", "A4.2", "computation", "A4.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.2-C: translate between systems and augmented matrices. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001043-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001043-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001043-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001043-3"]
      },
      hints: [
        "Use the computation role and the section A4.2 Systems and matrix notation.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.2-C as a computation study unit: translate between systems and augmented matrices. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      tags: ["A4", "A4.2", "computation", "A4.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.2-C: translate between systems and augmented matrices. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.2 Systems and matrix notation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.2-C as a computation study unit: translate between systems and augmented matrices. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      tags: ["A4", "A4.2", "computation", "A4.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.2-C: translate between systems and augmented matrices. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.2 Systems and matrix notation.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.2-C as a computation study unit: translate between systems and augmented matrices. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      tags: ["A4", "A4.2", "computation", "A4.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.3-D: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Show row operations clearly and classify the solution set.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-D as a definition study unit: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      tags: ["A4", "A4.3", "definition", "A4.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.3-D: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Enter rows separated by semicolons.",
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
        "Use the definition role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-D as a definition study unit: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      tags: ["A4", "A4.3", "definition", "A4.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.3-D: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001053-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001053-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001053-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001053-3"]
      },
      hints: [
        "Use the definition role and the section A4.3 Elementary row operations.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.3-D as a definition study unit: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      tags: ["A4", "A4.3", "definition", "A4.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.3-D: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Enter rows separated by semicolons.",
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
        "Use the definition role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-D as a definition study unit: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      tags: ["A4", "A4.3", "definition", "A4.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.3-D: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Enter rows separated by semicolons.",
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
        "Use the definition role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-D as a definition study unit: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      tags: ["A4", "A4.3", "definition", "A4.3-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.3-H: elementary row operations preserve the solution set of a linear system. Show row operations clearly and classify the solution set.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-H as a theorem study unit: elementary row operations preserve the solution set of a linear system. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      tags: ["A4", "A4.3", "theorem", "A4.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.3-H: elementary row operations preserve the solution set of a linear system. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-H as a theorem study unit: elementary row operations preserve the solution set of a linear system. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      tags: ["A4", "A4.3", "theorem", "A4.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.3-H: elementary row operations preserve the solution set of a linear system. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001063-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001063-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001063-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001063-3"]
      },
      hints: [
        "Use the theorem role and the section A4.3 Elementary row operations.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.3-H as a theorem study unit: elementary row operations preserve the solution set of a linear system. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      tags: ["A4", "A4.3", "theorem", "A4.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.3-H: elementary row operations preserve the solution set of a linear system. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-H as a theorem study unit: elementary row operations preserve the solution set of a linear system. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      tags: ["A4", "A4.3", "theorem", "A4.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.3-H: elementary row operations preserve the solution set of a linear system. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-H as a theorem study unit: elementary row operations preserve the solution set of a linear system. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      tags: ["A4", "A4.3", "theorem", "A4.3-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.3-C: apply row operations while preserving solution sets. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-C as a computation study unit: apply row operations while preserving solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      tags: ["A4", "A4.3", "computation", "A4.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.3-C: apply row operations while preserving solution sets. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-C as a computation study unit: apply row operations while preserving solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      tags: ["A4", "A4.3", "computation", "A4.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.3-C: apply row operations while preserving solution sets. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001073-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001073-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001073-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001073-3"]
      },
      hints: [
        "Use the computation role and the section A4.3 Elementary row operations.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.3-C as a computation study unit: apply row operations while preserving solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      tags: ["A4", "A4.3", "computation", "A4.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.3-C: apply row operations while preserving solution sets. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-C as a computation study unit: apply row operations while preserving solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      tags: ["A4", "A4.3", "computation", "A4.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.3-C: apply row operations while preserving solution sets. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A4.3 Elementary row operations.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.3-C as a computation study unit: apply row operations while preserving solution sets. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      tags: ["A4", "A4.3", "computation", "A4.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.4-D: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Show row operations clearly and classify the solution set.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-D as a definition study unit: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      tags: ["A4", "A4.4", "definition", "A4.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.4-D: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Enter rows separated by semicolons.",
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
        "Use the definition role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-D as a definition study unit: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      tags: ["A4", "A4.4", "definition", "A4.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.4-D: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001083-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001083-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001083-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001083-3"]
      },
      hints: [
        "Use the definition role and the section A4.4 Solving systems.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.4-D as a definition study unit: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      tags: ["A4", "A4.4", "definition", "A4.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.4-D: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the definition role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-D as a definition study unit: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      tags: ["A4", "A4.4", "definition", "A4.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.4-D: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the definition role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-D as a definition study unit: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "x\\in\\mathbb{R}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      tags: ["A4", "A4.4", "definition", "A4.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.4-T: Gaussian elimination from an augmented matrix to row-echelon form. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-T as a computation study unit: Gaussian elimination from an augmented matrix to row-echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.4-T: Gaussian elimination from an augmented matrix to row-echelon form. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-T as a computation study unit: Gaussian elimination from an augmented matrix to row-echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.4-T: Gaussian elimination from an augmented matrix to row-echelon form. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001093-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001093-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001093-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001093-3"]
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.4-T as a computation study unit: Gaussian elimination from an augmented matrix to row-echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.4-T: Gaussian elimination from an augmented matrix to row-echelon form. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-T as a computation study unit: Gaussian elimination from an augmented matrix to row-echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.4-T: Gaussian elimination from an augmented matrix to row-echelon form. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-T as a computation study unit: Gaussian elimination from an augmented matrix to row-echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.4-T: transformation to reduced row-echelon form. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-T as a computation study unit: transformation to reduced row-echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.4-T: transformation to reduced row-echelon form. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-T as a computation study unit: transformation to reduced row-echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.4-T: transformation to reduced row-echelon form. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001103-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001103-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001103-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001103-3"]
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.4-T as a computation study unit: transformation to reduced row-echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.4-T: transformation to reduced row-echelon form. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-T as a computation study unit: transformation to reduced row-echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.4-T: transformation to reduced row-echelon form. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-T as a computation study unit: transformation to reduced row-echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.4-C: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-C as a computation study unit: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.4-C: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-C as a computation study unit: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.4-C: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001113-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001113-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001113-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001113-3"]
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.4-C as a computation study unit: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.4-C: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-C as a computation study unit: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.4-C: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section A4.4 Solving systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.4-C as a computation study unit: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      tags: ["A4", "A4.4", "computation", "A4.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.5-H: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Show row operations clearly and classify the solution set.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A4.5 Solubility from row-echelon form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.5-H as a theorem study unit: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      tags: ["A4", "A4.5", "theorem", "A4.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.5-H: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Enter rows separated by semicolons.",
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
        "Use the theorem role and the section A4.5 Solubility from row-echelon form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.5-H as a theorem study unit: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      tags: ["A4", "A4.5", "theorem", "A4.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.5-H: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001123-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001123-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001123-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001123-3"]
      },
      hints: [
        "Use the theorem role and the section A4.5 Solubility from row-echelon form.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.5-H as a theorem study unit: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      tags: ["A4", "A4.5", "theorem", "A4.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.5-H: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A4.5 Solubility from row-echelon form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.5-H as a theorem study unit: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      tags: ["A4", "A4.5", "theorem", "A4.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.5-H: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A4.5 Solubility from row-echelon form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.5-H as a theorem study unit: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      tags: ["A4", "A4.5", "theorem", "A4.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.5-C: diagnose consistency from echelon form. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.5 Solubility from row-echelon form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.5-C as a computation study unit: diagnose consistency from echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      tags: ["A4", "A4.5", "computation", "A4.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.5-C: diagnose consistency from echelon form. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.5 Solubility from row-echelon form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.5-C as a computation study unit: diagnose consistency from echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      tags: ["A4", "A4.5", "computation", "A4.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.5-C: diagnose consistency from echelon form. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001133-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001133-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001133-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001133-3"]
      },
      hints: [
        "Use the computation role and the section A4.5 Solubility from row-echelon form.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.5-C as a computation study unit: diagnose consistency from echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      tags: ["A4", "A4.5", "computation", "A4.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.5-C: diagnose consistency from echelon form. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.5 Solubility from row-echelon form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.5-C as a computation study unit: diagnose consistency from echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      tags: ["A4", "A4.5", "computation", "A4.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.5-C: diagnose consistency from echelon form. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.5 Solubility from row-echelon form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.5-C as a computation study unit: diagnose consistency from echelon form. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      tags: ["A4", "A4.5", "computation", "A4.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.6-T: parameter-dependent right-hand sides and consistency conditions. Show row operations clearly and classify the solution set.",
      promptLatex: "x\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A4.6 Solving Ax = b for indeterminate b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.6-T as a definition study unit: parameter-dependent right-hand sides and consistency conditions. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      tags: ["A4", "A4.6", "definition", "A4.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.6-T: parameter-dependent right-hand sides and consistency conditions. Enter rows separated by semicolons.",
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
        "Use the definition role and the section A4.6 Solving Ax = b for indeterminate b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.6-T as a definition study unit: parameter-dependent right-hand sides and consistency conditions. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      tags: ["A4", "A4.6", "definition", "A4.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.6-T: parameter-dependent right-hand sides and consistency conditions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001143-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001143-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001143-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001143-3"]
      },
      hints: [
        "Use the definition role and the section A4.6 Solving Ax = b for indeterminate b.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.6-T as a definition study unit: parameter-dependent right-hand sides and consistency conditions. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      tags: ["A4", "A4.6", "definition", "A4.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.6-T: parameter-dependent right-hand sides and consistency conditions. Enter rows separated by semicolons.",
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
        "Use the definition role and the section A4.6 Solving Ax = b for indeterminate b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.6-T as a definition study unit: parameter-dependent right-hand sides and consistency conditions. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      tags: ["A4", "A4.6", "definition", "A4.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.6-T: parameter-dependent right-hand sides and consistency conditions. Enter rows separated by semicolons.",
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
        "Use the definition role and the section A4.6 Solving Ax = b for indeterminate b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.6-T as a definition study unit: parameter-dependent right-hand sides and consistency conditions. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      tags: ["A4", "A4.6", "definition", "A4.6-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.6-C: find conditions on b for solvability. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.6 Solving Ax = b for indeterminate b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.6-C as a computation study unit: find conditions on b for solvability. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      tags: ["A4", "A4.6", "computation", "A4.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.6-C: find conditions on b for solvability. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.6 Solving Ax = b for indeterminate b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.6-C as a computation study unit: find conditions on b for solvability. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      tags: ["A4", "A4.6", "computation", "A4.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.6-C: find conditions on b for solvability. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001153-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001153-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001153-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001153-3"]
      },
      hints: [
        "Use the computation role and the section A4.6 Solving Ax = b for indeterminate b.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.6-C as a computation study unit: find conditions on b for solvability. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      tags: ["A4", "A4.6", "computation", "A4.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.6-C: find conditions on b for solvability. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.6 Solving Ax = b for indeterminate b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.6-C as a computation study unit: find conditions on b for solvability. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      tags: ["A4", "A4.6", "computation", "A4.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.6-C: find conditions on b for solvability. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.6 Solving Ax = b for indeterminate b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.6-C as a computation study unit: find conditions on b for solvability. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      tags: ["A4", "A4.6", "computation", "A4.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.7-H: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Show row operations clearly and classify the solution set.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A4.7 General properties of Ax = b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.7-H as a theorem study unit: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      tags: ["A4", "A4.7", "theorem", "A4.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.7-H: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A4.7 General properties of Ax = b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.7-H as a theorem study unit: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      tags: ["A4", "A4.7", "theorem", "A4.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.7-H: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001163-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001163-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001163-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001163-3"]
      },
      hints: [
        "Use the theorem role and the section A4.7 General properties of Ax = b.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.7-H as a theorem study unit: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      tags: ["A4", "A4.7", "theorem", "A4.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.7-H: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A4.7 General properties of Ax = b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.7-H as a theorem study unit: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      tags: ["A4", "A4.7", "theorem", "A4.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A4.7-H: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000005042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A4.7 General properties of Ax = b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.7-H as a theorem study unit: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      tags: ["A4", "A4.7", "theorem", "A4.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.7-C: express general solution sets and relate Ax = b to Ax = 0. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.7 General properties of Ax = b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.7-C as a computation study unit: express general solution sets and relate Ax = b to Ax = 0. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      tags: ["A4", "A4.7", "computation", "A4.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.7-C: express general solution sets and relate Ax = b to Ax = 0. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.7 General properties of Ax = b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.7-C as a computation study unit: express general solution sets and relate Ax = b to Ax = 0. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      tags: ["A4", "A4.7", "computation", "A4.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.7-C: express general solution sets and relate Ax = b to Ax = 0. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001173-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001173-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001173-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001173-3"]
      },
      hints: [
        "Use the computation role and the section A4.7 General properties of Ax = b.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.7-C as a computation study unit: express general solution sets and relate Ax = b to Ax = 0. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      tags: ["A4", "A4.7", "computation", "A4.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.7-C: express general solution sets and relate Ax = b to Ax = 0. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.7 General properties of Ax = b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.7-C as a computation study unit: express general solution sets and relate Ax = b to Ax = 0. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      tags: ["A4", "A4.7", "computation", "A4.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "Matrix answer. A4.7-C: express general solution sets and relate Ax = b to Ax = 0. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.7 General properties of Ax = b.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.7-C as a computation study unit: express general solution sets and relate Ax = b to Ax = 0. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      tags: ["A4", "A4.7", "computation", "A4.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A4.8-A: geometry, chemical engineering mixture/balance problems, and economics/input-output problems. Show row operations clearly and classify the solution set.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A4.8 Applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.8-A as a application study unit: geometry, chemical engineering mixture/balance problems, and economics/input-output problems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ],
      tags: ["A4", "A4.8", "application", "A4.8-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      kind: "matrix",
      difficulty: 2,
      promptMarkdown:
        "Matrix answer. A4.8-A: geometry, chemical engineering mixture/balance problems, and economics/input-output problems. Enter rows separated by semicolons.",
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
        "Use the application role and the section A4.8 Applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.8-A as a application study unit: geometry, chemical engineering mixture/balance problems, and economics/input-output problems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ],
      tags: ["A4", "A4.8", "application", "A4.8-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A4.8-A: geometry, chemical engineering mixture/balance problems, and economics/input-output problems. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001183-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001183-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001183-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001183-3"]
      },
      hints: [
        "Use the application role and the section A4.8 Applications.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.8-A as a application study unit: geometry, chemical engineering mixture/balance problems, and economics/input-output problems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ],
      tags: ["A4", "A4.8", "application", "A4.8-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A4.8-C: model real scenarios as linear systems and interpret solution parameters. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.8 Applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.8-C as a computation study unit: model real scenarios as linear systems and interpret solution parameters. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      tags: ["A4", "A4.8", "computation", "A4.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.8-C: model real scenarios as linear systems and interpret solution parameters. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A4.8 Applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.8-C as a computation study unit: model real scenarios as linear systems and interpret solution parameters. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      tags: ["A4", "A4.8", "computation", "A4.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Concept discrimination. A4.8-C: model real scenarios as linear systems and interpret solution parameters. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001193-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001193-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001193-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001193-3"]
      },
      hints: [
        "Use the computation role and the section A4.8 Applications.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.8-C as a computation study unit: model real scenarios as linear systems and interpret solution parameters. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      tags: ["A4", "A4.8", "computation", "A4.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.8-C: model real scenarios as linear systems and interpret solution parameters. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A4.8 Applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.8-C as a computation study unit: model real scenarios as linear systems and interpret solution parameters. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      tags: ["A4", "A4.8", "computation", "A4.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A4.8-C: model real scenarios as linear systems and interpret solution parameters. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 5],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A4.8 Applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.8-C as a computation study unit: model real scenarios as linear systems and interpret solution parameters. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,5)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      tags: ["A4", "A4.8", "computation", "A4.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000121",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A4.9-A: Maple commands for augmented matrices, row reduction, and solving systems. Show row operations clearly and classify the solution set.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A4.9 Matrix reduction and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.9-A as a application study unit: Maple commands for augmented matrices, row reduction, and solving systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ],
      tags: ["A4", "A4.9", "application", "A4.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000121",
      kind: "matrix",
      difficulty: 2,
      promptMarkdown:
        "Matrix answer. A4.9-A: Maple commands for augmented matrices, row reduction, and solving systems. Enter rows separated by semicolons.",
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
        "Use the application role and the section A4.9 Matrix reduction and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.9-A as a application study unit: Maple commands for augmented matrices, row reduction, and solving systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ],
      tags: ["A4", "A4.9", "application", "A4.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000121",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A4.9-A: Maple commands for augmented matrices, row reduction, and solving systems. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001203-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001203-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001203-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001203-3"]
      },
      hints: [
        "Use the application role and the section A4.9 Matrix reduction and Maple.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.9-A as a application study unit: Maple commands for augmented matrices, row reduction, and solving systems. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ],
      tags: ["A4", "A4.9", "application", "A4.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000122",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed LaTeX answer. A4.P-Q: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple. Show row operations clearly and classify the solution set.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b", "A^{-1}b"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A4.P Problems for Chapter 4.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.P-Q as a computation study unit: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ],
      tags: ["A4", "A4.P", "computation", "A4.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000122",
      kind: "matrix",
      difficulty: 2,
      promptMarkdown:
        "Matrix answer. A4.P-Q: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple. Enter rows separated by semicolons.",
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
        "Use the computation role and the section A4.P Problems for Chapter 4.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A4.P-Q as a computation study unit: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This matrix response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ],
      tags: ["A4", "A4.P", "computation", "A4.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000122",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A4.P-Q: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001213-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Write the augmented matrix, row-reduce systematically, then read consistency and parameters."
        },
        {
          id: "00000007-0000-4000-8000-000000001213-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001213-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001213-3"]
      },
      hints: [
        "Use the computation role and the section A4.P Problems for Chapter 4.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A4.P-Q as a computation study unit: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple. Start from $Ax=b$, apply the chapter method (Write the augmented matrix, row-reduce systematically, then read consistency and parameters.), and avoid the common trap: Declaring no solution before checking the final row condition.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ],
      tags: ["A4", "A4.P", "computation", "A4.P-Q", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000005",
      title: "A4 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000001001",
        "00000007-0000-4000-8000-000000001002",
        "00000007-0000-4000-8000-000000001003",
        "00000007-0000-4000-8000-000000001004",
        "00000007-0000-4000-8000-000000001005",
        "00000007-0000-4000-8000-000000001011"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4",
          note: "A4"
        }
      ],
      tags: ["A4", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000017",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000005",
      widgetKey: "parameter-gaussian-trainer",
      title: "A4: Parameter System and Gaussian Elimination Trainer",
      promptMarkdown:
        "Use the parameter system and gaussian elimination trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4",
          note: "A4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000018",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000005",
      widgetKey: "line-plane-explorer",
      title: "A4: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4",
          note: "A4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000019",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000005",
      widgetKey: "matrix-inverse-determinant",
      title: "A4: Inverse and Determinant Trainer",
      promptMarkdown:
        "Use the inverse and determinant trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4",
          note: "A4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000020",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000005",
      widgetKey: "proof-step-fill",
      title: "A4: Proof Step-Fill Trainer",
      promptMarkdown:
        "Use the proof step-fill trainer to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4",
          note: "A4"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000005",
      widgetKey: "maple-sandbox",
      title: "A4: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4",
          note: "A4"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000001001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001001",
      title: "A4.1-T answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001002",
      title: "A4.1-T answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001003",
      title: "A4.1-T answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001004",
      title: "A4.1-T answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001005",
      title: "A4.1-T answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001011",
      title: "A4.1-D answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001012",
      title: "A4.1-D answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001013",
      title: "A4.1-D answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001014",
      title: "A4.1-D answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001015",
      title: "A4.1-D answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001021",
      title: "A4.1-C answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001022",
      title: "A4.1-C answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001023",
      title: "A4.1-C answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001024",
      title: "A4.1-C answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001025",
      title: "A4.1-C answer help",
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
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001031",
      title: "A4.2-D answer help",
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
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001032",
      title: "A4.2-D answer help",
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
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001033",
      title: "A4.2-D answer help",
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
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001034",
      title: "A4.2-D answer help",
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
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001035",
      title: "A4.2-D answer help",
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
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001041",
      title: "A4.2-C answer help",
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
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001042",
      title: "A4.2-C answer help",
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
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001043",
      title: "A4.2-C answer help",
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
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001044",
      title: "A4.2-C answer help",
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
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001045",
      title: "A4.2-C answer help",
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
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001051",
      title: "A4.3-D answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001052",
      title: "A4.3-D answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001053",
      title: "A4.3-D answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001054",
      title: "A4.3-D answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001055",
      title: "A4.3-D answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001061",
      title: "A4.3-H answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001062",
      title: "A4.3-H answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001063",
      title: "A4.3-H answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001064",
      title: "A4.3-H answer help",
      examples: ["condition then result", "P then Q"],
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
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001065",
      title: "A4.3-H answer help",
      examples: ["condition then result", "P then Q"],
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
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001071",
      title: "A4.3-C answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001072",
      title: "A4.3-C answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001073",
      title: "A4.3-C answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001074",
      title: "A4.3-C answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001075",
      title: "A4.3-C answer help",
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
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001081",
      title: "A4.4-D answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001082",
      title: "A4.4-D answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001083",
      title: "A4.4-D answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001084",
      title: "A4.4-D answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001085",
      title: "A4.4-D answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001091",
      title: "A4.4-T answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001092",
      title: "A4.4-T answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001093",
      title: "A4.4-T answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001094",
      title: "A4.4-T answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001095",
      title: "A4.4-T answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001101",
      title: "A4.4-T answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001102",
      title: "A4.4-T answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001103",
      title: "A4.4-T answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001104",
      title: "A4.4-T answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001105",
      title: "A4.4-T answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001111",
      title: "A4.4-C answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001112",
      title: "A4.4-C answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001113",
      title: "A4.4-C answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001114",
      title: "A4.4-C answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001115",
      title: "A4.4-C answer help",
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
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001121",
      title: "A4.5-H answer help",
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
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001122",
      title: "A4.5-H answer help",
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
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001123",
      title: "A4.5-H answer help",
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
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001124",
      title: "A4.5-H answer help",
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
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001125",
      title: "A4.5-H answer help",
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
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001131",
      title: "A4.5-C answer help",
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
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001132",
      title: "A4.5-C answer help",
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
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001133",
      title: "A4.5-C answer help",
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
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001134",
      title: "A4.5-C answer help",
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
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001135",
      title: "A4.5-C answer help",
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
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001141",
      title: "A4.6-T answer help",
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
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001142",
      title: "A4.6-T answer help",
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
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001143",
      title: "A4.6-T answer help",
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
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001144",
      title: "A4.6-T answer help",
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
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001145",
      title: "A4.6-T answer help",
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
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001151",
      title: "A4.6-C answer help",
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
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001152",
      title: "A4.6-C answer help",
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
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001153",
      title: "A4.6-C answer help",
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
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001154",
      title: "A4.6-C answer help",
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
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001155",
      title: "A4.6-C answer help",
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
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001161",
      title: "A4.7-H answer help",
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
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001162",
      title: "A4.7-H answer help",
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
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001163",
      title: "A4.7-H answer help",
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
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001164",
      title: "A4.7-H answer help",
      examples: ["condition then result", "P then Q"],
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
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001165",
      title: "A4.7-H answer help",
      examples: ["condition then result", "P then Q"],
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
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001171",
      title: "A4.7-C answer help",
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
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001172",
      title: "A4.7-C answer help",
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
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001173",
      title: "A4.7-C answer help",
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
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001174",
      title: "A4.7-C answer help",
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
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001175",
      title: "A4.7-C answer help",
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
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001181",
      title: "A4.8-A answer help",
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
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001182",
      title: "A4.8-A answer help",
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
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001183",
      title: "A4.8-A answer help",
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
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001191",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001191",
      title: "A4.8-C answer help",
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
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001192",
      title: "A4.8-C answer help",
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
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001193",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001193",
      title: "A4.8-C answer help",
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
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001194",
      title: "A4.8-C answer help",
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
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001195",
      title: "A4.8-C answer help",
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
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001201",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001201",
      title: "A4.9-A answer help",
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
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001202",
      title: "A4.9-A answer help",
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
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001203",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001203",
      title: "A4.9-A answer help",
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
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001211",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001211",
      title: "A4.P-Q answer help",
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
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001212",
      title: "A4.P-Q answer help",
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
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001213",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001213",
      title: "A4.P-Q answer help",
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
          sectionCode: "A4.P",
          note: "A4.P-Q"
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
    id: "00000008-0000-4000-8000-000000000005",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "a4-boss",
    title: "A4 Boss Fight: Linear Equations and Matrices",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000005",
    questionIds: [
      "00000007-0000-4000-8000-000000001001",
      "00000007-0000-4000-8000-000000001002",
      "00000007-0000-4000-8000-000000001003",
      "00000007-0000-4000-8000-000000001004",
      "00000007-0000-4000-8000-000000001005",
      "00000007-0000-4000-8000-000000001011",
      "00000007-0000-4000-8000-000000001012",
      "00000007-0000-4000-8000-000000001013",
      "00000007-0000-4000-8000-000000001014",
      "00000007-0000-4000-8000-000000001015"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000006"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A4",
        note: "A4"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "A4.1-T#101",
      code: "A4.1-T",
      chapterCode: "A4",
      sectionCode: "A4.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001001",
        "00000007-0000-4000-8000-000000001002",
        "00000007-0000-4000-8000-000000001003",
        "00000007-0000-4000-8000-000000001004",
        "00000007-0000-4000-8000-000000001005"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001001",
        "00000007-0000-4000-8000-000000001002",
        "00000007-0000-4000-8000-000000001003",
        "00000007-0000-4000-8000-000000001004",
        "00000007-0000-4000-8000-000000001005"
      ]
    },
    {
      leafKey: "A4.1-D#102",
      code: "A4.1-D",
      chapterCode: "A4",
      sectionCode: "A4.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001011",
        "00000007-0000-4000-8000-000000001012",
        "00000007-0000-4000-8000-000000001013",
        "00000007-0000-4000-8000-000000001014",
        "00000007-0000-4000-8000-000000001015"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001011",
        "00000007-0000-4000-8000-000000001012",
        "00000007-0000-4000-8000-000000001013",
        "00000007-0000-4000-8000-000000001014",
        "00000007-0000-4000-8000-000000001015"
      ]
    },
    {
      leafKey: "A4.1-C#103",
      code: "A4.1-C",
      chapterCode: "A4",
      sectionCode: "A4.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001021",
        "00000007-0000-4000-8000-000000001022",
        "00000007-0000-4000-8000-000000001023",
        "00000007-0000-4000-8000-000000001024",
        "00000007-0000-4000-8000-000000001025"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001021",
        "00000007-0000-4000-8000-000000001022",
        "00000007-0000-4000-8000-000000001023",
        "00000007-0000-4000-8000-000000001024",
        "00000007-0000-4000-8000-000000001025"
      ]
    },
    {
      leafKey: "A4.2-D#104",
      code: "A4.2-D",
      chapterCode: "A4",
      sectionCode: "A4.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001031",
        "00000007-0000-4000-8000-000000001032",
        "00000007-0000-4000-8000-000000001033",
        "00000007-0000-4000-8000-000000001034",
        "00000007-0000-4000-8000-000000001035"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001031",
        "00000007-0000-4000-8000-000000001032",
        "00000007-0000-4000-8000-000000001033",
        "00000007-0000-4000-8000-000000001034",
        "00000007-0000-4000-8000-000000001035"
      ]
    },
    {
      leafKey: "A4.2-C#105",
      code: "A4.2-C",
      chapterCode: "A4",
      sectionCode: "A4.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001041",
        "00000007-0000-4000-8000-000000001042",
        "00000007-0000-4000-8000-000000001043",
        "00000007-0000-4000-8000-000000001044",
        "00000007-0000-4000-8000-000000001045"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001041",
        "00000007-0000-4000-8000-000000001042",
        "00000007-0000-4000-8000-000000001043",
        "00000007-0000-4000-8000-000000001044",
        "00000007-0000-4000-8000-000000001045"
      ]
    },
    {
      leafKey: "A4.3-D#106",
      code: "A4.3-D",
      chapterCode: "A4",
      sectionCode: "A4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001051",
        "00000007-0000-4000-8000-000000001052",
        "00000007-0000-4000-8000-000000001053",
        "00000007-0000-4000-8000-000000001054",
        "00000007-0000-4000-8000-000000001055"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001051",
        "00000007-0000-4000-8000-000000001052",
        "00000007-0000-4000-8000-000000001053",
        "00000007-0000-4000-8000-000000001054",
        "00000007-0000-4000-8000-000000001055"
      ]
    },
    {
      leafKey: "A4.3-H#107",
      code: "A4.3-H",
      chapterCode: "A4",
      sectionCode: "A4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001061",
        "00000007-0000-4000-8000-000000001062",
        "00000007-0000-4000-8000-000000001063",
        "00000007-0000-4000-8000-000000001064",
        "00000007-0000-4000-8000-000000001065"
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
        "00000007-0000-4000-8000-000000001061",
        "00000007-0000-4000-8000-000000001062",
        "00000007-0000-4000-8000-000000001063"
      ]
    },
    {
      leafKey: "A4.3-C#108",
      code: "A4.3-C",
      chapterCode: "A4",
      sectionCode: "A4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001071",
        "00000007-0000-4000-8000-000000001072",
        "00000007-0000-4000-8000-000000001073",
        "00000007-0000-4000-8000-000000001074",
        "00000007-0000-4000-8000-000000001075"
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
        "00000007-0000-4000-8000-000000001071",
        "00000007-0000-4000-8000-000000001072",
        "00000007-0000-4000-8000-000000001073"
      ]
    },
    {
      leafKey: "A4.4-D#109",
      code: "A4.4-D",
      chapterCode: "A4",
      sectionCode: "A4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001081",
        "00000007-0000-4000-8000-000000001082",
        "00000007-0000-4000-8000-000000001083",
        "00000007-0000-4000-8000-000000001084",
        "00000007-0000-4000-8000-000000001085"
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
        "00000007-0000-4000-8000-000000001081",
        "00000007-0000-4000-8000-000000001082",
        "00000007-0000-4000-8000-000000001083"
      ]
    },
    {
      leafKey: "A4.4-T#110",
      code: "A4.4-T",
      chapterCode: "A4",
      sectionCode: "A4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001091",
        "00000007-0000-4000-8000-000000001092",
        "00000007-0000-4000-8000-000000001093",
        "00000007-0000-4000-8000-000000001094",
        "00000007-0000-4000-8000-000000001095"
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
        "00000007-0000-4000-8000-000000001091",
        "00000007-0000-4000-8000-000000001092",
        "00000007-0000-4000-8000-000000001093"
      ]
    },
    {
      leafKey: "A4.4-T#111",
      code: "A4.4-T",
      chapterCode: "A4",
      sectionCode: "A4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001101",
        "00000007-0000-4000-8000-000000001102",
        "00000007-0000-4000-8000-000000001103",
        "00000007-0000-4000-8000-000000001104",
        "00000007-0000-4000-8000-000000001105"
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
        "00000007-0000-4000-8000-000000001101",
        "00000007-0000-4000-8000-000000001102",
        "00000007-0000-4000-8000-000000001103"
      ]
    },
    {
      leafKey: "A4.4-C#112",
      code: "A4.4-C",
      chapterCode: "A4",
      sectionCode: "A4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001111",
        "00000007-0000-4000-8000-000000001112",
        "00000007-0000-4000-8000-000000001113",
        "00000007-0000-4000-8000-000000001114",
        "00000007-0000-4000-8000-000000001115"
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
        "00000007-0000-4000-8000-000000001111",
        "00000007-0000-4000-8000-000000001112",
        "00000007-0000-4000-8000-000000001113"
      ]
    },
    {
      leafKey: "A4.5-H#113",
      code: "A4.5-H",
      chapterCode: "A4",
      sectionCode: "A4.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001121",
        "00000007-0000-4000-8000-000000001122",
        "00000007-0000-4000-8000-000000001123",
        "00000007-0000-4000-8000-000000001124",
        "00000007-0000-4000-8000-000000001125"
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
        "00000007-0000-4000-8000-000000001121",
        "00000007-0000-4000-8000-000000001122",
        "00000007-0000-4000-8000-000000001123"
      ]
    },
    {
      leafKey: "A4.5-C#114",
      code: "A4.5-C",
      chapterCode: "A4",
      sectionCode: "A4.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001131",
        "00000007-0000-4000-8000-000000001132",
        "00000007-0000-4000-8000-000000001133",
        "00000007-0000-4000-8000-000000001134",
        "00000007-0000-4000-8000-000000001135"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001131",
        "00000007-0000-4000-8000-000000001132",
        "00000007-0000-4000-8000-000000001133",
        "00000007-0000-4000-8000-000000001134",
        "00000007-0000-4000-8000-000000001135"
      ]
    },
    {
      leafKey: "A4.6-T#115",
      code: "A4.6-T",
      chapterCode: "A4",
      sectionCode: "A4.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001141",
        "00000007-0000-4000-8000-000000001142",
        "00000007-0000-4000-8000-000000001143",
        "00000007-0000-4000-8000-000000001144",
        "00000007-0000-4000-8000-000000001145"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001141",
        "00000007-0000-4000-8000-000000001142",
        "00000007-0000-4000-8000-000000001143",
        "00000007-0000-4000-8000-000000001144",
        "00000007-0000-4000-8000-000000001145"
      ]
    },
    {
      leafKey: "A4.6-C#116",
      code: "A4.6-C",
      chapterCode: "A4",
      sectionCode: "A4.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153",
        "00000007-0000-4000-8000-000000001154",
        "00000007-0000-4000-8000-000000001155"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153",
        "00000007-0000-4000-8000-000000001154",
        "00000007-0000-4000-8000-000000001155"
      ]
    },
    {
      leafKey: "A4.7-H#117",
      code: "A4.7-H",
      chapterCode: "A4",
      sectionCode: "A4.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001161",
        "00000007-0000-4000-8000-000000001162",
        "00000007-0000-4000-8000-000000001163",
        "00000007-0000-4000-8000-000000001164",
        "00000007-0000-4000-8000-000000001165"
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
        "00000007-0000-4000-8000-000000001161",
        "00000007-0000-4000-8000-000000001162",
        "00000007-0000-4000-8000-000000001163"
      ]
    },
    {
      leafKey: "A4.7-C#118",
      code: "A4.7-C",
      chapterCode: "A4",
      sectionCode: "A4.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173",
        "00000007-0000-4000-8000-000000001174",
        "00000007-0000-4000-8000-000000001175"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq", "matrix", "matrix"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173",
        "00000007-0000-4000-8000-000000001174",
        "00000007-0000-4000-8000-000000001175"
      ]
    },
    {
      leafKey: "A4.8-A#119",
      code: "A4.8-A",
      chapterCode: "A4",
      sectionCode: "A4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001181",
        "00000007-0000-4000-8000-000000001182",
        "00000007-0000-4000-8000-000000001183"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq"],
      questionCount: 3,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001181",
        "00000007-0000-4000-8000-000000001182",
        "00000007-0000-4000-8000-000000001183"
      ]
    },
    {
      leafKey: "A4.8-C#120",
      code: "A4.8-C",
      chapterCode: "A4",
      sectionCode: "A4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001191",
        "00000007-0000-4000-8000-000000001192",
        "00000007-0000-4000-8000-000000001193",
        "00000007-0000-4000-8000-000000001194",
        "00000007-0000-4000-8000-000000001195"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001191",
        "00000007-0000-4000-8000-000000001192",
        "00000007-0000-4000-8000-000000001193",
        "00000007-0000-4000-8000-000000001194",
        "00000007-0000-4000-8000-000000001195"
      ]
    },
    {
      leafKey: "A4.9-A#121",
      code: "A4.9-A",
      chapterCode: "A4",
      sectionCode: "A4.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001201",
        "00000007-0000-4000-8000-000000001202",
        "00000007-0000-4000-8000-000000001203"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001201",
        "00000007-0000-4000-8000-000000001202",
        "00000007-0000-4000-8000-000000001203"
      ]
    },
    {
      leafKey: "A4.P-Q#122",
      code: "A4.P-Q",
      chapterCode: "A4",
      sectionCode: "A4.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001211",
        "00000007-0000-4000-8000-000000001212",
        "00000007-0000-4000-8000-000000001213"
      ],
      questionKinds: ["free-form-latex", "matrix", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001211",
        "00000007-0000-4000-8000-000000001212",
        "00000007-0000-4000-8000-000000001213"
      ]
    }
  ]
};
