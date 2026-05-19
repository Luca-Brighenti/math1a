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
        "What this means:\nA linear equation has each unknown only to the first power and never multiplied by another unknown. The standard model is\n\n$$a_1x_1+\\cdots+a_nx_n=b.$$\n\nThe solution set is the collection of all vectors that satisfy the equation. One equation in two unknowns usually gives a line, while one equation in three unknowns gives a plane. Systems combine these equations, so the exam question is usually asking for an intersection.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nA solution of a linear equation or system is a complete assignment of all unknowns that makes every equation true. For $n$ unknowns, write solutions as vectors in $\\mathbb{R}^n$. A system is consistent if at least one solution exists and inconsistent if no solution exists.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nFor small systems, always classify the solution set after solving. Two equations in two variables can represent parallel lines, intersecting lines, or the same line. In three variables, pairs of planes can have no intersection, a line of intersection, or the same plane.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nA system of $m$ linear equations in $n$ variables can be stored as a coefficient matrix $A$, an unknown vector $x$, and a right-hand-side vector $b$:\n\n$$Ax=b.$$\n\nThe augmented matrix $(A\\mid b)$ records the coefficients and the right-hand side together. The vertical bar is a visual partition, not an extra matrix entry.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nMatrix notation is compact, but it hides variable names. When translating, keep a fixed variable order and include zero coefficients. Omitting a zero column changes the system.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nThe legal elementary row operations are\n\n$$R_i\\leftrightarrow R_j,\\qquad R_i\\mapsto \\lambda R_i\\ (\\lambda\\neq0),\\qquad R_i\\mapsto R_i+\\lambda R_j.$$\n\nThey must be applied to entire rows, including the augmented column. Record each operation so the solution can be checked.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nElementary row operations preserve the solution set because each new equation is logically equivalent to the old collection of equations. Interchanging only changes order. Multiplying by a non-zero scalar does not change the equation. Adding a multiple of one equation to another can be reversed by adding the opposite multiple.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nMost A4 arithmetic errors happen during row operations. Work row by row and never update two dependent rows simultaneously unless you are certain each new row uses the old matrix. For exams, show the operation over the arrow and the resulting matrix underneath.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nA leading entry is the first non-zero entry in a non-zero row. Row-echelon form places zero rows at the bottom and moves leading entries strictly to the right as you move down. Reduced row-echelon form goes further: each leading entry is $1$ and is the only non-zero entry in its column. Non-leading variables are free variables.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nGaussian elimination uses row swaps and row replacement operations to convert an augmented matrix into row-echelon form:\n\n$$(A\\mid b)\\sim(U\\mid y).$$\n\nThe pivot strategy is to choose a non-zero entry in the leftmost usable column, move it into pivot position if needed, then clear entries below it. Repeat on the submatrix down and to the right.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nTo transform echelon form into reduced row-echelon form, work upward from the lowest non-zero row. Scale each pivot row so the pivot is $1$, then clear the entries above that pivot. RREF is especially useful because it displays leading variables directly in terms of free variables.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nAfter echelon form, solve from the bottom row upward. If a leading variable appears, solve for it. If a variable has no pivot column, assign it a parameter. If a row reads $0=\\alpha$ with $\\alpha\\neq0$, stop: the system is inconsistent.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nRead consistency from the echelon form of the augmented matrix. If the augmented column is a leading column, the system has no solution. Otherwise, a pivot in every variable column gives a unique solution; at least one non-leading variable gives infinitely many solutions.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nA consistent system with free variables has infinitely many solutions. The number of parameters equals the number of non-leading variable columns. A consistent system with every variable column leading has exactly one solution.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nWhen $b$ contains symbols, row-reduce the augmented matrix $(A\\mid b)$ exactly as usual. A zero row in the coefficient part produces a consistency condition on $b$. If the condition is satisfied, solve the remaining equations with the same pivot/free-variable logic.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nAfter finding consistency conditions, continue solving in terms of the remaining symbols. If the system is consistent but has a free variable, use a parameter for the free variable and write the full solution set.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nHomogeneous systems always contain the zero solution. If $v$ and $w$ solve $Ax=0$, then $v+w$ and $\\lambda v$ also solve $Ax=0$. For a consistent non-homogeneous system, every solution has the form\n\n$$x=x_p+x_h,$$\n\nwhere $x_p$ is one particular solution of $Ax=b$ and $x_h$ solves $Ax=0$.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nWhen a system is consistent with free variables, separate one particular solution from the homogeneous directions:\n\n$$x=x_p+\\lambda_1v_1+\\cdots+\\lambda_kv_k.$$\n\nThis format makes the geometry visible: a point plus direction vectors.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nApplications in A4 all follow the same modelling pipeline: choose unknowns, translate constraints into linear equations, build $Ax=b$, solve or classify the system, then interpret the answer in the original context. Geometry, production mixtures, and input-output economics differ in story, not in algebra.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nSolving the equations is not the last step in an application. Interpret the values: hours cannot be negative, production can be impossible, and a free parameter may represent a family of feasible schedules. A mathematically consistent system can still give an unrealistic applied answer.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nThe Maple workflow mirrors the hand workflow. Load the linear algebra package, build matrices columnwise, augment with $<A\\mid b>$, use `GaussianElimination` for echelon form, and use `ReducedRowEchelonForm` or `BackwardSubstitute` to read solutions. Maple is useful for checking, but you still need to interpret pivots and consistency.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
        "What this means:\nChapter 4 problems mix translation, row operations, echelon classification, parameter systems, applications, and Maple checks. The reliable exam sequence is\n\n$$(A\\mid b)\\longrightarrow \\operatorname{REF}\\longrightarrow \\text{classify}\\longrightarrow \\text{solve or interpret}.$$\n\nAlways state whether the system is inconsistent, has a unique solution, or has infinitely many solutions.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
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
      title: "A4.1 Linear Equations and Solution Sets",
      bodyMarkdown:
        "What this means:\nA linear equation has each unknown only to the first power and never multiplied by another unknown. The standard model is\n\n$$a_1x_1+\\cdots+a_nx_n=b.$$\n\nThe solution set is the collection of all vectors that satisfy the equation. One equation in two unknowns usually gives a line, while one equation in three unknowns gives a plane. Systems combine these equations, so the exam question is usually asking for an intersection.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "a_1x_1+\\cdots+a_nx_n=b",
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
      title: "A4.1 Linear Equation, Solution, and System",
      bodyMarkdown:
        "What this means:\nA solution of a linear equation or system is a complete assignment of all unknowns that makes every equation true. For $n$ unknowns, write solutions as vectors in $\\mathbb{R}^n$. A system is consistent if at least one solution exists and inconsistent if no solution exists.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x\\in\\mathbb{R}^n",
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
      title: "A4.1 Classifying Small Systems",
      bodyMarkdown:
        "What this means:\nFor small systems, always classify the solution set after solving. Two equations in two variables can represent parallel lines, intersecting lines, or the same line. In three variables, pairs of planes can have no intersection, a line of intersection, or the same plane.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\text{no solution}\\quad\\text{unique solution}\\quad\\text{infinitely many solutions}",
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
      title: "A4.2 Systems, Coefficient Matrices, and Augmented Matrices",
      bodyMarkdown:
        "What this means:\nA system of $m$ linear equations in $n$ variables can be stored as a coefficient matrix $A$, an unknown vector $x$, and a right-hand-side vector $b$:\n\n$$Ax=b.$$\n\nThe augmented matrix $(A\\mid b)$ records the coefficients and the right-hand side together. The vertical bar is a visual partition, not an extra matrix entry.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(A\\mid b)",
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
      title: "A4.2 Translating Between Systems and Matrices",
      bodyMarkdown:
        "What this means:\nMatrix notation is compact, but it hides variable names. When translating, keep a fixed variable order and include zero coefficients. Omitting a zero column changes the system.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\begin{pmatrix}1&0&2&4\\\\3&-1&0&5\\end{pmatrix}",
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
      title: "A4.3 Elementary Row Operations",
      bodyMarkdown:
        "What this means:\nThe legal elementary row operations are\n\n$$R_i\\leftrightarrow R_j,\\qquad R_i\\mapsto \\lambda R_i\\ (\\lambda\\neq0),\\qquad R_i\\mapsto R_i+\\lambda R_j.$$\n\nThey must be applied to entire rows, including the augmented column. Record each operation so the solution can be checked.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "R_i\\leftrightarrow R_j,\\quad R_i\\mapsto \\lambda R_i,\\quad R_i\\mapsto R_i+\\lambda R_j",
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
      title: "A4.3 Why Row Operations Preserve Solutions",
      bodyMarkdown:
        "What this means:\nElementary row operations preserve the solution set because each new equation is logically equivalent to the old collection of equations. Interchanging only changes order. Multiplying by a non-zero scalar does not change the equation. Adding a multiple of one equation to another can be reversed by adding the opposite multiple.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\text{old system}\\iff\\text{new system}",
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
      title: "A4.3 Row Operation Practice",
      bodyMarkdown:
        "What this means:\nMost A4 arithmetic errors happen during row operations. Work row by row and never update two dependent rows simultaneously unless you are certain each new row uses the old matrix. For exams, show the operation over the arrow and the resulting matrix underneath.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "R_2\\mapsto R_2+R_1",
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
      title: "A4.4 Pivots, Echelon Form, RREF, and Free Variables",
      bodyMarkdown:
        "What this means:\nA leading entry is the first non-zero entry in a non-zero row. Row-echelon form places zero rows at the bottom and moves leading entries strictly to the right as you move down. Reduced row-echelon form goes further: each leading entry is $1$ and is the only non-zero entry in its column. Non-leading variables are free variables.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\operatorname{REF}\\to\\operatorname{RREF}",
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
      title: "A4.4 Gaussian Elimination",
      bodyMarkdown:
        "What this means:\nGaussian elimination uses row swaps and row replacement operations to convert an augmented matrix into row-echelon form:\n\n$$(A\\mid b)\\sim(U\\mid y).$$\n\nThe pivot strategy is to choose a non-zero entry in the leftmost usable column, move it into pivot position if needed, then clear entries below it. Repeat on the submatrix down and to the right.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(A\\mid b)\\sim(U\\mid y)",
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
      title: "A4.4 Reducing to RREF",
      bodyMarkdown:
        "What this means:\nTo transform echelon form into reduced row-echelon form, work upward from the lowest non-zero row. Scale each pivot row so the pivot is $1$, then clear the entries above that pivot. RREF is especially useful because it displays leading variables directly in terms of free variables.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "RREF(A\\mid b)",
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
      title: "A4.4 Solving by Elimination, RREF, and Back-Substitution",
      bodyMarkdown:
        "What this means:\nAfter echelon form, solve from the bottom row upward. If a leading variable appears, solve for it. If a variable has no pivot column, assign it a parameter. If a row reads $0=\\alpha$ with $\\alpha\\neq0$, stop: the system is inconsistent.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x_1,x_2,\\ldots,x_n",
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
      title: "A4.5 Solubility from Echelon Form",
      bodyMarkdown:
        "What this means:\nRead consistency from the echelon form of the augmented matrix. If the augmented column is a leading column, the system has no solution. Otherwise, a pivot in every variable column gives a unique solution; at least one non-leading variable gives infinitely many solutions.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\text{right-hand column leading}\\iff\\text{no solution}",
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
      title: "A4.5 Diagnosing Unique, Infinite, and No-Solution Cases",
      bodyMarkdown:
        "What this means:\nA consistent system with free variables has infinitely many solutions. The number of parameters equals the number of non-leading variable columns. A consistent system with every variable column leading has exactly one solution.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\#\\text{parameters}=\\#\\text{non-leading variable columns}",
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
      title: "A4.6 Systems with Indeterminate Right-Hand Sides",
      bodyMarkdown:
        "What this means:\nWhen $b$ contains symbols, row-reduce the augmented matrix $(A\\mid b)$ exactly as usual. A zero row in the coefficient part produces a consistency condition on $b$. If the condition is satisfied, solve the remaining equations with the same pivot/free-variable logic.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "Ax=b",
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
      title: "A4.6 Solving Parameter Right-Hand-Side Systems",
      bodyMarkdown:
        "What this means:\nAfter finding consistency conditions, continue solving in terms of the remaining symbols. If the system is consistent but has a free variable, use a parameter for the free variable and write the full solution set.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "b_2-2b_1=0",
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
      title: "A4.7 General Solution Structure of $Ax=b$",
      bodyMarkdown:
        "What this means:\nHomogeneous systems always contain the zero solution. If $v$ and $w$ solve $Ax=0$, then $v+w$ and $\\lambda v$ also solve $Ax=0$. For a consistent non-homogeneous system, every solution has the form\n\n$$x=x_p+x_h,$$\n\nwhere $x_p$ is one particular solution of $Ax=b$ and $x_h$ solves $Ax=0$.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x=x_p+x_h",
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
      title: "A4.7 Writing General Solution Sets",
      bodyMarkdown:
        "What this means:\nWhen a system is consistent with free variables, separate one particular solution from the homogeneous directions:\n\n$$x=x_p+\\lambda_1v_1+\\cdots+\\lambda_kv_k.$$\n\nThis format makes the geometry visible: a point plus direction vectors.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x=x_p+\\lambda_1v_1+\\cdots+\\lambda_kv_k",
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
      title: "A4.8 Linear-System Applications",
      bodyMarkdown:
        "What this means:\nApplications in A4 all follow the same modelling pipeline: choose unknowns, translate constraints into linear equations, build $Ax=b$, solve or classify the system, then interpret the answer in the original context. Geometry, production mixtures, and input-output economics differ in story, not in algebra.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "Ax=b",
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
      title: "A4.8 Interpreting Application Solutions",
      bodyMarkdown:
        "What this means:\nSolving the equations is not the last step in an application. Interpret the values: hours cannot be negative, production can be impossible, and a free parameter may represent a family of feasible schedules. A mathematically consistent system can still give an unrealistic applied answer.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "x\\geq0",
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
      title: "A4.9 Maple-Style Matrix Reduction Workflow",
      bodyMarkdown:
        "What this means:\nThe Maple workflow mirrors the hand workflow. Load the linear algebra package, build matrices columnwise, augment with $<A\\mid b>$, use `GaussianElimination` for echelon form, and use `ReducedRowEchelonForm` or `BackwardSubstitute` to read solutions. Maple is useful for checking, but you still need to interpret pivots and consistency.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\texttt{GaussianElimination},\\quad\\texttt{ReducedRowEchelonForm}",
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
      title: "A4.P Chapter 4 Problem Strategy",
      bodyMarkdown:
        "What this means:\nChapter 4 problems mix translation, row operations, echelon classification, parameter systems, applications, and Maple checks. The reliable exam sequence is\n\n$$(A\\mid b)\\longrightarrow \\operatorname{REF}\\longrightarrow \\text{classify}\\longrightarrow \\text{solve or interpret}.$$\n\nAlways state whether the system is inconsistent, has a unique solution, or has infinitely many solutions.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(A\\mid b)\\to\\operatorname{REF}\\to\\operatorname{solution}",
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
      title: "Parametrise a one-equation solution set",
      promptMarkdown:
        "Goal: Express the solutions of $x-2y=1$ parametrically. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: linear equations, unknowns, coefficients, and solution sets.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Choose a free parameter, say $y=\\lambda$.",
        "Solve for the leading variable: $x=2\\lambda+1$.",
        "Write the solution vector as $\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "A free variable becomes a parameter; the final answer should describe every solution, not just one example.",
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
      title: "Test whether a vector is a solution",
      promptMarkdown:
        "Goal: Decide whether $\\begin{pmatrix}1\\\\2\\end{pmatrix}$ solves $3x-y=1$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: linear equation; solution; system of equations.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Substitute $x=1$ and $y=2$ into the left side.",
        "$3(1)-2=1$.",
        "The result equals the right side.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The vector is a solution. A system test repeats this substitution in every equation.",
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
      title: "Classify a dependent system",
      promptMarkdown:
        "Goal: Classify the system $x-2y=1$, $2x-4y=2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: classify and solve small systems; interpret solution sets.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The second equation is exactly twice the first.",
        "The two equations represent the same line.",
        "Let $y=\\lambda$, so $x=2\\lambda+1$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The system has infinitely many solutions: $\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}$.",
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
      title: "Build an augmented matrix",
      promptMarkdown:
        "Goal: Write the augmented matrix for $x+2y-z=3$, $2x-y+4z=5$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Read coefficients in the order $x,y,z$.",
        "The first row is $1,2,-1\\mid3$.",
        "The second row is $2,-1,4\\mid5$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The augmented matrix is $\\begin{pmatrix}1&2&-1&3\\\\2&-1&4&5\\end{pmatrix}$.",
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
      title: "Read equations from a matrix",
      promptMarkdown:
        "Goal: Read the system represented by $\\begin{pmatrix}1&0&2&4\\\\3&-1&0&5\\end{pmatrix}$ using variables $x_1,x_2,x_3$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: translate between systems and augmented matrices.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The first row gives $x_1+0x_2+2x_3=4$.",
        "The second row gives $3x_1-x_2+0x_3=5$.",
        "Keep zero coefficients in mind even if they are not written in the equation.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown: "The system is $x_1+2x_3=4$, $3x_1-x_2=5$.",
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
      title: "Apply one row operation",
      promptMarkdown:
        "Goal: Apply $R_2\\mapsto R_2-2R_1$ to $\\begin{pmatrix}1&2&3\\\\2&5&8\\end{pmatrix}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Keep row 1 unchanged: $(1,2,3)$.",
        "Compute row 2: $(2,5,8)-2(1,2,3)=(0,1,2)$.",
        "Write the new matrix.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The result is $\\begin{pmatrix}1&2&3\\\\0&1&2\\end{pmatrix}$.",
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
      title: "Justify an equivalent system",
      promptMarkdown:
        "Goal: Explain why replacing equation $E_2$ by $E_2-3E_1$ preserves the solution set. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: elementary row operations preserve the solution set of a linear system.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Any solution satisfying $E_1$ and $E_2$ also satisfies $E_2-3E_1$.",
        "Conversely, from $E_1$ and $E_2-3E_1$, recover $E_2$ by adding $3E_1$.",
        "Therefore both systems have exactly the same solutions.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The operation is reversible, so it is safe for solving a system.",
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
      title: "Avoid simultaneous-row mistakes",
      promptMarkdown:
        "Goal: Starting from $\\begin{pmatrix}1&2&5\\\\-1&-4&6\\end{pmatrix}$, apply $R_2\\mapsto R_2+R_1$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: apply row operations while preserving solution sets.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Row 1 stays $(1,2,5)$.",
        "Row 2 becomes $(-1,-4,6)+(1,2,5)=(0,-2,11)$.",
        "Only row 2 has changed.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The new matrix is $\\begin{pmatrix}1&2&5\\\\0&-2&11\\end{pmatrix}$.",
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
      title: "Identify pivot and free columns",
      promptMarkdown:
        "Goal: For $\\begin{pmatrix}1&2&0&3\\\\0&0&1&4\\\\0&0&0&0\\end{pmatrix}$, identify pivot columns in the coefficient part. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The first leading entry is in column 1.",
        "The second leading entry is in column 3.",
        "Column 2 has no leading entry.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown: "Columns 1 and 3 are pivot columns; variable $x_2$ is free.",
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
      title: "One elimination pass",
      promptMarkdown:
        "Goal: Reduce $\\begin{pmatrix}1&2&3\\\\2&3&3\\\\1&3&2\\end{pmatrix}$ to echelon form. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Gaussian elimination from an augmented matrix to row-echelon form.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use row 1 as the first pivot row.",
        "Apply $R_2\\mapsto R_2-2R_1$ and $R_3\\mapsto R_3-R_1$.",
        "This gives $\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&1&-1\\end{pmatrix}$.",
        "Apply $R_3\\mapsto R_3+R_2$ to get $\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&0&-4\\end{pmatrix}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown: "The echelon form is ready for back-substitution.",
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
      title: "Finish an RREF reduction",
      promptMarkdown:
        "Goal: Reduce $\\begin{pmatrix}1&2&3\\\\0&1&2\\end{pmatrix}$ to RREF. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: transformation to reduced row-echelon form.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The second-row pivot is already $1$.",
        "Clear above it with $R_1\\mapsto R_1-2R_2$.",
        "Row 1 becomes $(1,0,-1)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The RREF is $\\begin{pmatrix}1&0&-1\\\\0&1&2\\end{pmatrix}$.",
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
      title: "Back-substitute from echelon form",
      promptMarkdown:
        "Goal: Solve the echelon system represented by $\\begin{pmatrix}1&2&1&3\\\\0&-1&-1&-3\\\\0&0&1&-4\\end{pmatrix}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Bottom row gives $x_3=-4$.",
        "Second row gives $-x_2-x_3=-3$, so $x_2=7$.",
        "First row gives $x_1+2x_2+x_3=3$, so $x_1=-7$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown: "The unique solution is $(-7,7,-4)$.",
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
      title: "Classify by pivot columns",
      promptMarkdown:
        "Goal: Classify the system with echelon augmented matrix $\\begin{pmatrix}1&2&3\\\\0&0&1\\end{pmatrix}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The coefficient part has two variable columns.",
        "The second row is $0x_1+0x_2=1$.",
        "The augmented column is leading.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown: "The system is inconsistent and has no solution.",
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
      title: "Count parameters",
      promptMarkdown:
        "Goal: How many parameters are needed for $\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: diagnose consistency from echelon form.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "There are three variable columns.",
        "Columns 1 and 2 are leading columns.",
        "Column 3 is non-leading.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown: "The solution set has one free parameter.",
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
      title: "Find a consistency condition",
      promptMarkdown:
        "Goal: For $2x+3y=b_1$, $4x+6y=b_2$, find the condition on $b_1,b_2$ for consistency. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: parameter-dependent right-hand sides and consistency conditions.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $R_2\\mapsto R_2-2R_1$.",
        "The second row becomes $0x+0y=b_2-2b_1$.",
        "For consistency, the right side must be $0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown: "The condition is $b_2=2b_1$.",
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
      title: "Solve after the condition holds",
      promptMarkdown:
        "Goal: Assume $b_2=2b_1$ for $2x+3y=b_1$, $4x+6y=b_2$. Write the solution set. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: find conditions on b for solvability.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $y=\\lambda$.",
        "The first equation gives $2x+3\\lambda=b_1$.",
        "So $x=\\frac{b_1}{2}-\\frac{3}{2}\\lambda$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The solutions are $\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}b_1/2\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}-3/2\\\\1\\end{pmatrix}$.",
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
      title: "Prove the difference property",
      promptMarkdown:
        "Goal: If $v$ and $w$ both solve $Ax=b$, show that $v-w$ solves $Ax=0$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Since $Av=b$ and $Aw=b$.",
        "Subtract: $A(v-w)=Av-Aw$.",
        "This equals $b-b=0$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown: "So $v-w$ is a homogeneous solution.",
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
      title: "Separate particular and homogeneous parts",
      promptMarkdown:
        "Goal: Write $x_1=2-3t$, $x_2=t$ in vector form. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: express general solution sets and relate Ax = b to Ax = 0.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Set $t=0$ to get one particular solution $\\begin{pmatrix}2\\\\0\\end{pmatrix}$.",
        "Collect the coefficient of $t$ as $\\begin{pmatrix}-3\\\\1\\end{pmatrix}$.",
        "Use $t$ as the free parameter.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The solution set is $x=\\begin{pmatrix}2\\\\0\\end{pmatrix}+t\\begin{pmatrix}-3\\\\1\\end{pmatrix}$.",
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
      title: "Model a mixture problem",
      promptMarkdown:
        "Goal: A plant makes product A using $2$ units of raw material and product B using $5$ units. It must use $19$ units and make $7$ products. Set up the linear system. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: geometry, chemical engineering mixture/balance problems, and economics/input-output problems.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $x$ be units of A and $y$ be units of B.",
        "Total products: $x+y=7$.",
        "Raw material: $2x+5y=19$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown: "The application model is $x+y=7$, $2x+5y=19$.",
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
      title: "Solve and interpret a production model",
      promptMarkdown:
        "Goal: Solve $x+y=7$, $2x+5y=19$ and interpret. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: model real scenarios as linear systems and interpret solution parameters.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "From $x=7-y$.",
        "Substitute: $2(7-y)+5y=19$.",
        "Then $14+3y=19$, so $y=5/3$ and $x=16/3$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The solution is positive, so it is feasible if fractional production amounts are allowed.",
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
      title: "Choose the right Maple command",
      promptMarkdown:
        "Goal: Which Maple command gives the reduced row-echelon form after an echelon reduction? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple commands for augmented matrices, row reduction, and solving systems.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use `GaussianElimination(A)` to produce echelon form.",
        "The previous output is referenced by `%`.",
        "Apply `ReducedRowEchelonForm(%)`.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "`ReducedRowEchelonForm(%)` is the Maple-style command for the RREF check.",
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
      title: "Run the A4 checklist",
      promptMarkdown:
        "Goal: List the decision points after reducing an augmented matrix to echelon form. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple.",
        "Write the formal anchor before calculating: $Ax=b$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Check whether the augmented column is leading.",
        "If not, check whether every variable column is leading.",
        "Assign parameters to non-leading variables if needed.",
        "Back-substitute or read from RREF.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Declaring no solution before checking the final row condition."
      ],
      conclusionMarkdown:
        "The checklist prevents the common error of solving before checking consistency.",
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
        "A4.1-T: Type a parametric vector form for the solution set of $x-2y=1$.",
      promptLatex: "x-2y=1",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Let $y=\\lambda$, then $x=2\\lambda+1$.",
      solutionLatex:
        "\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "definition",
        "A4.1-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.1-T: How many solutions does the inconsistent system $x+y=3$, $x+y=5$ have?",
      promptLatex: "x+y=3,\\quad x+y=5",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The two equations are parallel lines with different right-hand sides.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "definition",
        "A4.1-T",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.1-T: Choose the correct geometric classification.",
      promptLatex: "\\text{line intersections}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001003-a",
          label: "A",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give a unique solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001003-b",
          label: "B",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give infinitely many solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000001003-c",
          label: "C",
          bodyMarkdown: "Two identical equations in $\\mathbb{R}^2$ give no solutions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001003-a"]
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "A unique solution corresponds to one intersection point.",
      solutionLatex: "\\text{unique solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "definition",
        "A4.1-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.1-T: Fill the conclusion after subtracting twice the first equation from the second.",
      promptLatex: "2x_1-3x_2+x_3=20,\\quad 4x_1-6x_2+2x_3=34",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010111",
            promptMarkdown: "New second equation.",
            acceptedLatex: ["0=-6", "0x_1+0x_2+0x_3=-6"],
            hintMarkdown: "Subtract $2$ times the first equation from the second."
          },
          {
            id: "00000012-0000-4000-8000-000000010112",
            promptMarkdown: "System classification.",
            acceptedLatex: ["\\text{no solution}", "\\text{inconsistent}"],
            hintMarkdown: "A false equation means no vector satisfies both equations."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "A contradiction in the reduced system proves inconsistency.",
      solutionLatex: "0=-6\\Rightarrow\\text{no solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "definition",
        "A4.1-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A4.1-T: Solve $x+y=3$, $x-y=1$.",
      promptLatex: "x+y=3,\\quad x-y=1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(2,1)", "\\begin{pmatrix}2\\\\1\\end{pmatrix}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Adding equations gives $2x=4$, so $x=2$ and then $y=1$.",
      solutionLatex: "\\begin{pmatrix}2\\\\1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "definition",
        "A4.1-T",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.1-D: Type a parametric vector form for the solution set of $x-2y=1$.",
      promptLatex: "x-2y=1",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Let $y=\\lambda$, then $x=2\\lambda+1$.",
      solutionLatex:
        "\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "definition",
        "A4.1-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.1-D: How many solutions does the inconsistent system $x+y=3$, $x+y=5$ have?",
      promptLatex: "x+y=3,\\quad x+y=5",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The two equations are parallel lines with different right-hand sides.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "definition",
        "A4.1-D",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.1-D: Choose the correct geometric classification.",
      promptLatex: "\\text{line intersections}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001013-a",
          label: "A",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give a unique solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001013-b",
          label: "B",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give infinitely many solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000001013-c",
          label: "C",
          bodyMarkdown: "Two identical equations in $\\mathbb{R}^2$ give no solutions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001013-a"]
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "A unique solution corresponds to one intersection point.",
      solutionLatex: "\\text{unique solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "definition",
        "A4.1-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.1-D: Fill the conclusion after subtracting twice the first equation from the second.",
      promptLatex: "2x_1-3x_2+x_3=20,\\quad 4x_1-6x_2+2x_3=34",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010211",
            promptMarkdown: "New second equation.",
            acceptedLatex: ["0=-6", "0x_1+0x_2+0x_3=-6"],
            hintMarkdown: "Subtract $2$ times the first equation from the second."
          },
          {
            id: "00000012-0000-4000-8000-000000010212",
            promptMarkdown: "System classification.",
            acceptedLatex: ["\\text{no solution}", "\\text{inconsistent}"],
            hintMarkdown: "A false equation means no vector satisfies both equations."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "A contradiction in the reduced system proves inconsistency.",
      solutionLatex: "0=-6\\Rightarrow\\text{no solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "definition",
        "A4.1-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A4.1-D: Solve $x+y=3$, $x-y=1$.",
      promptLatex: "x+y=3,\\quad x-y=1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(2,1)", "\\begin{pmatrix}2\\\\1\\end{pmatrix}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Adding equations gives $2x=4$, so $x=2$ and then $y=1$.",
      solutionLatex: "\\begin{pmatrix}2\\\\1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "definition",
        "A4.1-D",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.1-C: Type a parametric vector form for the solution set of $x-2y=1$.",
      promptLatex: "x-2y=1",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Let $y=\\lambda$, then $x=2\\lambda+1$.",
      solutionLatex:
        "\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "computation",
        "A4.1-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.1-C: How many solutions does the inconsistent system $x+y=3$, $x+y=5$ have?",
      promptLatex: "x+y=3,\\quad x+y=5",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The two equations are parallel lines with different right-hand sides.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "computation",
        "A4.1-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.1-C: Choose the correct geometric classification.",
      promptLatex: "\\text{line intersections}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001023-a",
          label: "A",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give a unique solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001023-b",
          label: "B",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give infinitely many solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000001023-c",
          label: "C",
          bodyMarkdown: "Two identical equations in $\\mathbb{R}^2$ give no solutions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001023-a"]
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "A unique solution corresponds to one intersection point.",
      solutionLatex: "\\text{unique solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "computation",
        "A4.1-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.1-C: Fill the conclusion after subtracting twice the first equation from the second.",
      promptLatex: "2x_1-3x_2+x_3=20,\\quad 4x_1-6x_2+2x_3=34",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010311",
            promptMarkdown: "New second equation.",
            acceptedLatex: ["0=-6", "0x_1+0x_2+0x_3=-6"],
            hintMarkdown: "Subtract $2$ times the first equation from the second."
          },
          {
            id: "00000012-0000-4000-8000-000000010312",
            promptMarkdown: "System classification.",
            acceptedLatex: ["\\text{no solution}", "\\text{inconsistent}"],
            hintMarkdown: "A false equation means no vector satisfies both equations."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "A contradiction in the reduced system proves inconsistency.",
      solutionLatex: "0=-6\\Rightarrow\\text{no solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "computation",
        "A4.1-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A4.1-C: Solve $x+y=3$, $x-y=1$.",
      promptLatex: "x+y=3,\\quad x-y=1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(2,1)", "\\begin{pmatrix}2\\\\1\\end{pmatrix}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.1 Introduction to linear equations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Adding equations gives $2x=4$, so $x=2$ and then $y=1$.",
      solutionLatex: "\\begin{pmatrix}2\\\\1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      tags: [
        "A4",
        "A4.1",
        "computation",
        "A4.1-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A4.2-D: Enter the augmented matrix for $x+2y-z=3$, $2x-y+4z=5$.",
      promptLatex: "x+2y-z=3,\\quad 2x-y+4z=5",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, -1, 3],
          [2, -1, 4, 5]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.2 Systems and matrix notation: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Use columns $x,y,z$ and put the right-hand side in the last column.",
      solutionLatex: "\\begin{pmatrix}1&2&-1&3\\\\2&-1&4&5\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      tags: [
        "A4",
        "A4.2",
        "definition",
        "A4.2-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.2-D: Type the matrix equation form of a linear system with coefficient matrix $A$.",
      promptLatex: "A,\\ x,\\ b",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.2 Systems and matrix notation: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "$A$ stores coefficients, $x$ stores unknowns, and $b$ stores right-hand sides.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      tags: [
        "A4",
        "A4.2",
        "definition",
        "A4.2-D",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.2-D: Choose the correct matrix-notation rule.",
      promptLatex: "(A\\mid b)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001033-a",
          label: "A",
          bodyMarkdown: "Zero coefficients must still be represented in the matrix."
        },
        {
          id: "00000007-0000-4000-8000-000000001033-b",
          label: "B",
          bodyMarkdown: "Zero coefficients can be omitted from a matrix row."
        },
        {
          id: "00000007-0000-4000-8000-000000001033-c",
          label: "C",
          bodyMarkdown: "The augmented column is another unknown variable."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001033-a"]
      },
      hints: [
        "Use the A4 method from A4.2 Systems and matrix notation: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Keeping zero entries preserves the variable-column order.",
      solutionLatex: "0\\text{ coefficients stay in place}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      tags: [
        "A4",
        "A4.2",
        "definition",
        "A4.2-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.2-D: If a coefficient matrix has 4 columns, how many unknowns are in the system?",
      promptLatex: "A\\in\\mathbb{R}^{3\\times4}",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.2 Systems and matrix notation: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Each coefficient column corresponds to one unknown.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      tags: [
        "A4",
        "A4.2",
        "definition",
        "A4.2-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A4.2-D: Enter only the coefficient matrix from the shown augmented matrix.",
      promptLatex: "\\begin{pmatrix}1&0&2&4\\\\3&-1&0&5\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [1, 0, 2],
          [3, -1, 0]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.2 Systems and matrix notation: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The last column is the right-hand side, not part of $A$.",
      solutionLatex: "\\begin{pmatrix}1&0&2\\\\3&-1&0\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      tags: [
        "A4",
        "A4.2",
        "definition",
        "A4.2-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A4.2-C: Enter the augmented matrix for $x+2y-z=3$, $2x-y+4z=5$.",
      promptLatex: "x+2y-z=3,\\quad 2x-y+4z=5",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, -1, 3],
          [2, -1, 4, 5]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.2 Systems and matrix notation: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Use columns $x,y,z$ and put the right-hand side in the last column.",
      solutionLatex: "\\begin{pmatrix}1&2&-1&3\\\\2&-1&4&5\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      tags: [
        "A4",
        "A4.2",
        "computation",
        "A4.2-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.2-C: Type the matrix equation form of a linear system with coefficient matrix $A$.",
      promptLatex: "A,\\ x,\\ b",
      validation: {
        kind: "latex",
        acceptedLatex: ["Ax=b"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.2 Systems and matrix notation: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "$A$ stores coefficients, $x$ stores unknowns, and $b$ stores right-hand sides.",
      solutionLatex: "Ax=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      tags: [
        "A4",
        "A4.2",
        "computation",
        "A4.2-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.2-C: Choose the correct matrix-notation rule.",
      promptLatex: "(A\\mid b)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001043-a",
          label: "A",
          bodyMarkdown: "Zero coefficients must still be represented in the matrix."
        },
        {
          id: "00000007-0000-4000-8000-000000001043-b",
          label: "B",
          bodyMarkdown: "Zero coefficients can be omitted from a matrix row."
        },
        {
          id: "00000007-0000-4000-8000-000000001043-c",
          label: "C",
          bodyMarkdown: "The augmented column is another unknown variable."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001043-a"]
      },
      hints: [
        "Use the A4 method from A4.2 Systems and matrix notation: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Keeping zero entries preserves the variable-column order.",
      solutionLatex: "0\\text{ coefficients stay in place}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      tags: [
        "A4",
        "A4.2",
        "computation",
        "A4.2-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.2-C: If a coefficient matrix has 4 columns, how many unknowns are in the system?",
      promptLatex: "A\\in\\mathbb{R}^{3\\times4}",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.2 Systems and matrix notation: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Each coefficient column corresponds to one unknown.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      tags: [
        "A4",
        "A4.2",
        "computation",
        "A4.2-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.2-C: Enter only the coefficient matrix from the shown augmented matrix.",
      promptLatex: "\\begin{pmatrix}1&0&2&4\\\\3&-1&0&5\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [1, 0, 2],
          [3, -1, 0]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.2 Systems and matrix notation: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The last column is the right-hand side, not part of $A$.",
      solutionLatex: "\\begin{pmatrix}1&0&2\\\\3&-1&0\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      tags: [
        "A4",
        "A4.2",
        "computation",
        "A4.2-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A4.3-D: Apply $R_2\\mapsto R_2-2R_1$ and enter the resulting matrix.",
      promptLatex:
        "\\begin{pmatrix}1&2&3\\\\2&5&8\\end{pmatrix},\\quad R_2\\mapsto R_2-2R_1",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, 3],
          [0, 1, 2]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Row 2 becomes $(2,5,8)-2(1,2,3)=(0,1,2)$.",
      solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&1&2\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      tags: [
        "A4",
        "A4.3",
        "definition",
        "A4.3-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.3-D: Type the row operation that subtracts twice row 1 from row 2.",
      promptLatex: "R_2\\mapsto R_2-2R_1",
      validation: {
        kind: "latex",
        acceptedLatex: ["R_2\\mapsto R_2-2R_1", "R_2=R_2-2R_1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The target row is written first, then the replacement rule.",
      solutionLatex: "R_2\\mapsto R_2-2R_1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      tags: [
        "A4",
        "A4.3",
        "definition",
        "A4.3-D",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.3-D: Choose why this row operation is valid.",
      promptLatex: "R_i\\mapsto R_i+\\lambda R_j",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001053-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another is reversible by adding the opposite multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001053-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another changes the solution set."
        },
        {
          id: "00000007-0000-4000-8000-000000001053-c",
          label: "C",
          bodyMarkdown: "Row operations may be applied only to the coefficient columns."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001053-a"]
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Reversibility is the reason the solution set is preserved.",
      solutionLatex: "R_i\\mapsto R_i-\\lambda R_j",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      tags: [
        "A4",
        "A4.3",
        "definition",
        "A4.3-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.3-D: Fill the reversible-equivalence argument for replacing $E_2$ by $E_2+\\lambda E_1$.",
      promptLatex: "E_2\\mapsto E_2+\\lambda E_1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010631",
            promptMarkdown: "Forward replacement.",
            acceptedLatex: ["E_2+\\lambda E_1"],
            hintMarkdown: "Write the new second equation."
          },
          {
            id: "00000012-0000-4000-8000-000000010632",
            promptMarkdown: "Recovered old equation.",
            acceptedLatex: ["E_2", "E_2+\\lambda E_1-\\lambda E_1"],
            hintMarkdown: "Subtract $\\lambda E_1$ to recover the old equation."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The old and new systems imply each other, so they have the same solution set.",
      solutionLatex: "E_2=(E_2+\\lambda E_1)-\\lambda E_1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      tags: [
        "A4",
        "A4.3",
        "definition",
        "A4.3-D",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.3-D: Apply $R_2\\mapsto \\frac15R_2$ and enter the resulting matrix.",
      promptLatex:
        "\\begin{pmatrix}1&2&3\\\\0&5&5\\end{pmatrix},\\quad R_2\\mapsto \\frac{1}{5}R_2",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, 3],
          [0, 1, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Multiplying a row by a non-zero scalar preserves the solution set.",
      solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&1&1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      tags: [
        "A4",
        "A4.3",
        "definition",
        "A4.3-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A4.3-H: Apply $R_2\\mapsto R_2-2R_1$ and enter the resulting matrix.",
      promptLatex:
        "\\begin{pmatrix}1&2&3\\\\2&5&8\\end{pmatrix},\\quad R_2\\mapsto R_2-2R_1",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, 3],
          [0, 1, 2]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Row 2 becomes $(2,5,8)-2(1,2,3)=(0,1,2)$.",
      solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&1&2\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      tags: ["A4", "A4.3", "theorem", "A4.3-H", "exam-style", "authored-a4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.3-H: Type the row operation that subtracts twice row 1 from row 2.",
      promptLatex: "R_2\\mapsto R_2-2R_1",
      validation: {
        kind: "latex",
        acceptedLatex: ["R_2\\mapsto R_2-2R_1", "R_2=R_2-2R_1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The target row is written first, then the replacement rule.",
      solutionLatex: "R_2\\mapsto R_2-2R_1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      tags: ["A4", "A4.3", "theorem", "A4.3-H", "exam-style", "authored-a4-practice"],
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
      promptMarkdown: "A4.3-H: Choose why this row operation is valid.",
      promptLatex: "R_i\\mapsto R_i+\\lambda R_j",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001063-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another is reversible by adding the opposite multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001063-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another changes the solution set."
        },
        {
          id: "00000007-0000-4000-8000-000000001063-c",
          label: "C",
          bodyMarkdown: "Row operations may be applied only to the coefficient columns."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001063-a"]
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Reversibility is the reason the solution set is preserved.",
      solutionLatex: "R_i\\mapsto R_i-\\lambda R_j",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      tags: ["A4", "A4.3", "theorem", "A4.3-H", "exam-style", "authored-a4-practice"],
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
        "A4.3-H: Fill the reversible-equivalence argument for replacing $E_2$ by $E_2+\\lambda E_1$.",
      promptLatex: "E_2\\mapsto E_2+\\lambda E_1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010731",
            promptMarkdown: "Forward replacement.",
            acceptedLatex: ["E_2+\\lambda E_1"],
            hintMarkdown: "Write the new second equation."
          },
          {
            id: "00000012-0000-4000-8000-000000010732",
            promptMarkdown: "Recovered old equation.",
            acceptedLatex: ["E_2", "E_2+\\lambda E_1-\\lambda E_1"],
            hintMarkdown: "Subtract $\\lambda E_1$ to recover the old equation."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The old and new systems imply each other, so they have the same solution set.",
      solutionLatex: "E_2=(E_2+\\lambda E_1)-\\lambda E_1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      tags: ["A4", "A4.3", "theorem", "A4.3-H", "exam-style", "authored-a4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A4.3-H: Apply $R_2\\mapsto \\frac15R_2$ and enter the resulting matrix.",
      promptLatex:
        "\\begin{pmatrix}1&2&3\\\\0&5&5\\end{pmatrix},\\quad R_2\\mapsto \\frac{1}{5}R_2",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, 3],
          [0, 1, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Multiplying a row by a non-zero scalar preserves the solution set.",
      solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&1&1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      tags: ["A4", "A4.3", "theorem", "A4.3-H", "exam-style", "authored-a4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A4.3-C: Apply $R_2\\mapsto R_2-2R_1$ and enter the resulting matrix.",
      promptLatex:
        "\\begin{pmatrix}1&2&3\\\\2&5&8\\end{pmatrix},\\quad R_2\\mapsto R_2-2R_1",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, 3],
          [0, 1, 2]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Row 2 becomes $(2,5,8)-2(1,2,3)=(0,1,2)$.",
      solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&1&2\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      tags: [
        "A4",
        "A4.3",
        "computation",
        "A4.3-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.3-C: Type the row operation that subtracts twice row 1 from row 2.",
      promptLatex: "R_2\\mapsto R_2-2R_1",
      validation: {
        kind: "latex",
        acceptedLatex: ["R_2\\mapsto R_2-2R_1", "R_2=R_2-2R_1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The target row is written first, then the replacement rule.",
      solutionLatex: "R_2\\mapsto R_2-2R_1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      tags: [
        "A4",
        "A4.3",
        "computation",
        "A4.3-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.3-C: Choose why this row operation is valid.",
      promptLatex: "R_i\\mapsto R_i+\\lambda R_j",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001073-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another is reversible by adding the opposite multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001073-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another changes the solution set."
        },
        {
          id: "00000007-0000-4000-8000-000000001073-c",
          label: "C",
          bodyMarkdown: "Row operations may be applied only to the coefficient columns."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001073-a"]
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Reversibility is the reason the solution set is preserved.",
      solutionLatex: "R_i\\mapsto R_i-\\lambda R_j",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      tags: [
        "A4",
        "A4.3",
        "computation",
        "A4.3-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.3-C: Fill the reversible-equivalence argument for replacing $E_2$ by $E_2+\\lambda E_1$.",
      promptLatex: "E_2\\mapsto E_2+\\lambda E_1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010831",
            promptMarkdown: "Forward replacement.",
            acceptedLatex: ["E_2+\\lambda E_1"],
            hintMarkdown: "Write the new second equation."
          },
          {
            id: "00000012-0000-4000-8000-000000010832",
            promptMarkdown: "Recovered old equation.",
            acceptedLatex: ["E_2", "E_2+\\lambda E_1-\\lambda E_1"],
            hintMarkdown: "Subtract $\\lambda E_1$ to recover the old equation."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The old and new systems imply each other, so they have the same solution set.",
      solutionLatex: "E_2=(E_2+\\lambda E_1)-\\lambda E_1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      tags: [
        "A4",
        "A4.3",
        "computation",
        "A4.3-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A4.3-C: Apply $R_2\\mapsto \\frac15R_2$ and enter the resulting matrix.",
      promptLatex:
        "\\begin{pmatrix}1&2&3\\\\0&5&5\\end{pmatrix},\\quad R_2\\mapsto \\frac{1}{5}R_2",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, 3],
          [0, 1, 1]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.3 Elementary row operations: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Multiplying a row by a non-zero scalar preserves the solution set.",
      solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&1&1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      tags: [
        "A4",
        "A4.3",
        "computation",
        "A4.3-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A4.4-D: Enter the echelon form obtained by $R_2\\mapsto R_2-2R_1$, $R_3\\mapsto R_3-R_1$, then $R_3\\mapsto R_3+R_2$.",
      promptLatex: "\\begin{pmatrix}1&2&3\\\\2&3&3\\\\1&3&2\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, 3],
          [0, -1, -3],
          [0, 0, -4]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The pivots move to the right as the rows go downward.",
      solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&0&-4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "definition",
        "A4.4-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.4-D: Solve the displayed echelon system by back-substitution.",
      promptLatex: "\\begin{pmatrix}1&2&1&3\\\\0&-1&-1&-3\\\\0&0&1&-4\\end{pmatrix}",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-7,7,-4)", "\\begin{pmatrix}-7\\\\7\\\\-4\\end{pmatrix}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Read $x_3=-4$, then $x_2=7$, then $x_1=-7$.",
      solutionLatex: "\\begin{pmatrix}-7\\\\7\\\\-4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "definition",
        "A4.4-D",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.4-D: Choose the correct RREF condition.",
      promptLatex: "\\operatorname{RREF}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001083-a",
          label: "A",
          bodyMarkdown:
            "In RREF every leading entry is 1 and is the only non-zero entry in its column."
        },
        {
          id: "00000007-0000-4000-8000-000000001083-b",
          label: "B",
          bodyMarkdown: "In RREF leading entries may be any non-zero number."
        },
        {
          id: "00000007-0000-4000-8000-000000001083-c",
          label: "C",
          bodyMarkdown:
            "In row-echelon form all entries above every pivot must be zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001083-a"]
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "RREF adds the isolated-pivot conditions to row-echelon form.",
      solutionLatex: "\\text{pivots are isolated 1s}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "definition",
        "A4.4-D",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.4-D: Fill the first two Gaussian elimination decisions.",
      promptLatex: "\\text{Gaussian elimination}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010941",
            promptMarkdown: "First object chosen by the algorithm.",
            acceptedLatex: ["\\text{pivot column}", "C_1"],
            hintMarkdown:
              "Start from the left and choose the first column that is not all zero."
          },
          {
            id: "00000012-0000-4000-8000-000000010942",
            promptMarkdown: "Main operation after choosing a pivot.",
            acceptedLatex: [
              "\\text{clear below the pivot}",
              "R_i\\mapsto R_i+\\lambda R_p"
            ],
            hintMarkdown: "Use row replacements to make entries below the pivot zero."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Repeat the pivot-and-clear process on the lower-right submatrix.",
      solutionLatex: "\\text{choose pivot}\\to\\text{clear below}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "definition",
        "A4.4-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.4-D: How many free variables are in the displayed augmented matrix with three variables?",
      promptLatex: "\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Columns 1 and 2 are leading; column 3 is non-leading.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "definition",
        "A4.4-D",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A4.4-T: Enter the echelon form obtained by $R_2\\mapsto R_2-2R_1$, $R_3\\mapsto R_3-R_1$, then $R_3\\mapsto R_3+R_2$.",
      promptLatex: "\\begin{pmatrix}1&2&3\\\\2&3&3\\\\1&3&2\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, 3],
          [0, -1, -3],
          [0, 0, -4]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The pivots move to the right as the rows go downward.",
      solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&0&-4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.4-T: Solve the displayed echelon system by back-substitution.",
      promptLatex: "\\begin{pmatrix}1&2&1&3\\\\0&-1&-1&-3\\\\0&0&1&-4\\end{pmatrix}",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-7,7,-4)", "\\begin{pmatrix}-7\\\\7\\\\-4\\end{pmatrix}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Read $x_3=-4$, then $x_2=7$, then $x_1=-7$.",
      solutionLatex: "\\begin{pmatrix}-7\\\\7\\\\-4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-T",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.4-T: Choose the correct RREF condition.",
      promptLatex: "\\operatorname{RREF}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001093-a",
          label: "A",
          bodyMarkdown:
            "In RREF every leading entry is 1 and is the only non-zero entry in its column."
        },
        {
          id: "00000007-0000-4000-8000-000000001093-b",
          label: "B",
          bodyMarkdown: "In RREF leading entries may be any non-zero number."
        },
        {
          id: "00000007-0000-4000-8000-000000001093-c",
          label: "C",
          bodyMarkdown:
            "In row-echelon form all entries above every pivot must be zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001093-a"]
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "RREF adds the isolated-pivot conditions to row-echelon form.",
      solutionLatex: "\\text{pivots are isolated 1s}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-T",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.4-T: Fill the first two Gaussian elimination decisions.",
      promptLatex: "\\text{Gaussian elimination}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011041",
            promptMarkdown: "First object chosen by the algorithm.",
            acceptedLatex: ["\\text{pivot column}", "C_1"],
            hintMarkdown:
              "Start from the left and choose the first column that is not all zero."
          },
          {
            id: "00000012-0000-4000-8000-000000011042",
            promptMarkdown: "Main operation after choosing a pivot.",
            acceptedLatex: [
              "\\text{clear below the pivot}",
              "R_i\\mapsto R_i+\\lambda R_p"
            ],
            hintMarkdown: "Use row replacements to make entries below the pivot zero."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Repeat the pivot-and-clear process on the lower-right submatrix.",
      solutionLatex: "\\text{choose pivot}\\to\\text{clear below}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.4-T: How many free variables are in the displayed augmented matrix with three variables?",
      promptLatex: "\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Columns 1 and 2 are leading; column 3 is non-leading.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A4.4-T: Enter the echelon form obtained by $R_2\\mapsto R_2-2R_1$, $R_3\\mapsto R_3-R_1$, then $R_3\\mapsto R_3+R_2$.",
      promptLatex: "\\begin{pmatrix}1&2&3\\\\2&3&3\\\\1&3&2\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, 3],
          [0, -1, -3],
          [0, 0, -4]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The pivots move to the right as the rows go downward.",
      solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&0&-4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.4-T: Solve the displayed echelon system by back-substitution.",
      promptLatex: "\\begin{pmatrix}1&2&1&3\\\\0&-1&-1&-3\\\\0&0&1&-4\\end{pmatrix}",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-7,7,-4)", "\\begin{pmatrix}-7\\\\7\\\\-4\\end{pmatrix}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Read $x_3=-4$, then $x_2=7$, then $x_1=-7$.",
      solutionLatex: "\\begin{pmatrix}-7\\\\7\\\\-4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-T",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.4-T: Choose the correct RREF condition.",
      promptLatex: "\\operatorname{RREF}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001103-a",
          label: "A",
          bodyMarkdown:
            "In RREF every leading entry is 1 and is the only non-zero entry in its column."
        },
        {
          id: "00000007-0000-4000-8000-000000001103-b",
          label: "B",
          bodyMarkdown: "In RREF leading entries may be any non-zero number."
        },
        {
          id: "00000007-0000-4000-8000-000000001103-c",
          label: "C",
          bodyMarkdown:
            "In row-echelon form all entries above every pivot must be zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001103-a"]
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "RREF adds the isolated-pivot conditions to row-echelon form.",
      solutionLatex: "\\text{pivots are isolated 1s}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-T",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.4-T: Fill the first two Gaussian elimination decisions.",
      promptLatex: "\\text{Gaussian elimination}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011141",
            promptMarkdown: "First object chosen by the algorithm.",
            acceptedLatex: ["\\text{pivot column}", "C_1"],
            hintMarkdown:
              "Start from the left and choose the first column that is not all zero."
          },
          {
            id: "00000012-0000-4000-8000-000000011142",
            promptMarkdown: "Main operation after choosing a pivot.",
            acceptedLatex: [
              "\\text{clear below the pivot}",
              "R_i\\mapsto R_i+\\lambda R_p"
            ],
            hintMarkdown: "Use row replacements to make entries below the pivot zero."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Repeat the pivot-and-clear process on the lower-right submatrix.",
      solutionLatex: "\\text{choose pivot}\\to\\text{clear below}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.4-T: How many free variables are in the displayed augmented matrix with three variables?",
      promptLatex: "\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Columns 1 and 2 are leading; column 3 is non-leading.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown:
        "A4.4-C: Enter the echelon form obtained by $R_2\\mapsto R_2-2R_1$, $R_3\\mapsto R_3-R_1$, then $R_3\\mapsto R_3+R_2$.",
      promptLatex: "\\begin{pmatrix}1&2&3\\\\2&3&3\\\\1&3&2\\end{pmatrix}",
      validation: {
        kind: "matrix",
        expected: [
          [1, 2, 3],
          [0, -1, -3],
          [0, 0, -4]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The pivots move to the right as the rows go downward.",
      solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&0&-4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.4-C: Solve the displayed echelon system by back-substitution.",
      promptLatex: "\\begin{pmatrix}1&2&1&3\\\\0&-1&-1&-3\\\\0&0&1&-4\\end{pmatrix}",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-7,7,-4)", "\\begin{pmatrix}-7\\\\7\\\\-4\\end{pmatrix}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Read $x_3=-4$, then $x_2=7$, then $x_1=-7$.",
      solutionLatex: "\\begin{pmatrix}-7\\\\7\\\\-4\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.4-C: Choose the correct RREF condition.",
      promptLatex: "\\operatorname{RREF}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001113-a",
          label: "A",
          bodyMarkdown:
            "In RREF every leading entry is 1 and is the only non-zero entry in its column."
        },
        {
          id: "00000007-0000-4000-8000-000000001113-b",
          label: "B",
          bodyMarkdown: "In RREF leading entries may be any non-zero number."
        },
        {
          id: "00000007-0000-4000-8000-000000001113-c",
          label: "C",
          bodyMarkdown:
            "In row-echelon form all entries above every pivot must be zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001113-a"]
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "RREF adds the isolated-pivot conditions to row-echelon form.",
      solutionLatex: "\\text{pivots are isolated 1s}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.4-C: Fill the first two Gaussian elimination decisions.",
      promptLatex: "\\text{Gaussian elimination}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011241",
            promptMarkdown: "First object chosen by the algorithm.",
            acceptedLatex: ["\\text{pivot column}", "C_1"],
            hintMarkdown:
              "Start from the left and choose the first column that is not all zero."
          },
          {
            id: "00000012-0000-4000-8000-000000011242",
            promptMarkdown: "Main operation after choosing a pivot.",
            acceptedLatex: [
              "\\text{clear below the pivot}",
              "R_i\\mapsto R_i+\\lambda R_p"
            ],
            hintMarkdown: "Use row replacements to make entries below the pivot zero."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Repeat the pivot-and-clear process on the lower-right submatrix.",
      solutionLatex: "\\text{choose pivot}\\to\\text{clear below}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.4-C: How many free variables are in the displayed augmented matrix with three variables?",
      promptLatex: "\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.4 Solving systems: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Columns 1 and 2 are leading; column 3 is non-leading.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      tags: [
        "A4",
        "A4.4",
        "computation",
        "A4.4-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.5-H: Type the contradiction or classification shown by the second row.",
      promptLatex: "\\begin{pmatrix}1&2&3\\\\0&0&1\\end{pmatrix}",
      validation: {
        kind: "latex",
        acceptedLatex: ["0=1", "\\text{no solution}", "\\text{inconsistent}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.5 Solubility from row-echelon form: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The augmented column is leading, so the system has no solution.",
      solutionLatex: "0=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      tags: ["A4", "A4.5", "theorem", "A4.5-H", "exam-style", "authored-a4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.5-H: A consistent system has three variable columns and two pivot columns. How many parameters are needed?",
      promptLatex: "\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.5 Solubility from row-echelon form: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The number of parameters equals the number of non-leading variable columns.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      tags: ["A4", "A4.5", "theorem", "A4.5-H", "exam-style", "authored-a4-practice"],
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
      promptMarkdown: "A4.5-H: Choose the correct solubility rule.",
      promptLatex: "(U\\mid y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001123-a",
          label: "A",
          bodyMarkdown:
            "If the right-hand column is a leading column, the system has no solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001123-b",
          label: "B",
          bodyMarkdown:
            "If the right-hand column is a leading column, the system has a unique solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001123-c",
          label: "C",
          bodyMarkdown: "A free variable always means no solution."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001123-a"]
      },
      hints: [
        "Use the A4 method from A4.5 Solubility from row-echelon form: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "A leading augmented column creates a false equation $0=\\alpha$.",
      solutionLatex: "y\\text{ leading}\\Rightarrow\\text{no solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      tags: ["A4", "A4.5", "theorem", "A4.5-H", "exam-style", "authored-a4-practice"],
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
        "A4.5-H: Fill the classification rule for a consistent echelon form.",
      promptLatex: "\\text{consistent echelon form}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011351",
            promptMarkdown: "Condition for a unique solution.",
            acceptedLatex: ["\\text{every variable column leading}"],
            hintMarkdown: "No free variables remain."
          },
          {
            id: "00000012-0000-4000-8000-000000011352",
            promptMarkdown: "Condition for infinitely many solutions.",
            acceptedLatex: [
              "\\text{a non-leading variable column}",
              "\\text{free variable}"
            ],
            hintMarkdown: "At least one variable is free."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.5 Solubility from row-echelon form: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "First rule out inconsistency, then distinguish unique from infinite.",
      solutionLatex:
        "\\text{all variables leading}\\Rightarrow\\text{unique};\\quad\\text{free variable}\\Rightarrow\\infty",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      tags: ["A4", "A4.5", "theorem", "A4.5-H", "exam-style", "authored-a4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.5-H: Type the classification of this consistent two-variable echelon system.",
      promptLatex: "\\begin{pmatrix}1&0&2\\\\0&1&3\\end{pmatrix}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{unique solution}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.5 Solubility from row-echelon form: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Both variable columns are leading and the augmented column is not leading.",
      solutionLatex: "\\text{unique solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      tags: ["A4", "A4.5", "theorem", "A4.5-H", "exam-style", "authored-a4-practice"],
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
        "A4.5-C: Type the contradiction or classification shown by the second row.",
      promptLatex: "\\begin{pmatrix}1&2&3\\\\0&0&1\\end{pmatrix}",
      validation: {
        kind: "latex",
        acceptedLatex: ["0=1", "\\text{no solution}", "\\text{inconsistent}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.5 Solubility from row-echelon form: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The augmented column is leading, so the system has no solution.",
      solutionLatex: "0=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      tags: [
        "A4",
        "A4.5",
        "computation",
        "A4.5-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.5-C: A consistent system has three variable columns and two pivot columns. How many parameters are needed?",
      promptLatex: "\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.5 Solubility from row-echelon form: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The number of parameters equals the number of non-leading variable columns.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      tags: [
        "A4",
        "A4.5",
        "computation",
        "A4.5-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.5-C: Choose the correct solubility rule.",
      promptLatex: "(U\\mid y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001133-a",
          label: "A",
          bodyMarkdown:
            "If the right-hand column is a leading column, the system has no solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001133-b",
          label: "B",
          bodyMarkdown:
            "If the right-hand column is a leading column, the system has a unique solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001133-c",
          label: "C",
          bodyMarkdown: "A free variable always means no solution."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001133-a"]
      },
      hints: [
        "Use the A4 method from A4.5 Solubility from row-echelon form: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "A leading augmented column creates a false equation $0=\\alpha$.",
      solutionLatex: "y\\text{ leading}\\Rightarrow\\text{no solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      tags: [
        "A4",
        "A4.5",
        "computation",
        "A4.5-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.5-C: Fill the classification rule for a consistent echelon form.",
      promptLatex: "\\text{consistent echelon form}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011451",
            promptMarkdown: "Condition for a unique solution.",
            acceptedLatex: ["\\text{every variable column leading}"],
            hintMarkdown: "No free variables remain."
          },
          {
            id: "00000012-0000-4000-8000-000000011452",
            promptMarkdown: "Condition for infinitely many solutions.",
            acceptedLatex: [
              "\\text{a non-leading variable column}",
              "\\text{free variable}"
            ],
            hintMarkdown: "At least one variable is free."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.5 Solubility from row-echelon form: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "First rule out inconsistency, then distinguish unique from infinite.",
      solutionLatex:
        "\\text{all variables leading}\\Rightarrow\\text{unique};\\quad\\text{free variable}\\Rightarrow\\infty",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      tags: [
        "A4",
        "A4.5",
        "computation",
        "A4.5-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.5-C: Type the classification of this consistent two-variable echelon system.",
      promptLatex: "\\begin{pmatrix}1&0&2\\\\0&1&3\\end{pmatrix}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{unique solution}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.5 Solubility from row-echelon form: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Both variable columns are leading and the augmented column is not leading.",
      solutionLatex: "\\text{unique solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      tags: [
        "A4",
        "A4.5",
        "computation",
        "A4.5-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.6-T: Find the condition on $b_1,b_2$ for the system to be consistent.",
      promptLatex: "2x+3y=b_1,\\quad4x+6y=b_2",
      validation: {
        kind: "latex",
        acceptedLatex: ["b_2=2b_1", "b_2-2b_1=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.6 Solving Ax = b for indeterminate b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The second row becomes $0=b_2-2b_1$, so consistency requires $b_2=2b_1$.",
      solutionLatex: "b_2=2b_1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      tags: [
        "A4",
        "A4.6",
        "definition",
        "A4.6-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.6-T: Assuming the consistency condition holds, type the solution set.",
      promptLatex: "2x+3y=b_1,\\quad b_2=2b_1",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\begin{pmatrix}b_1/2\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}-3/2\\\\1\\end{pmatrix}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.6 Solving Ax = b for indeterminate b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Let $y=\\lambda$ and solve $2x+3\\lambda=b_1$.",
      solutionLatex:
        "\\begin{pmatrix}b_1/2\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}-3/2\\\\1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      tags: [
        "A4",
        "A4.6",
        "definition",
        "A4.6-T",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.6-T: Choose the correct interpretation of this symbolic row.",
      promptLatex: "0=b_2-2b_1",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001143-a",
          label: "A",
          bodyMarkdown:
            "A zero coefficient row with symbolic right-hand side gives a condition on $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000001143-b",
          label: "B",
          bodyMarkdown:
            "A zero coefficient row with symbolic right-hand side is always ignored."
        },
        {
          id: "00000007-0000-4000-8000-000000001143-c",
          label: "C",
          bodyMarkdown: "Symbolic right-hand sides prevent row reduction."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001143-a"]
      },
      hints: [
        "Use the A4 method from A4.6 Solving Ax = b for indeterminate b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The system is consistent only when the symbolic right-hand side is zero.",
      solutionLatex: "b_2-2b_1=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      tags: [
        "A4",
        "A4.6",
        "definition",
        "A4.6-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.6-T: Fill the two outcomes after row reducing a parameter right-hand-side system.",
      promptLatex: "(A\\mid b)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011561",
            promptMarkdown: "Consistency row.",
            acceptedLatex: ["0=b_2-2b_1"],
            hintMarkdown: "A zero coefficient row becomes a condition."
          },
          {
            id: "00000012-0000-4000-8000-000000011562",
            promptMarkdown: "Free-variable assignment.",
            acceptedLatex: ["y=\\lambda", "x_2=\\lambda"],
            hintMarkdown: "The non-leading variable becomes a parameter."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.6 Solving Ax = b for indeterminate b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Conditions come before the parametric solution.",
      solutionLatex: "b_2-2b_1=0,\\quad y=\\lambda",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      tags: [
        "A4",
        "A4.6",
        "definition",
        "A4.6-T",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A4.6-T: If $b_1=4$ in the condition $b_2=2b_1$, what is $b_2$?",
      promptLatex: "b_2=2b_1,\\quad b_1=4",
      validation: {
        kind: "numeric",
        expected: 8,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.6 Solving Ax = b for indeterminate b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Substitute $b_1=4$ into $b_2=2b_1$.",
      solutionLatex: "8",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      tags: [
        "A4",
        "A4.6",
        "definition",
        "A4.6-T",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.6-C: Find the condition on $b_1,b_2$ for the system to be consistent.",
      promptLatex: "2x+3y=b_1,\\quad4x+6y=b_2",
      validation: {
        kind: "latex",
        acceptedLatex: ["b_2=2b_1", "b_2-2b_1=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.6 Solving Ax = b for indeterminate b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The second row becomes $0=b_2-2b_1$, so consistency requires $b_2=2b_1$.",
      solutionLatex: "b_2=2b_1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      tags: [
        "A4",
        "A4.6",
        "computation",
        "A4.6-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.6-C: Assuming the consistency condition holds, type the solution set.",
      promptLatex: "2x+3y=b_1,\\quad b_2=2b_1",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\begin{pmatrix}b_1/2\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}-3/2\\\\1\\end{pmatrix}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.6 Solving Ax = b for indeterminate b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Let $y=\\lambda$ and solve $2x+3\\lambda=b_1$.",
      solutionLatex:
        "\\begin{pmatrix}b_1/2\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}-3/2\\\\1\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      tags: [
        "A4",
        "A4.6",
        "computation",
        "A4.6-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.6-C: Choose the correct interpretation of this symbolic row.",
      promptLatex: "0=b_2-2b_1",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001153-a",
          label: "A",
          bodyMarkdown:
            "A zero coefficient row with symbolic right-hand side gives a condition on $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000001153-b",
          label: "B",
          bodyMarkdown:
            "A zero coefficient row with symbolic right-hand side is always ignored."
        },
        {
          id: "00000007-0000-4000-8000-000000001153-c",
          label: "C",
          bodyMarkdown: "Symbolic right-hand sides prevent row reduction."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001153-a"]
      },
      hints: [
        "Use the A4 method from A4.6 Solving Ax = b for indeterminate b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The system is consistent only when the symbolic right-hand side is zero.",
      solutionLatex: "b_2-2b_1=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      tags: [
        "A4",
        "A4.6",
        "computation",
        "A4.6-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.6-C: Fill the two outcomes after row reducing a parameter right-hand-side system.",
      promptLatex: "(A\\mid b)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011661",
            promptMarkdown: "Consistency row.",
            acceptedLatex: ["0=b_2-2b_1"],
            hintMarkdown: "A zero coefficient row becomes a condition."
          },
          {
            id: "00000012-0000-4000-8000-000000011662",
            promptMarkdown: "Free-variable assignment.",
            acceptedLatex: ["y=\\lambda", "x_2=\\lambda"],
            hintMarkdown: "The non-leading variable becomes a parameter."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.6 Solving Ax = b for indeterminate b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Conditions come before the parametric solution.",
      solutionLatex: "b_2-2b_1=0,\\quad y=\\lambda",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      tags: [
        "A4",
        "A4.6",
        "computation",
        "A4.6-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A4.6-C: If $b_1=4$ in the condition $b_2=2b_1$, what is $b_2$?",
      promptLatex: "b_2=2b_1,\\quad b_1=4",
      validation: {
        kind: "numeric",
        expected: 8,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.6 Solving Ax = b for indeterminate b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Substitute $b_1=4$ into $b_2=2b_1$.",
      solutionLatex: "8",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      tags: [
        "A4",
        "A4.6",
        "computation",
        "A4.6-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.7-H: Type the general solution form when the homogeneous solution has directions $v_1,v_2$.",
      promptLatex: "x=x_p+x_h",
      validation: {
        kind: "latex",
        acceptedLatex: ["x_p+\\lambda_1v_1+\\lambda_2v_2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.7 General properties of Ax = b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "A particular solution plus all homogeneous directions gives all solutions.",
      solutionLatex: "x=x_p+\\lambda_1v_1+\\lambda_2v_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      tags: ["A4", "A4.7", "theorem", "A4.7-H", "exam-style", "authored-a4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.7-H: If $Av=b$ and $Aw=b$, type the homogeneous equation satisfied by $v-w$.",
      promptLatex: "Av=b,\\quad Aw=b",
      validation: {
        kind: "latex",
        acceptedLatex: ["A(v-w)=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.7 General properties of Ax = b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "$A(v-w)=Av-Aw=b-b=0$.",
      solutionLatex: "A(v-w)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      tags: ["A4", "A4.7", "theorem", "A4.7-H", "exam-style", "authored-a4-practice"],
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
      promptMarkdown: "A4.7-H: Choose the correct general-solution principle.",
      promptLatex: "x=x_p+x_h",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001163-a",
          label: "A",
          bodyMarkdown:
            "All solutions of a consistent system are one particular solution plus homogeneous solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000001163-b",
          label: "B",
          bodyMarkdown:
            "Homogeneous solutions are added only when the original system is inconsistent."
        },
        {
          id: "00000007-0000-4000-8000-000000001163-c",
          label: "C",
          bodyMarkdown:
            "The difference of two solutions of $Ax=b$ is another solution of $Ax=b$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001163-a"]
      },
      hints: [
        "Use the A4 method from A4.7 General properties of Ax = b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The homogeneous part describes the directions through the particular solution.",
      solutionLatex: "x_p+\\ker A",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      tags: ["A4", "A4.7", "theorem", "A4.7-H", "exam-style", "authored-a4-practice"],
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
      promptMarkdown: "A4.7-H: Fill the closure proof for homogeneous solutions.",
      promptLatex: "Av=0,\\quad Aw=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011771",
            promptMarkdown: "Equation satisfied by $v+w$.",
            acceptedLatex: ["A(v+w)=0"],
            hintMarkdown: "Use linearity of matrix multiplication."
          },
          {
            id: "00000012-0000-4000-8000-000000011772",
            promptMarkdown: "Equation satisfied by $\\lambda v$.",
            acceptedLatex: ["A(\\lambda v)=0"],
            hintMarkdown: "Pull the scalar through $A$."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.7 General properties of Ax = b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Homogeneous solution sets are closed under addition and scalar multiplication.",
      solutionLatex: "A(v+w)=0,\\quad A(\\lambda v)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      tags: ["A4", "A4.7", "theorem", "A4.7-H", "exam-style", "authored-a4-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.7-H: How many homogeneous direction vectors appear in $x=x_p+s v_1+t v_2$?",
      promptLatex: "x=x_p+s v_1+t v_2",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.7 General properties of Ax = b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "There is one direction vector for each free parameter shown.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      tags: ["A4", "A4.7", "theorem", "A4.7-H", "exam-style", "authored-a4-practice"],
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
        "A4.7-C: Type the general solution form when the homogeneous solution has directions $v_1,v_2$.",
      promptLatex: "x=x_p+x_h",
      validation: {
        kind: "latex",
        acceptedLatex: ["x_p+\\lambda_1v_1+\\lambda_2v_2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.7 General properties of Ax = b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "A particular solution plus all homogeneous directions gives all solutions.",
      solutionLatex: "x=x_p+\\lambda_1v_1+\\lambda_2v_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      tags: [
        "A4",
        "A4.7",
        "computation",
        "A4.7-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.7-C: If $Av=b$ and $Aw=b$, type the homogeneous equation satisfied by $v-w$.",
      promptLatex: "Av=b,\\quad Aw=b",
      validation: {
        kind: "latex",
        acceptedLatex: ["A(v-w)=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.7 General properties of Ax = b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "$A(v-w)=Av-Aw=b-b=0$.",
      solutionLatex: "A(v-w)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      tags: [
        "A4",
        "A4.7",
        "computation",
        "A4.7-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.7-C: Choose the correct general-solution principle.",
      promptLatex: "x=x_p+x_h",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001173-a",
          label: "A",
          bodyMarkdown:
            "All solutions of a consistent system are one particular solution plus homogeneous solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000001173-b",
          label: "B",
          bodyMarkdown:
            "Homogeneous solutions are added only when the original system is inconsistent."
        },
        {
          id: "00000007-0000-4000-8000-000000001173-c",
          label: "C",
          bodyMarkdown:
            "The difference of two solutions of $Ax=b$ is another solution of $Ax=b$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001173-a"]
      },
      hints: [
        "Use the A4 method from A4.7 General properties of Ax = b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The homogeneous part describes the directions through the particular solution.",
      solutionLatex: "x_p+\\ker A",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      tags: [
        "A4",
        "A4.7",
        "computation",
        "A4.7-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001174",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A4.7-C: Fill the closure proof for homogeneous solutions.",
      promptLatex: "Av=0,\\quad Aw=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011871",
            promptMarkdown: "Equation satisfied by $v+w$.",
            acceptedLatex: ["A(v+w)=0"],
            hintMarkdown: "Use linearity of matrix multiplication."
          },
          {
            id: "00000012-0000-4000-8000-000000011872",
            promptMarkdown: "Equation satisfied by $\\lambda v$.",
            acceptedLatex: ["A(\\lambda v)=0"],
            hintMarkdown: "Pull the scalar through $A$."
          }
        ]
      },
      hints: [
        "Use the A4 method from A4.7 General properties of Ax = b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Homogeneous solution sets are closed under addition and scalar multiplication.",
      solutionLatex: "A(v+w)=0,\\quad A(\\lambda v)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      tags: [
        "A4",
        "A4.7",
        "computation",
        "A4.7-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001175",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.7-C: How many homogeneous direction vectors appear in $x=x_p+s v_1+t v_2$?",
      promptLatex: "x=x_p+s v_1+t v_2",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.7 General properties of Ax = b: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "There is one direction vector for each free parameter shown.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      tags: [
        "A4",
        "A4.7",
        "computation",
        "A4.7-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.8-A: Type the linear system for 7 total products using 19 units of material when A uses 2 units and B uses 5 units.",
      promptLatex: "x+y=7,\\quad2x+5y=19",
      validation: {
        kind: "latex",
        acceptedLatex: ["x+y=7,2x+5y=19"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.8 Applications: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "$x,y$ count the two products; one equation counts products and one counts material.",
      solutionLatex: "x+y=7,\\quad2x+5y=19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ],
      tags: [
        "A4",
        "A4.8",
        "application",
        "A4.8-A",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "A4.8-A: Solve the model and enter the value of $y$ as a decimal.",
      promptLatex: "x+y=7,\\quad2x+5y=19",
      validation: {
        kind: "numeric",
        expected: 1.666666667,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.8 Applications: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Substitute $x=7-y$ into $2x+5y=19$ to get $y=5/3$.",
      solutionLatex: "\\frac{5}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ],
      tags: [
        "A4",
        "A4.8",
        "application",
        "A4.8-A",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.8-A: Choose the correct application-problem habit.",
      promptLatex: "Ax=b",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001183-a",
          label: "A",
          bodyMarkdown:
            "After solving, interpret signs, units, and feasibility in the original context."
        },
        {
          id: "00000007-0000-4000-8000-000000001183-b",
          label: "B",
          bodyMarkdown: "Any algebraic solution is automatically physically feasible."
        },
        {
          id: "00000007-0000-4000-8000-000000001183-c",
          label: "C",
          bodyMarkdown: "Application problems do not require defining unknowns."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001183-a"]
      },
      hints: [
        "Use the A4 method from A4.8 Applications: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The final answer must make sense in the model, not only in algebra.",
      solutionLatex: "\\text{interpret the solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ],
      tags: [
        "A4",
        "A4.8",
        "application",
        "A4.8-A",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.8-C: Type the linear system for 7 total products using 19 units of material when A uses 2 units and B uses 5 units.",
      promptLatex: "x+y=7,\\quad2x+5y=19",
      validation: {
        kind: "latex",
        acceptedLatex: ["x+y=7,2x+5y=19"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.8 Applications: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "$x,y$ count the two products; one equation counts products and one counts material.",
      solutionLatex: "x+y=7,\\quad2x+5y=19",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      tags: [
        "A4",
        "A4.8",
        "computation",
        "A4.8-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001192",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A4.8-C: Solve the model and enter the value of $y$ as a decimal.",
      promptLatex: "x+y=7,\\quad2x+5y=19",
      validation: {
        kind: "numeric",
        expected: 1.666666667,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.8 Applications: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Substitute $x=7-y$ into $2x+5y=19$ to get $y=5/3$.",
      solutionLatex: "\\frac{5}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      tags: [
        "A4",
        "A4.8",
        "computation",
        "A4.8-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.8-C: Choose the correct application-problem habit.",
      promptLatex: "Ax=b",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001193-a",
          label: "A",
          bodyMarkdown:
            "After solving, interpret signs, units, and feasibility in the original context."
        },
        {
          id: "00000007-0000-4000-8000-000000001193-b",
          label: "B",
          bodyMarkdown: "Any algebraic solution is automatically physically feasible."
        },
        {
          id: "00000007-0000-4000-8000-000000001193-c",
          label: "C",
          bodyMarkdown: "Application problems do not require defining unknowns."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001193-a"]
      },
      hints: [
        "Use the A4 method from A4.8 Applications: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "The final answer must make sense in the model, not only in algebra.",
      solutionLatex: "\\text{interpret the solution}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      tags: [
        "A4",
        "A4.8",
        "computation",
        "A4.8-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001194",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      kind: "matrix",
      difficulty: 1,
      promptMarkdown: "A4.8-C: Enter the augmented matrix for the product model.",
      promptLatex: "x+y=7,\\quad2x+5y=19",
      validation: {
        kind: "matrix",
        expected: [
          [1, 1, 7],
          [2, 5, 19]
        ],
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.8 Applications: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The two rows correspond to total products and material use.",
      solutionLatex: "\\begin{pmatrix}1&1&7\\\\2&5&19\\end{pmatrix}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      tags: [
        "A4",
        "A4.8",
        "computation",
        "A4.8-C",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001195",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000120",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A4.8-C: Type the equation used to test whether $v$ lies in the span of $u_1,u_2$.",
      promptLatex: "v\\in\\operatorname{span}(u_1,u_2)",
      validation: {
        kind: "latex",
        acceptedLatex: ["v=\\lambda_1u_1+\\lambda_2u_2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.8 Applications: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Equating components turns the geometry question into a linear system.",
      solutionLatex: "v=\\lambda_1u_1+\\lambda_2u_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      tags: [
        "A4",
        "A4.8",
        "computation",
        "A4.8-C",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.9-A: Type the Maple-style command to reduce the previous output to RREF.",
      promptLatex: "\\operatorname{RREF}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{ReducedRowEchelonForm}(\\%)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.9 Matrix reduction and Maple: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "The percent symbol refers to the previous Maple output.",
      solutionLatex: "\\texttt{ReducedRowEchelonForm}(\\%)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ],
      tags: [
        "A4",
        "A4.9",
        "application",
        "A4.9-A",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001202",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000121",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A4.9-A: Type the Maple-style command that computes an echelon form of $A$.",
      promptLatex: "A\\to U",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{GaussianElimination}(A)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.9 Matrix reduction and Maple: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "Use Gaussian elimination before backward substitution.",
      solutionLatex: "\\texttt{GaussianElimination}(A)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ],
      tags: [
        "A4",
        "A4.9",
        "application",
        "A4.9-A",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.9-A: Choose the correct Maple warning.",
      promptLatex: "<A\\mid b>",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001203-a",
          label: "A",
          bodyMarkdown:
            "Maple can augment matrices, but it does not remember the visual partition as mathematical meaning."
        },
        {
          id: "00000007-0000-4000-8000-000000001203-b",
          label: "B",
          bodyMarkdown: "Maple treats the augmented bar as an extra equation."
        },
        {
          id: "00000007-0000-4000-8000-000000001203-c",
          label: "C",
          bodyMarkdown: "Maple cannot row-reduce matrices with symbolic entries."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001203-a"]
      },
      hints: [
        "Use the A4 method from A4.9 Matrix reduction and Maple: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Students still need to interpret which columns are coefficients and which are right-hand sides.",
      solutionLatex: "\\text{Maple is blind to the partition}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.9",
          note: "A4.9-A"
        }
      ],
      tags: [
        "A4",
        "A4.9",
        "application",
        "A4.9-A",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "A4.P-Q: Type the usual Chapter 4 reduction pathway after forming $(A\\mid b)$.",
      promptLatex: "(A\\mid b)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\operatorname{REF}\\to\\operatorname{RREF}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A4 method from A4.P Problems for Chapter 4: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Reduce to echelon form to classify, then use RREF or back-substitution to solve.",
      solutionLatex: "\\operatorname{REF}\\to\\operatorname{RREF}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ],
      tags: [
        "A4",
        "A4.P",
        "computation",
        "A4.P-Q",
        "exam-style",
        "authored-a4-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001212",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000005",
      subTopicId: "00000003-0000-4000-8000-000000000122",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "A4.P-Q: If row reduction produces $0=5$, how many solutions does the system have?",
      promptLatex: "0=5",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Use the A4 method from A4.P Problems for Chapter 4: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown: "A false row proves inconsistency.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ],
      tags: [
        "A4",
        "A4.P",
        "computation",
        "A4.P-Q",
        "exam-style",
        "authored-a4-practice"
      ],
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
      promptMarkdown: "A4.P-Q: Choose the safest Chapter 4 problem checklist.",
      promptLatex: "(U\\mid y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001213-a",
          label: "A",
          bodyMarkdown:
            "After echelon form, check consistency before assigning free variables or back-substituting."
        },
        {
          id: "00000007-0000-4000-8000-000000001213-b",
          label: "B",
          bodyMarkdown: "Always assign a parameter before checking for a contradiction."
        },
        {
          id: "00000007-0000-4000-8000-000000001213-c",
          label: "C",
          bodyMarkdown:
            "A zero row in the coefficient part always means infinitely many solutions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001213-a"]
      },
      hints: [
        "Use the A4 method from A4.P Problems for Chapter 4: form the system or augmented matrix, row-reduce carefully, then classify before solving.",
        "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
      ],
      solutionMarkdown:
        "Consistency is the first decision once echelon form is available.",
      solutionLatex: "\\text{classify before solving}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ],
      tags: [
        "A4",
        "A4.P",
        "computation",
        "A4.P-Q",
        "exam-style",
        "authored-a4-practice"
      ],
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
        "Use the parameter system and gaussian elimination trainer to connect the visual model to the formal course technique.",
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
        "Use the line and plane explorer to connect the visual model to the formal course technique.",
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
        "Use the inverse and determinant trainer to connect the visual model to the formal course technique.",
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
        "Use the proof step-fill trainer to connect the visual model to the formal course technique.",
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
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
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
      title: "A4.1-T A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.1-T A4 answer help",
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
      title: "A4.1-T A4 answer help",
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
      title: "A4.1-T A4 answer help",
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
      title: "A4.1-T A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.1-D A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.1-D A4 answer help",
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
      title: "A4.1-D A4 answer help",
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
      title: "A4.1-D A4 answer help",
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
      title: "A4.1-D A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.1-C A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.1-C A4 answer help",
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
      title: "A4.1-C A4 answer help",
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
      title: "A4.1-C A4 answer help",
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
      title: "A4.1-C A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.2-D A4 answer help",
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
      title: "A4.2-D A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.2-D A4 answer help",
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
      title: "A4.2-D A4 answer help",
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
      title: "A4.2-D A4 answer help",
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
      title: "A4.2-C A4 answer help",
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
      title: "A4.2-C A4 answer help",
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
      title: "A4.2-C A4 answer help",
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
      title: "A4.2-C A4 answer help",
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
      title: "A4.2-C A4 answer help",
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
      title: "A4.3-D A4 answer help",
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
      title: "A4.3-D A4 answer help",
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
      title: "A4.3-D A4 answer help",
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
      title: "A4.3-D A4 answer help",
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
      title: "A4.3-D A4 answer help",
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
      title: "A4.3-H A4 answer help",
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
      title: "A4.3-H A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.3-H A4 answer help",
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
      title: "A4.3-H A4 answer help",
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
      title: "A4.3-H A4 answer help",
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
      title: "A4.3-C A4 answer help",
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
      title: "A4.3-C A4 answer help",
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
      title: "A4.3-C A4 answer help",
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
      title: "A4.3-C A4 answer help",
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
      title: "A4.3-C A4 answer help",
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
      title: "A4.4-D A4 answer help",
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
      title: "A4.4-D A4 answer help",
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
      title: "A4.4-D A4 answer help",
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
      title: "A4.4-D A4 answer help",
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
      title: "A4.4-D A4 answer help",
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
      title: "A4.4-T A4 answer help",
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
      title: "A4.4-T A4 answer help",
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
      title: "A4.4-T A4 answer help",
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
      title: "A4.4-T A4 answer help",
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
      title: "A4.4-T A4 answer help",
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
      title: "A4.4-T A4 answer help",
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
      title: "A4.4-T A4 answer help",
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
      title: "A4.4-T A4 answer help",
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
      title: "A4.4-T A4 answer help",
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
      title: "A4.4-T A4 answer help",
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
      title: "A4.4-C A4 answer help",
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
      title: "A4.4-C A4 answer help",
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
      title: "A4.4-C A4 answer help",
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
      title: "A4.4-C A4 answer help",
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
      title: "A4.4-C A4 answer help",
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
      title: "A4.5-H A4 answer help",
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
      title: "A4.5-H A4 answer help",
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
      title: "A4.5-H A4 answer help",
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
      title: "A4.5-H A4 answer help",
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
      title: "A4.5-H A4 answer help",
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
      title: "A4.5-C A4 answer help",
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
      title: "A4.5-C A4 answer help",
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
      title: "A4.5-C A4 answer help",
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
      title: "A4.5-C A4 answer help",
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
      title: "A4.5-C A4 answer help",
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
      title: "A4.6-T A4 answer help",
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
      title: "A4.6-T A4 answer help",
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
      title: "A4.6-T A4 answer help",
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
      title: "A4.6-T A4 answer help",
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
      title: "A4.6-T A4 answer help",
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
      title: "A4.6-C A4 answer help",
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
      title: "A4.6-C A4 answer help",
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
      title: "A4.6-C A4 answer help",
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
      title: "A4.6-C A4 answer help",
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
      title: "A4.6-C A4 answer help",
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
      title: "A4.7-H A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.7-H A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.7-H A4 answer help",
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
      title: "A4.7-H A4 answer help",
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
      title: "A4.7-H A4 answer help",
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
      title: "A4.7-C A4 answer help",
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
      title: "A4.7-C A4 answer help",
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
      title: "A4.7-C A4 answer help",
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
      title: "A4.7-C A4 answer help",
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
      title: "A4.7-C A4 answer help",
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
      title: "A4.8-A A4 answer help",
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
      title: "A4.8-A A4 answer help",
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
      title: "A4.8-A A4 answer help",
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
      title: "A4.8-C A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.8-C A4 answer help",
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
      title: "A4.8-C A4 answer help",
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
      title: "A4.8-C A4 answer help",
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
      title: "A4.8-C A4 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes.",
        "Forgetting that <<1,3>|<1,2>> lists columns, not rows."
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
      title: "A4.9-A A4 answer help",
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
      title: "A4.9-A A4 answer help",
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
      title: "A4.9-A A4 answer help",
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
      title: "A4.P-Q A4 answer help",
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
      title: "A4.P-Q A4 answer help",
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
      title: "A4.P-Q A4 answer help",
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
      "00000007-0000-4000-8000-000000001005",
      "00000007-0000-4000-8000-000000001011",
      "00000007-0000-4000-8000-000000001012",
      "00000007-0000-4000-8000-000000001013",
      "00000007-0000-4000-8000-000000001015",
      "00000007-0000-4000-8000-000000001021",
      "00000007-0000-4000-8000-000000001022"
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
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001001",
        "00000007-0000-4000-8000-000000001002",
        "00000007-0000-4000-8000-000000001003",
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
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001011",
        "00000007-0000-4000-8000-000000001012",
        "00000007-0000-4000-8000-000000001013",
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
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001021",
        "00000007-0000-4000-8000-000000001022",
        "00000007-0000-4000-8000-000000001023",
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "numeric", "matrix"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "numeric", "matrix"],
      questionCount: 5,
      widgetKey: "matrix-inverse-determinant",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001051",
        "00000007-0000-4000-8000-000000001052",
        "00000007-0000-4000-8000-000000001053",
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001061",
        "00000007-0000-4000-8000-000000001062",
        "00000007-0000-4000-8000-000000001063",
        "00000007-0000-4000-8000-000000001065"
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001071",
        "00000007-0000-4000-8000-000000001072",
        "00000007-0000-4000-8000-000000001073",
        "00000007-0000-4000-8000-000000001075"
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001081",
        "00000007-0000-4000-8000-000000001082",
        "00000007-0000-4000-8000-000000001083",
        "00000007-0000-4000-8000-000000001085"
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001091",
        "00000007-0000-4000-8000-000000001092",
        "00000007-0000-4000-8000-000000001093",
        "00000007-0000-4000-8000-000000001095"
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001101",
        "00000007-0000-4000-8000-000000001102",
        "00000007-0000-4000-8000-000000001103",
        "00000007-0000-4000-8000-000000001105"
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
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001111",
        "00000007-0000-4000-8000-000000001112",
        "00000007-0000-4000-8000-000000001113",
        "00000007-0000-4000-8000-000000001115"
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
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "proof-step-fill",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001121",
        "00000007-0000-4000-8000-000000001122",
        "00000007-0000-4000-8000-000000001123",
        "00000007-0000-4000-8000-000000001125"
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
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001131",
        "00000007-0000-4000-8000-000000001132",
        "00000007-0000-4000-8000-000000001133",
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
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "parameter-gaussian-trainer",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001141",
        "00000007-0000-4000-8000-000000001142",
        "00000007-0000-4000-8000-000000001143",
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
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153",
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
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001161",
        "00000007-0000-4000-8000-000000001162",
        "00000007-0000-4000-8000-000000001163",
        "00000007-0000-4000-8000-000000001165"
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
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173",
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
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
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
      questionKinds: ["free-form-latex", "numeric", "mcq", "matrix", "free-form-latex"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      questionKinds: ["free-form-latex", "free-form-latex", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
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
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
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
