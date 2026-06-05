import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000004",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A4",
    strand: "algebra",
    title: "Linear Equations and Matrices",
    order: 4,
    topicIds: ["00000002-0000-4000-8000-000000000004"],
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
    id: "00000002-0000-4000-8000-000000000004",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A4",
    strand: "algebra",
    course: "shared",
    title: "Linear Equations and Matrices",
    summary:
      "linear equations, unknowns, coefficients, and solution sets. linear equation; solution; system of equations. classify and solve small systems; interpret solution sets.",
    order: 4,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000003"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000098",
      "00000003-0000-4000-8000-000000000099",
      "00000003-0000-4000-8000-000000000100",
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
      "00000003-0000-4000-8000-000000000119"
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
  subLessons: [
    {
      id: "00000016-0000-4000-8000-000000000030",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.1",
      title: "Introduction to linear equations",
      summary: "linear equations, unknowns, coefficients, and solution sets.",
      order: 1,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000098",
        "00000004-0000-4000-8000-000000000099",
        "00000004-0000-4000-8000-000000000100"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000098",
        "00000005-0000-4000-8000-000000000099",
        "00000005-0000-4000-8000-000000000100"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972",
        "00000007-0000-4000-8000-000000000973",
        "00000007-0000-4000-8000-000000000974",
        "00000007-0000-4000-8000-000000000975",
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983",
        "00000007-0000-4000-8000-000000000984",
        "00000007-0000-4000-8000-000000000985",
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993",
        "00000007-0000-4000-8000-000000000994",
        "00000007-0000-4000-8000-000000000995"
      ],
      quickCheckCount: 15
    },
    {
      id: "00000016-0000-4000-8000-000000000031",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.2",
      title: "Systems and matrix notation",
      summary:
        "systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation.",
      order: 2,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000101",
        "00000004-0000-4000-8000-000000000102"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000101",
        "00000005-0000-4000-8000-000000000102"
      ],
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
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000032",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.3",
      title: "Elementary row operations",
      summary:
        "row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems.",
      order: 3,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000103",
        "00000004-0000-4000-8000-000000000104",
        "00000004-0000-4000-8000-000000000105"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000103",
        "00000005-0000-4000-8000-000000000104",
        "00000005-0000-4000-8000-000000000105"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001021",
        "00000007-0000-4000-8000-000000001022",
        "00000007-0000-4000-8000-000000001023",
        "00000007-0000-4000-8000-000000001024",
        "00000007-0000-4000-8000-000000001025",
        "00000007-0000-4000-8000-000000001031",
        "00000007-0000-4000-8000-000000001032",
        "00000007-0000-4000-8000-000000001033",
        "00000007-0000-4000-8000-000000001034",
        "00000007-0000-4000-8000-000000001035",
        "00000007-0000-4000-8000-000000001041",
        "00000007-0000-4000-8000-000000001042",
        "00000007-0000-4000-8000-000000001043",
        "00000007-0000-4000-8000-000000001044",
        "00000007-0000-4000-8000-000000001045"
      ],
      quickCheckCount: 15
    },
    {
      id: "00000016-0000-4000-8000-000000000033",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.4",
      title: "Solving systems",
      summary:
        "solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution.",
      order: 4,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000106",
        "00000004-0000-4000-8000-000000000107",
        "00000004-0000-4000-8000-000000000108",
        "00000004-0000-4000-8000-000000000109"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000106",
        "00000005-0000-4000-8000-000000000107",
        "00000005-0000-4000-8000-000000000108",
        "00000005-0000-4000-8000-000000000109"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001051",
        "00000007-0000-4000-8000-000000001052",
        "00000007-0000-4000-8000-000000001053",
        "00000007-0000-4000-8000-000000001054",
        "00000007-0000-4000-8000-000000001055",
        "00000007-0000-4000-8000-000000001061",
        "00000007-0000-4000-8000-000000001062",
        "00000007-0000-4000-8000-000000001063",
        "00000007-0000-4000-8000-000000001064",
        "00000007-0000-4000-8000-000000001065",
        "00000007-0000-4000-8000-000000001071",
        "00000007-0000-4000-8000-000000001072",
        "00000007-0000-4000-8000-000000001073",
        "00000007-0000-4000-8000-000000001074",
        "00000007-0000-4000-8000-000000001075",
        "00000007-0000-4000-8000-000000001081",
        "00000007-0000-4000-8000-000000001082",
        "00000007-0000-4000-8000-000000001083",
        "00000007-0000-4000-8000-000000001084",
        "00000007-0000-4000-8000-000000001085"
      ],
      quickCheckCount: 20
    },
    {
      id: "00000016-0000-4000-8000-000000000034",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.5",
      title: "Solubility from row-echelon form",
      summary:
        "deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions.",
      order: 5,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000110",
        "00000004-0000-4000-8000-000000000111"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000110",
        "00000005-0000-4000-8000-000000000111"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001091",
        "00000007-0000-4000-8000-000000001092",
        "00000007-0000-4000-8000-000000001093",
        "00000007-0000-4000-8000-000000001094",
        "00000007-0000-4000-8000-000000001095",
        "00000007-0000-4000-8000-000000001101",
        "00000007-0000-4000-8000-000000001102",
        "00000007-0000-4000-8000-000000001103",
        "00000007-0000-4000-8000-000000001104",
        "00000007-0000-4000-8000-000000001105"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000035",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.6",
      title: "Solving Ax = b for indeterminate b",
      summary: "parameter-dependent right-hand sides and consistency conditions.",
      order: 6,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000112",
        "00000004-0000-4000-8000-000000000113"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000112",
        "00000005-0000-4000-8000-000000000113"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001111",
        "00000007-0000-4000-8000-000000001112",
        "00000007-0000-4000-8000-000000001113",
        "00000007-0000-4000-8000-000000001114",
        "00000007-0000-4000-8000-000000001115",
        "00000007-0000-4000-8000-000000001121",
        "00000007-0000-4000-8000-000000001122",
        "00000007-0000-4000-8000-000000001123",
        "00000007-0000-4000-8000-000000001124",
        "00000007-0000-4000-8000-000000001125"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000036",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.7",
      title: "General properties of Ax = b",
      summary:
        "general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution.",
      order: 7,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000114",
        "00000004-0000-4000-8000-000000000115"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000114",
        "00000005-0000-4000-8000-000000000115"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001131",
        "00000007-0000-4000-8000-000000001132",
        "00000007-0000-4000-8000-000000001133",
        "00000007-0000-4000-8000-000000001134",
        "00000007-0000-4000-8000-000000001135",
        "00000007-0000-4000-8000-000000001141",
        "00000007-0000-4000-8000-000000001142",
        "00000007-0000-4000-8000-000000001143",
        "00000007-0000-4000-8000-000000001144",
        "00000007-0000-4000-8000-000000001145"
      ],
      quickCheckCount: 10
    },
    {
      id: "00000016-0000-4000-8000-000000000037",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.8",
      title: "Applications",
      summary:
        "geometry, chemical engineering mixture/balance problems, and economics/input-output problems.",
      order: 8,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000116",
        "00000004-0000-4000-8000-000000000117"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000116",
        "00000005-0000-4000-8000-000000000117"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153",
        "00000007-0000-4000-8000-000000001161",
        "00000007-0000-4000-8000-000000001162",
        "00000007-0000-4000-8000-000000001163",
        "00000007-0000-4000-8000-000000001164",
        "00000007-0000-4000-8000-000000001165"
      ],
      quickCheckCount: 8
    },
    {
      id: "00000016-0000-4000-8000-000000000038",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.9",
      title: "Matrix reduction and Maple",
      summary:
        "Maple commands for augmented matrices, row reduction, and solving systems.",
      order: 9,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000118"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000118"],
      questionIds: [
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173"
      ],
      quickCheckCount: 3
    },
    {
      id: "00000016-0000-4000-8000-000000000039",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.P",
      title: "Problems for Chapter 4",
      summary:
        "systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple.",
      order: 10,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000119"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000119"],
      questionIds: [
        "00000007-0000-4000-8000-000000001181",
        "00000007-0000-4000-8000-000000001182",
        "00000007-0000-4000-8000-000000001183"
      ],
      quickCheckCount: 3
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000098",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.1-T",
      title: "Topic: linear equations, unknowns, coefficients, and solution sets",
      order: 98,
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
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972",
        "00000007-0000-4000-8000-000000000973",
        "00000007-0000-4000-8000-000000000974",
        "00000007-0000-4000-8000-000000000975"
      ],
      lessonMarkdown:
        "What this means:\nA system of linear equations is just a list of physical constraints on a system.\n\nEach equation is one rigid rule the system must obey.\n\nA linear equation keeps every unknown to the first power, never multiplied together.\n\n$$a_1x_1+\\cdots+a_nx_n=b.$$\n\nThe solution set is every combination of values that satisfies all the constraints at once.\n\nIn a Maple-style terminal, you will soon store these as matrix arrays — rows in square brackets, like `Matrix([[a, b], [c, d]])`.\n\nThe same idea models real problems like mixing ingredients to a target or balancing currents in a circuit.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000099",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.1-D",
      title: "Definitions: linear equation",
      order: 99,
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
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983",
        "00000007-0000-4000-8000-000000000984",
        "00000007-0000-4000-8000-000000000985"
      ],
      lessonMarkdown:
        "What this means:\nA solution of a linear equation or system is a complete assignment of all unknowns that makes every equation true. For $n$ unknowns, write solutions as vectors in $\\mathbb{R}^n$. A system is consistent if at least one solution exists and inconsistent if no solution exists.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000100",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.1-C",
      title: "Worked examples: classify and solve small systems",
      order: 100,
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
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993",
        "00000007-0000-4000-8000-000000000994",
        "00000007-0000-4000-8000-000000000995"
      ],
      lessonMarkdown:
        "What this means:\nFor small systems, always classify the solution set after solving. Two equations in two variables can represent parallel lines, intersecting lines, or the same line. In three variables, pairs of planes can have no intersection, a line of intersection, or the same plane.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.2-D",
      title: "Definitions: systems of linear equations and matrix notation",
      order: 101,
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
        "00000007-0000-4000-8000-000000001001",
        "00000007-0000-4000-8000-000000001002",
        "00000007-0000-4000-8000-000000001003",
        "00000007-0000-4000-8000-000000001004",
        "00000007-0000-4000-8000-000000001005"
      ],
      lessonMarkdown:
        "What this means:\nA matrix is not a mindless grid of numbers — it is a master constraint ledger.\n\nAn augmented matrix strips away the messy variable letters and tracks only the pure load-bearing coefficients.\n\nEach row is a single physical rule the system must obey.\n\nEach column tracks how much one specific component contributes to every rule.\n\n$$Ax=b\\quad\\longrightarrow\\quad (A\\mid b).$$\n\nIn a Maple-style terminal, build the ledger row by row with `Matrix([[a, b], [c, d]])`, or use the angle-bracket shorthand `<a, b ; c, d>`.\n\nThis compact table is what lets you solve large systems by clean, mechanical bookkeeping.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.2-C",
      title: "Worked examples: translate between systems and augmented matrices",
      order: 102,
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
        "00000007-0000-4000-8000-000000001011",
        "00000007-0000-4000-8000-000000001012",
        "00000007-0000-4000-8000-000000001013",
        "00000007-0000-4000-8000-000000001014",
        "00000007-0000-4000-8000-000000001015"
      ],
      lessonMarkdown:
        "What this means:\nMatrix notation is compact, but it hides variable names. When translating, keep a fixed variable order and include zero coefficients. Omitting a zero column changes the system.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.3-D",
      title: "Definitions: row interchange",
      order: 103,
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
        "00000007-0000-4000-8000-000000001021",
        "00000007-0000-4000-8000-000000001022",
        "00000007-0000-4000-8000-000000001023",
        "00000007-0000-4000-8000-000000001024",
        "00000007-0000-4000-8000-000000001025"
      ],
      lessonMarkdown:
        "What this means:\nElementary row operations — swapping, scaling, adding rows — are non-destructive tuning adjustments.\n\nThey let you manipulate the ledger to expose its core dependencies without ever breaking the original physics.\n\n$$R_i\\leftrightarrow R_j,\\qquad R_i\\mapsto\\lambda R_i,\\qquad R_i\\mapsto R_i+\\lambda R_j.$$\n\nEvery operation must sweep the whole row, including the augmented column.\n\nThe underlying solution set never changes — you are only re-describing the same structure.\n\nIn a Maple-style terminal, apply one with `RowOperation(A, [i, j])`, or jump straight to the answer with `ReducedRowEchelonForm(A)`.\n\nThese moves let you simplify a messy system step by step until you can read the solution off directly.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.3-H",
      title:
        "Theorem/proposition family: elementary row operations preserve the solution set of a linear system",
      order: 104,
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
        "00000007-0000-4000-8000-000000001031",
        "00000007-0000-4000-8000-000000001032",
        "00000007-0000-4000-8000-000000001033",
        "00000007-0000-4000-8000-000000001034",
        "00000007-0000-4000-8000-000000001035"
      ],
      lessonMarkdown:
        "What this means:\nElementary row operations preserve the solution set because each new equation is logically equivalent to the old collection of equations. Interchanging only changes order. Multiplying by a non-zero scalar does not change the equation. Adding a multiple of one equation to another can be reversed by adding the opposite multiple.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.3-C",
      title: "Worked examples: apply row operations while preserving solution sets",
      order: 105,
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
        "00000007-0000-4000-8000-000000001041",
        "00000007-0000-4000-8000-000000001042",
        "00000007-0000-4000-8000-000000001043",
        "00000007-0000-4000-8000-000000001044",
        "00000007-0000-4000-8000-000000001045"
      ],
      lessonMarkdown:
        "What this means:\nMost A4 arithmetic errors happen during row operations. Work row by row and never update two dependent rows simultaneously unless you are certain each new row uses the old matrix. For exams, show the operation over the arrow and the resulting matrix underneath.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000106",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.4-D",
      title: "Definitions: solving systems of equations",
      order: 106,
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
        "00000007-0000-4000-8000-000000001051",
        "00000007-0000-4000-8000-000000001052",
        "00000007-0000-4000-8000-000000001053",
        "00000007-0000-4000-8000-000000001054",
        "00000007-0000-4000-8000-000000001055"
      ],
      lessonMarkdown:
        "What this means:\nGaussian elimination is sweeping a radar from the top of the ledger to the bottom.\n\nIt isolates one variable per column until the system is completely unmasked.\n\nA leading entry — a pivot — is the first non-zero number in a row.\n\nRow-echelon form drops the zero rows to the bottom and steps the pivots strictly rightward as you go down.\n\n$$\\operatorname{REF}\\ \\longrightarrow\\ \\operatorname{RREF}.$$\n\nReduced row-echelon form goes further — every pivot is a clean $1$ and the only non-zero entry in its column.\n\nIn a Maple-style terminal, run the full sweep with `ReducedRowEchelonForm(A)` and read the pivot and free columns off the result.\n\nAny column without a pivot is a free variable — a mechanical hinge the structure can still swing on.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000107",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.4-T",
      title:
        "Subtopic: Gaussian elimination from an augmented matrix to row-echelon form",
      order: 107,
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
        "00000007-0000-4000-8000-000000001061",
        "00000007-0000-4000-8000-000000001062",
        "00000007-0000-4000-8000-000000001063",
        "00000007-0000-4000-8000-000000001064",
        "00000007-0000-4000-8000-000000001065"
      ],
      lessonMarkdown:
        "What this means:\nGaussian elimination uses row swaps and row replacement operations to convert an augmented matrix into row-echelon form:\n\n$$(A\\mid b)\\sim(U\\mid y).$$\n\nThe pivot strategy is to choose a non-zero entry in the leftmost usable column, move it into pivot position if needed, then clear entries below it. Repeat on the submatrix down and to the right.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000108",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.4-T",
      title: "Subtopic: transformation to reduced row-echelon form",
      order: 108,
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
        "00000007-0000-4000-8000-000000001071",
        "00000007-0000-4000-8000-000000001072",
        "00000007-0000-4000-8000-000000001073",
        "00000007-0000-4000-8000-000000001074",
        "00000007-0000-4000-8000-000000001075"
      ],
      lessonMarkdown:
        "What this means:\nTo transform echelon form into reduced row-echelon form, work upward from the lowest non-zero row. Scale each pivot row so the pivot is $1$, then clear the entries above that pivot. RREF is especially useful because it displays leading variables directly in terms of free variables.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000109",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.4-C",
      title: "Worked examples: Gaussian elimination",
      order: 109,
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
        "00000007-0000-4000-8000-000000001081",
        "00000007-0000-4000-8000-000000001082",
        "00000007-0000-4000-8000-000000001083",
        "00000007-0000-4000-8000-000000001084",
        "00000007-0000-4000-8000-000000001085"
      ],
      lessonMarkdown:
        "What this means:\nAfter echelon form, solve from the bottom row upward. If a leading variable appears, solve for it. If a variable has no pivot column, assign it a parameter. If a row reads $0=\\alpha$ with $\\alpha\\neq0$, stop: the system is inconsistent.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000110",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.5-H",
      title: "Theorem/proposition family: deducing solubility from row-echelon form",
      order: 110,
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
        "00000007-0000-4000-8000-000000001091",
        "00000007-0000-4000-8000-000000001092",
        "00000007-0000-4000-8000-000000001093",
        "00000007-0000-4000-8000-000000001094",
        "00000007-0000-4000-8000-000000001095"
      ],
      lessonMarkdown:
        "What this means:\nRow-echelon form is a final structural MRI of the system.\n\nA perfect staircase of pivot $1$s means a perfectly rigid, locked structure — a unique solution.\n\nA row that collapses to all zeros is a redundant constraint — a free variable acting like a mechanical hinge, giving infinitely many solutions.\n\nA row of zeros equalling a non-zero number says $0 = \\text{nonzero}$, which is impossible, so there is no solution.\n\n$$\\text{augmented column is a pivot column}\\ \\iff\\ \\text{no solution}.$$\n\nIn a Maple-style terminal, run `LinearSolve(A, b)`; free variables come back as parameters like `_t1` and `_t2`.\n\nReading off these cases tells you at a glance whether a system has one solution, infinitely many, or none.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.5-C",
      title: "Worked examples: diagnose consistency from echelon form",
      order: 111,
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
        "00000007-0000-4000-8000-000000001101",
        "00000007-0000-4000-8000-000000001102",
        "00000007-0000-4000-8000-000000001103",
        "00000007-0000-4000-8000-000000001104",
        "00000007-0000-4000-8000-000000001105"
      ],
      lessonMarkdown:
        "What this means:\nA consistent system with free variables has infinitely many solutions. The number of parameters equals the number of non-leading variable columns. A consistent system with every variable column leading has exactly one solution.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.6-T",
      title: "Topic: parameter-dependent right-hand sides and consistency conditions",
      order: 112,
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
        "00000007-0000-4000-8000-000000001111",
        "00000007-0000-4000-8000-000000001112",
        "00000007-0000-4000-8000-000000001113",
        "00000007-0000-4000-8000-000000001114",
        "00000007-0000-4000-8000-000000001115"
      ],
      lessonMarkdown:
        "What this means:\nSometimes the right-hand side $b$ carries unknown symbols instead of fixed numbers.\n\nRow-reduce the augmented ledger $(A\\mid b)$ exactly as you always would.\n\nA zero row appearing in the coefficient part forces a consistency condition on $b$.\n\n$$\\text{zero row}=0\\ \\Rightarrow\\ \\text{a condition }b\\text{ must satisfy}.$$\n\nIf that condition holds, the structure is buildable and you solve the rest with the usual pivot logic.\n\nIn a Maple-style terminal, `LinearSolve(A, b)` carries the symbolic $b$ straight through the reduction.\n\nEngineers use this to find which load profiles a partly fixed structure can actually carry.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.6-C",
      title: "Worked examples: find conditions on b for solvability",
      order: 113,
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
        "00000007-0000-4000-8000-000000001121",
        "00000007-0000-4000-8000-000000001122",
        "00000007-0000-4000-8000-000000001123",
        "00000007-0000-4000-8000-000000001124",
        "00000007-0000-4000-8000-000000001125"
      ],
      lessonMarkdown:
        "What this means:\nAfter finding consistency conditions, continue solving in terms of the remaining symbols. If the system is consistent but has a free variable, use a parameter for the free variable and write the full solution set.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.7-H",
      title: "Theorem/proposition family: general properties of the solution of Ax = b",
      order: 114,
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
        "00000007-0000-4000-8000-000000001131",
        "00000007-0000-4000-8000-000000001132",
        "00000007-0000-4000-8000-000000001133",
        "00000007-0000-4000-8000-000000001134",
        "00000007-0000-4000-8000-000000001135"
      ],
      lessonMarkdown:
        "What this means:\nEvery solution of a consistent system has a rigid two-part structure.\n\n$$x=x_p+x_h.$$\n\nThe particular solution $x_p$ is one fixed configuration that satisfies the loads $Ax=b$.\n\nThe homogeneous part $x_h$ solves $Ax=0$ — it is the free play, the directions the structure can shift without breaking any constraint.\n\nA locked structure has only the zero homogeneous part; a hinged one carries a whole parametric family.\n\nIn a Maple-style terminal, `LinearSolve(A, b)` returns this directly, with the free play tagged by parameters like `_t1` and `_t2`.\n\nThis split is why a consistent system has either exactly one solution or a whole parallel family of them.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.7-C",
      title:
        "Worked examples: express general solution sets and relate Ax = b to Ax = 0",
      order: 115,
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
        "00000007-0000-4000-8000-000000001141",
        "00000007-0000-4000-8000-000000001142",
        "00000007-0000-4000-8000-000000001143",
        "00000007-0000-4000-8000-000000001144",
        "00000007-0000-4000-8000-000000001145"
      ],
      lessonMarkdown:
        "What this means:\nWhen a system is consistent with free variables, separate one particular solution from the homogeneous directions:\n\n$$x=x_p+\\lambda_1v_1+\\cdots+\\lambda_kv_k.$$\n\nThis format makes the geometry visible: a point plus direction vectors.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000116",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.8-A",
      title:
        "Applications: geometry, chemical engineering mixture/balance problems, and economics/input-outp...",
      order: 116,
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
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153"
      ],
      lessonMarkdown:
        "What this means:\nReal engineering systems — traffic grids, chemical reactions, electrical networks — are massive matrices.\n\nEvery application follows the same pipeline: choose unknowns, translate each constraint into a linear equation, and assemble $Ax=b$.\n\n$$\\text{model}\\ \\longrightarrow\\ Ax=b\\ \\longrightarrow\\ \\text{solve}\\ \\longrightarrow\\ \\text{interpret}.$$\n\nProduction mixtures, current flows, and traffic counts differ in story, never in algebra.\n\nYou cannot route a 50-variable pipeline by hand.\n\nIn a Maple-style terminal, build the augmented ledger and let `LinearSolve(A, b)` route the exact numerical flow.\n\nThis is how engineers diagnose the structural integrity and flow of a full network.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000117",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.8-C",
      title:
        "Worked examples: model real scenarios as linear systems and interpret solution parameters",
      order: 117,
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
        "00000007-0000-4000-8000-000000001161",
        "00000007-0000-4000-8000-000000001162",
        "00000007-0000-4000-8000-000000001163",
        "00000007-0000-4000-8000-000000001164",
        "00000007-0000-4000-8000-000000001165"
      ],
      lessonMarkdown:
        "What this means:\nSolving the equations is not the last step in an application. Interpret the values: hours cannot be negative, production can be impossible, and a free parameter may represent a family of feasible schedules. A mathematically consistent system can still give an unrealistic applied answer.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000118",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.9-A",
      title:
        "Application: Maple commands for augmented matrices, row reduction, and solving systems",
      order: 118,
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
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173"
      ],
      lessonMarkdown:
        "What this means:\nThe Maple matrix terminal is a master network diagnostics console.\n\nIt mirrors the hand workflow exactly — only faster and at scale.\n\nBuild the ledger row by row, then augment the coefficient matrix with its right-hand side.\n\n$$(A\\mid b)\\ \\longrightarrow\\ \\texttt{ReducedRowEchelonForm}.$$\n\nUse `Matrix([[a, b], [c, d]])` to enter rows, `RowOperation(A, [i, j])` for a single tuning step, and `ReducedRowEchelonForm(A)` for the full sweep.\n\nRead the pivots and consistency yourself — the terminal computes, but you diagnose.\n\nThis precision is what lets engineers reduce a 50-variable network without a single arithmetic slip.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000119",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A4.P-Q",
      title:
        "Practice categories: systems, augmented matrices, row operations, Gaussian elimination, RREF, consiste...",
      order: 119,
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
        "00000007-0000-4000-8000-000000001181",
        "00000007-0000-4000-8000-000000001182",
        "00000007-0000-4000-8000-000000001183"
      ],
      lessonMarkdown:
        "What this means:\nChapter 4 practice is the master network diagnostics terminal.\n\nTranslation, row operations, echelon classification, parameter systems, and applications all converge here.\n\n$$(A\\mid b)\\ \\longrightarrow\\ \\operatorname{REF}\\ \\longrightarrow\\ \\text{classify}\\ \\longrightarrow\\ \\text{solve or interpret}.$$\n\nAlways state the verdict — inconsistent, a unique solution, or infinitely many solutions.\n\nTreat unique as a rigid locked truss, infinite as a hinged mechanism, and none as a shattered joint.\n\nIn a Maple-style terminal, chain `Matrix([[a, b], [c, d]])`, `RowOperation(A, [i, j])`, and `ReducedRowEchelonForm(A)` without a dropped bracket.\n\nThis is how an engineer certifies the structural status of a full linear network before sign-off.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000098",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
      inventoryCode: "A4.1-T",
      kind: "definition",
      title: "A4.1 Linear Equations and Solution Sets",
      bodyMarkdown:
        "What this means:\nA system of linear equations is just a list of physical constraints on a system.\n\nEach equation is one rigid rule the system must obey.\n\nA linear equation keeps every unknown to the first power, never multiplied together.\n\n$$a_1x_1+\\cdots+a_nx_n=b.$$\n\nThe solution set is every combination of values that satisfies all the constraints at once.\n\nIn a Maple-style terminal, you will soon store these as matrix arrays — rows in square brackets, like `Matrix([[a, b], [c, d]])`.\n\nThe same idea models real problems like mixing ingredients to a target or balancing currents in a circuit.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a list of house rules everyone must follow at the same time, like 'apples plus oranges must total 10'. A linear equation is one such rule where the unknowns only appear to the first power and are never multiplied together, such as $a_1x_1+\\cdots+a_nx_n=b$. A system is several of these rules at once, and a solution is any set of values that obeys every rule simultaneously.\n\nWhy this matters:\nAlmost every real model of mixtures, currents, or flows boils down to such a system, so this is the starting point for solving all of them.",
      bodyLatex: "a_1x_1+\\cdots+a_nx_n=b",
      visualDirective:
        "Add and remove equations on the constraint deck and watch each one draw its line or plane — the solution is wherever every constraint surface intersects at once.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-two-line-system",
      questionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972",
        "00000007-0000-4000-8000-000000000973",
        "00000007-0000-4000-8000-000000000974",
        "00000007-0000-4000-8000-000000000975"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000099",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      inventoryCode: "A4.1-D",
      kind: "definition",
      title: "A4.1 Linear Equation, Solution, and System",
      bodyMarkdown:
        "What this means:\nA solution of a linear equation or system is a complete assignment of all unknowns that makes every equation true. For $n$ unknowns, write solutions as vectors in $\\mathbb{R}^n$. A system is consistent if at least one solution exists and inconsistent if no solution exists.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a list of house rules everyone must follow at the same time, like 'apples plus oranges must total 10'. A linear equation is one such rule where the unknowns only appear to the first power and are never multiplied together, such as $a_1x_1+\\cdots+a_nx_n=b$. A system is several of these rules at once, and a solution is any set of values that obeys every rule simultaneously.\n\nWhy this matters:\nAlmost every real model of mixtures, currents, or flows boils down to such a system, so this is the starting point for solving all of them.",
      bodyLatex: "x\\in\\mathbb{R}^n",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-two-line-system",
      questionIds: [
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983",
        "00000007-0000-4000-8000-000000000984",
        "00000007-0000-4000-8000-000000000985"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000100",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      inventoryCode: "A4.1-C",
      kind: "computation",
      title: "A4.1 Classifying Small Systems",
      bodyMarkdown:
        "What this means:\nFor small systems, always classify the solution set after solving. Two equations in two variables can represent parallel lines, intersecting lines, or the same line. In three variables, pairs of planes can have no intersection, a line of intersection, or the same plane.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a list of house rules everyone must follow at the same time, like 'apples plus oranges must total 10'. A linear equation is one such rule where the unknowns only appear to the first power and are never multiplied together, such as $a_1x_1+\\cdots+a_nx_n=b$. A system is several of these rules at once, and a solution is any set of values that obeys every rule simultaneously.\n\nWhy this matters:\nAlmost every real model of mixtures, currents, or flows boils down to such a system, so this is the starting point for solving all of them.",
      bodyLatex:
        "\\text{no solution}\\quad\\text{unique solution}\\quad\\text{infinitely many solutions}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.1",
          note: "A4.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-two-line-system",
      questionIds: [
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993",
        "00000007-0000-4000-8000-000000000994",
        "00000007-0000-4000-8000-000000000995"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      inventoryCode: "A4.2-D",
      kind: "definition",
      title: "A4.2 Systems, Coefficient Matrices, and Augmented Matrices",
      bodyMarkdown:
        "What this means:\nA matrix is not a mindless grid of numbers — it is a master constraint ledger.\n\nAn augmented matrix strips away the messy variable letters and tracks only the pure load-bearing coefficients.\n\nEach row is a single physical rule the system must obey.\n\nEach column tracks how much one specific component contributes to every rule.\n\n$$Ax=b\\quad\\longrightarrow\\quad (A\\mid b).$$\n\nIn a Maple-style terminal, build the ledger row by row with `Matrix([[a, b], [c, d]])`, or use the angle-bracket shorthand `<a, b ; c, d>`.\n\nThis compact table is what lets you solve large systems by clean, mechanical bookkeeping.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nWriting the same equations over and over wastes effort, so we strip out the $x$, $y$, $z$ letters and keep only the numbers in a neat grid. Each row of this grid is one equation; each column tracks one unknown. We tack the right-hand answers on as an extra column, written $(A\\mid b)$, so the whole system lives in one tidy table called an augmented matrix.\n\nWhy this matters:\nPacking a system into one grid of numbers is what makes it possible to solve large systems by clean, mechanical bookkeeping instead of juggling letters.",
      bodyLatex: "(A\\mid b)",
      visualDirective:
        "Toggle the view from Algebraic Mode to Matrix Mode. Watch how the x, y, and z variables fade out, allowing the raw coefficient weights to cleanly snap into their rigid column-and-row ledger slots.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-matrix-notation",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      inventoryCode: "A4.2-C",
      kind: "computation",
      title: "A4.2 Translating Between Systems and Matrices",
      bodyMarkdown:
        "What this means:\nMatrix notation is compact, but it hides variable names. When translating, keep a fixed variable order and include zero coefficients. Omitting a zero column changes the system.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nWriting the same equations over and over wastes effort, so we strip out the $x$, $y$, $z$ letters and keep only the numbers in a neat grid. Each row of this grid is one equation; each column tracks one unknown. We tack the right-hand answers on as an extra column, written $(A\\mid b)$, so the whole system lives in one tidy table called an augmented matrix.\n\nWhy this matters:\nPacking a system into one grid of numbers is what makes it possible to solve large systems by clean, mechanical bookkeeping instead of juggling letters.",
      bodyLatex: "\\begin{pmatrix}1&0&2&4\\\\3&-1&0&5\\end{pmatrix}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-matrix-notation",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      inventoryCode: "A4.3-D",
      kind: "definition",
      title: "A4.3 Elementary Row Operations",
      bodyMarkdown:
        "What this means:\nElementary row operations — swapping, scaling, adding rows — are non-destructive tuning adjustments.\n\nThey let you manipulate the ledger to expose its core dependencies without ever breaking the original physics.\n\n$$R_i\\leftrightarrow R_j,\\qquad R_i\\mapsto\\lambda R_i,\\qquad R_i\\mapsto R_i+\\lambda R_j.$$\n\nEvery operation must sweep the whole row, including the augmented column.\n\nThe underlying solution set never changes — you are only re-describing the same structure.\n\nIn a Maple-style terminal, apply one with `RowOperation(A, [i, j])`, or jump straight to the answer with `ReducedRowEchelonForm(A)`.\n\nThese moves let you simplify a messy system step by step until you can read the solution off directly.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of tidying a system of equations using only moves that don't change the answer, like rearranging a recipe without changing the dish. You are allowed exactly three: swap two rows, multiply a whole row by a non-zero number, or add a multiple of one row to another, that is $R_i\\leftrightarrow R_j$, $R_i\\mapsto\\lambda R_i$, and $R_i\\mapsto R_i+\\lambda R_j$. The key rule is each move must hit the entire row, including the answer column.\n\nWhy this matters:\nThese safe moves let you simplify a messy system step by step down to one you can read the solution straight off of, without ever altering what the solution is.",
      bodyLatex:
        "R_i\\leftrightarrow R_j,\\quad R_i\\mapsto \\lambda R_i,\\quad R_i\\mapsto R_i+\\lambda R_j",
      visualDirective:
        "Drag the row-operation slider. Notice how scaling a row or adding it to another changes the raw numbers on the ledger, but the intersecting 3D solution point on the HUD remains absolutely locked in place — the physical geometry never changes.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-row-ops",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      inventoryCode: "A4.3-H",
      kind: "theorem",
      title: "A4.3 Why Row Operations Preserve Solutions",
      bodyMarkdown:
        "What this means:\nElementary row operations preserve the solution set because each new equation is logically equivalent to the old collection of equations. Interchanging only changes order. Multiplying by a non-zero scalar does not change the equation. Adding a multiple of one equation to another can be reversed by adding the opposite multiple.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of tidying a system of equations using only moves that don't change the answer, like rearranging a recipe without changing the dish. You are allowed exactly three: swap two rows, multiply a whole row by a non-zero number, or add a multiple of one row to another, that is $R_i\\leftrightarrow R_j$, $R_i\\mapsto\\lambda R_i$, and $R_i\\mapsto R_i+\\lambda R_j$. The key rule is each move must hit the entire row, including the answer column.\n\nWhy this matters:\nThese safe moves let you simplify a messy system step by step down to one you can read the solution straight off of, without ever altering what the solution is.",
      bodyLatex: "\\text{old system}\\iff\\text{new system}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-row-ops",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      inventoryCode: "A4.3-C",
      kind: "computation",
      title: "A4.3 Row Operation Practice",
      bodyMarkdown:
        "What this means:\nMost A4 arithmetic errors happen during row operations. Work row by row and never update two dependent rows simultaneously unless you are certain each new row uses the old matrix. For exams, show the operation over the arrow and the resulting matrix underneath.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of tidying a system of equations using only moves that don't change the answer, like rearranging a recipe without changing the dish. You are allowed exactly three: swap two rows, multiply a whole row by a non-zero number, or add a multiple of one row to another, that is $R_i\\leftrightarrow R_j$, $R_i\\mapsto\\lambda R_i$, and $R_i\\mapsto R_i+\\lambda R_j$. The key rule is each move must hit the entire row, including the answer column.\n\nWhy this matters:\nThese safe moves let you simplify a messy system step by step down to one you can read the solution straight off of, without ever altering what the solution is.",
      bodyLatex: "R_2\\mapsto R_2+R_1",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-row-ops",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      inventoryCode: "A4.4-D",
      kind: "definition",
      title: "A4.4 Pivots, Echelon Form, RREF, and Free Variables",
      bodyMarkdown:
        "What this means:\nGaussian elimination is sweeping a radar from the top of the ledger to the bottom.\n\nIt isolates one variable per column until the system is completely unmasked.\n\nA leading entry — a pivot — is the first non-zero number in a row.\n\nRow-echelon form drops the zero rows to the bottom and steps the pivots strictly rightward as you go down.\n\n$$\\operatorname{REF}\\ \\longrightarrow\\ \\operatorname{RREF}.$$\n\nReduced row-echelon form goes further — every pivot is a clean $1$ and the only non-zero entry in its column.\n\nIn a Maple-style terminal, run the full sweep with `ReducedRowEchelonForm(A)` and read the pivot and free columns off the result.\n\nAny column without a pivot is a free variable — a mechanical hinge the structure can still swing on.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine tidying a messy stack of equations into a clean staircase, one step per variable. You add, swap, and scale whole rows until each row's first non-zero number (its 'pivot') sits further right than the row above. That staircase is row-echelon form; pushing it further so every pivot is a $1$ that is alone in its column gives reduced row-echelon form, where the answers practically read themselves off. A column with no pivot is a 'free' variable you get to choose, and as long as the system isn't contradictory, that free choice means infinitely many solutions.\n\nWhy this matters:\nThis is the one reliable recipe for solving any linear system, no matter how many unknowns, and it tells you instantly whether the answer is single, infinite, or impossible.",
      bodyLatex: "\\operatorname{REF}\\to\\operatorname{RREF}",
      visualDirective:
        "Step the elimination radar down the ledger row by row. Watch each pass zero out a column below the pivot until every variable is cleanly isolated on its own staircase step.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-gaussian",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      inventoryCode: "A4.4-T",
      kind: "computation",
      title: "A4.4 Gaussian Elimination",
      bodyMarkdown:
        "What this means:\nGaussian elimination uses row swaps and row replacement operations to convert an augmented matrix into row-echelon form:\n\n$$(A\\mid b)\\sim(U\\mid y).$$\n\nThe pivot strategy is to choose a non-zero entry in the leftmost usable column, move it into pivot position if needed, then clear entries below it. Repeat on the submatrix down and to the right.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine tidying a messy stack of equations into a clean staircase, one step per variable. You add, swap, and scale whole rows until each row's first non-zero number (its 'pivot') sits further right than the row above. That staircase is row-echelon form; pushing it further so every pivot is a $1$ that is alone in its column gives reduced row-echelon form, where the answers practically read themselves off. A column with no pivot is a 'free' variable you get to choose, and as long as the system isn't contradictory, that free choice means infinitely many solutions.\n\nWhy this matters:\nThis is the one reliable recipe for solving any linear system, no matter how many unknowns, and it tells you instantly whether the answer is single, infinite, or impossible.",
      bodyLatex: "(A\\mid b)\\sim(U\\mid y)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-gaussian",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      inventoryCode: "A4.4-T",
      kind: "computation",
      title: "A4.4 Reducing to RREF",
      bodyMarkdown:
        "What this means:\nTo transform echelon form into reduced row-echelon form, work upward from the lowest non-zero row. Scale each pivot row so the pivot is $1$, then clear the entries above that pivot. RREF is especially useful because it displays leading variables directly in terms of free variables.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine tidying a messy stack of equations into a clean staircase, one step per variable. You add, swap, and scale whole rows until each row's first non-zero number (its 'pivot') sits further right than the row above. That staircase is row-echelon form; pushing it further so every pivot is a $1$ that is alone in its column gives reduced row-echelon form, where the answers practically read themselves off. A column with no pivot is a 'free' variable you get to choose, and as long as the system isn't contradictory, that free choice means infinitely many solutions.\n\nWhy this matters:\nThis is the one reliable recipe for solving any linear system, no matter how many unknowns, and it tells you instantly whether the answer is single, infinite, or impossible.",
      bodyLatex: "RREF(A\\mid b)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-gaussian",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      inventoryCode: "A4.4-C",
      kind: "computation",
      title: "A4.4 Solving by Elimination, RREF, and Back-Substitution",
      bodyMarkdown:
        "What this means:\nAfter echelon form, solve from the bottom row upward. If a leading variable appears, solve for it. If a variable has no pivot column, assign it a parameter. If a row reads $0=\\alpha$ with $\\alpha\\neq0$, stop: the system is inconsistent.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine tidying a messy stack of equations into a clean staircase, one step per variable. You add, swap, and scale whole rows until each row's first non-zero number (its 'pivot') sits further right than the row above. That staircase is row-echelon form; pushing it further so every pivot is a $1$ that is alone in its column gives reduced row-echelon form, where the answers practically read themselves off. A column with no pivot is a 'free' variable you get to choose, and as long as the system isn't contradictory, that free choice means infinitely many solutions.\n\nWhy this matters:\nThis is the one reliable recipe for solving any linear system, no matter how many unknowns, and it tells you instantly whether the answer is single, infinite, or impossible.",
      bodyLatex: "x_1,x_2,\\ldots,x_n",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.4",
          note: "A4.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-gaussian",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      inventoryCode: "A4.5-H",
      kind: "theorem",
      title: "A4.5 Solubility from Echelon Form",
      bodyMarkdown:
        "What this means:\nRow-echelon form is a final structural MRI of the system.\n\nA perfect staircase of pivot $1$s means a perfectly rigid, locked structure — a unique solution.\n\nA row that collapses to all zeros is a redundant constraint — a free variable acting like a mechanical hinge, giving infinitely many solutions.\n\nA row of zeros equalling a non-zero number says $0 = \\text{nonzero}$, which is impossible, so there is no solution.\n\n$$\\text{augmented column is a pivot column}\\ \\iff\\ \\text{no solution}.$$\n\nIn a Maple-style terminal, run `LinearSolve(A, b)`; free variables come back as parameters like `_t1` and `_t2`.\n\nReading off these cases tells you at a glance whether a system has one solution, infinitely many, or none.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nOnce your system is in echelon form, you don't even need to finish solving to know its fate, like reading a medical scan for a clear verdict. A clean full staircase of pivots means exactly one solution. A pivot-free column means a free choice and so infinitely many solutions. But a row that reads $0 = 5$ (all zeros on the left equalling something non-zero) is a flat-out lie, so there is no solution at all: $$\\text{augmented column has a pivot}\\iff\\text{no solution}.$$\n\nWhy this matters:\nIt lets you classify a system as unique, infinite, or impossible just by glancing at the reduced form, before doing any back-substitution.",
      bodyLatex: "\\text{right-hand column leading}\\iff\\text{no solution}",
      visualDirective:
        "Analyze the three matrix holograms. Watch the rigid locked truss (unique), the swinging mechanical hinge (free variable), and the shattered beam joint (inconsistent state) based on their bottom-row echelon readouts.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-solubility",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      inventoryCode: "A4.5-C",
      kind: "computation",
      title: "A4.5 Diagnosing Unique, Infinite, and No-Solution Cases",
      bodyMarkdown:
        "What this means:\nA consistent system with free variables has infinitely many solutions. The number of parameters equals the number of non-leading variable columns. A consistent system with every variable column leading has exactly one solution.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nOnce your system is in echelon form, you don't even need to finish solving to know its fate, like reading a medical scan for a clear verdict. A clean full staircase of pivots means exactly one solution. A pivot-free column means a free choice and so infinitely many solutions. But a row that reads $0 = 5$ (all zeros on the left equalling something non-zero) is a flat-out lie, so there is no solution at all: $$\\text{augmented column has a pivot}\\iff\\text{no solution}.$$\n\nWhy this matters:\nIt lets you classify a system as unique, infinite, or impossible just by glancing at the reduced form, before doing any back-substitution.",
      bodyLatex: "\\#\\text{parameters}=\\#\\text{non-leading variable columns}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-solubility",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      inventoryCode: "A4.6-T",
      kind: "definition",
      title: "A4.6 Systems with Indeterminate Right-Hand Sides",
      bodyMarkdown:
        "What this means:\nSometimes the right-hand side $b$ carries unknown symbols instead of fixed numbers.\n\nRow-reduce the augmented ledger $(A\\mid b)$ exactly as you always would.\n\nA zero row appearing in the coefficient part forces a consistency condition on $b$.\n\n$$\\text{zero row}=0\\ \\Rightarrow\\ \\text{a condition }b\\text{ must satisfy}.$$\n\nIf that condition holds, the structure is buildable and you solve the rest with the usual pivot logic.\n\nIn a Maple-style terminal, `LinearSolve(A, b)` carries the symbolic $b$ straight through the reduction.\n\nEngineers use this to find which load profiles a partly fixed structure can actually carry.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nNow the right-hand side $b$ isn't fixed numbers but contains unknown letters, like building a shelf for a box whose weight you don't know yet. You row-reduce the combined table $(A\\mid b)$ exactly as usual, carrying those letters along. If a row on the left collapses to all zeros, the matching right side must also be zero, which forces a condition on $b$. Only $b$ values meeting that condition give a solvable system.\n\nWhy this matters:\nIt tells you in advance which right-hand sides a system can handle, instead of re-solving from scratch for every new $b$.",
      bodyLatex: "Ax=b",
      visualDirective:
        "Slide the symbolic load values on the right-hand panel. Watch the consistency gauge flip from BUILDABLE to IMPOSSIBLE the moment the load profile violates the structure's zero-row condition.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-general-solution",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      inventoryCode: "A4.6-C",
      kind: "computation",
      title: "A4.6 Solving Parameter Right-Hand-Side Systems",
      bodyMarkdown:
        "What this means:\nAfter finding consistency conditions, continue solving in terms of the remaining symbols. If the system is consistent but has a free variable, use a parameter for the free variable and write the full solution set.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nNow the right-hand side $b$ isn't fixed numbers but contains unknown letters, like building a shelf for a box whose weight you don't know yet. You row-reduce the combined table $(A\\mid b)$ exactly as usual, carrying those letters along. If a row on the left collapses to all zeros, the matching right side must also be zero, which forces a condition on $b$. Only $b$ values meeting that condition give a solvable system.\n\nWhy this matters:\nIt tells you in advance which right-hand sides a system can handle, instead of re-solving from scratch for every new $b$.",
      bodyLatex: "b_2-2b_1=0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-general-solution",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      inventoryCode: "A4.7-H",
      kind: "theorem",
      title: "A4.7 General Solution Structure of $Ax=b$",
      bodyMarkdown:
        "What this means:\nEvery solution of a consistent system has a rigid two-part structure.\n\n$$x=x_p+x_h.$$\n\nThe particular solution $x_p$ is one fixed configuration that satisfies the loads $Ax=b$.\n\nThe homogeneous part $x_h$ solves $Ax=0$ — it is the free play, the directions the structure can shift without breaking any constraint.\n\nA locked structure has only the zero homogeneous part; a hinged one carries a whole parametric family.\n\nIn a Maple-style terminal, `LinearSolve(A, b)` returns this directly, with the free play tagged by parameters like `_t1` and `_t2`.\n\nThis split is why a consistent system has either exactly one solution or a whole parallel family of them.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nEvery solution splits neatly into two parts, like a parked car (a fixed spot) plus all the ways it could still roll along a slope. Write it as $$x = x_p + x_h,$$ where $x_p$ is one particular solution that satisfies $Ax=b$, and $x_h$ is anything solving $Ax=0$, the 'wiggle room'. If the only wiggle is zero, the solution is unique; if there's a whole family of wiggles, there are infinitely many solutions sharing the same shape.\n\nWhy this matters:\nIt explains why systems have either exactly one answer or a whole parallel family, and lets you describe every solution by finding just one plus the free directions.",
      bodyLatex: "x=x_p+x_h",
      visualDirective:
        "Lock the particular-solution anchor in place, then drag the free-variable parameters. Watch the solution point glide along the homogeneous hinge directions without ever violating a constraint.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-homogeneous",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      inventoryCode: "A4.7-C",
      kind: "computation",
      title: "A4.7 Writing General Solution Sets",
      bodyMarkdown:
        "What this means:\nWhen a system is consistent with free variables, separate one particular solution from the homogeneous directions:\n\n$$x=x_p+\\lambda_1v_1+\\cdots+\\lambda_kv_k.$$\n\nThis format makes the geometry visible: a point plus direction vectors.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nEvery solution splits neatly into two parts, like a parked car (a fixed spot) plus all the ways it could still roll along a slope. Write it as $$x = x_p + x_h,$$ where $x_p$ is one particular solution that satisfies $Ax=b$, and $x_h$ is anything solving $Ax=0$, the 'wiggle room'. If the only wiggle is zero, the solution is unique; if there's a whole family of wiggles, there are infinitely many solutions sharing the same shape.\n\nWhy this matters:\nIt explains why systems have either exactly one answer or a whole parallel family, and lets you describe every solution by finding just one plus the free directions.",
      bodyLatex: "x=x_p+\\lambda_1v_1+\\cdots+\\lambda_kv_k",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-homogeneous",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      inventoryCode: "A4.8-A",
      kind: "application",
      title: "A4.8 Linear-System Applications",
      bodyMarkdown:
        "What this means:\nReal engineering systems — traffic grids, chemical reactions, electrical networks — are massive matrices.\n\nEvery application follows the same pipeline: choose unknowns, translate each constraint into a linear equation, and assemble $Ax=b$.\n\n$$\\text{model}\\ \\longrightarrow\\ Ax=b\\ \\longrightarrow\\ \\text{solve}\\ \\longrightarrow\\ \\text{interpret}.$$\n\nProduction mixtures, current flows, and traffic counts differ in story, never in algebra.\n\nYou cannot route a 50-variable pipeline by hand.\n\nIn a Maple-style terminal, build the augmented ledger and let `LinearSolve(A, b)` route the exact numerical flow.\n\nThis is how engineers diagnose the structural integrity and flow of a full network.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nTraffic at intersections, currents in a circuit, mixing chemicals, these all look like different stories but have the same skeleton. The trick is always: name your unknowns, turn each rule or balance into one linear equation, and stack them into $Ax=b$. $$\\text{real problem}\\;\\to\\;Ax=b\\;\\to\\;\\text{solve}\\;\\to\\;\\text{interpret}.$$ Then you solve the matrix and translate the numbers back into the real answer (cars per hour, amps, grams).\n\nWhy this matters:\nIt shows that one method handles a huge range of real-world problems, so learning to set up $Ax=b$ pays off everywhere.",
      bodyLatex: "Ax=b",
      visualDirective:
        "Adjust the inflow values on the network grid. Watch the matrix terminal re-route the numerical flow through every node so all the junction constraints stay balanced.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-application",
      questionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000117",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      inventoryCode: "A4.8-C",
      kind: "computation",
      title: "A4.8 Interpreting Application Solutions",
      bodyMarkdown:
        "What this means:\nSolving the equations is not the last step in an application. Interpret the values: hours cannot be negative, production can be impossible, and a free parameter may represent a family of feasible schedules. A mathematically consistent system can still give an unrealistic applied answer.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nTraffic at intersections, currents in a circuit, mixing chemicals, these all look like different stories but have the same skeleton. The trick is always: name your unknowns, turn each rule or balance into one linear equation, and stack them into $Ax=b$. $$\\text{real problem}\\;\\to\\;Ax=b\\;\\to\\;\\text{solve}\\;\\to\\;\\text{interpret}.$$ Then you solve the matrix and translate the numbers back into the real answer (cars per hour, amps, grams).\n\nWhy this matters:\nIt shows that one method handles a huge range of real-world problems, so learning to set up $Ax=b$ pays off everywhere.",
      bodyLatex: "x\\geq0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a4-application",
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
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      inventoryCode: "A4.9-A",
      kind: "application",
      title: "A4.9 Maple-Style Matrix Reduction Workflow",
      bodyMarkdown:
        "What this means:\nThe Maple matrix terminal is a master network diagnostics console.\n\nIt mirrors the hand workflow exactly — only faster and at scale.\n\nBuild the ledger row by row, then augment the coefficient matrix with its right-hand side.\n\n$$(A\\mid b)\\ \\longrightarrow\\ \\texttt{ReducedRowEchelonForm}.$$\n\nUse `Matrix([[a, b], [c, d]])` to enter rows, `RowOperation(A, [i, j])` for a single tuning step, and `ReducedRowEchelonForm(A)` for the full sweep.\n\nRead the pivots and consistency yourself — the terminal computes, but you diagnose.\n\nThis precision is what lets engineers reduce a 50-variable network without a single arithmetic slip.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is about handing the row-reduction grunt work to Maple, a computer-algebra program, the way you'd use a calculator instead of doing long division by hand. You type the matrix in row by row, then ask Maple to do the sweep for you. The key commands are $\\texttt{Matrix([[a,b],[c,d]])}$ to enter it and $\\texttt{ReducedRowEchelonForm(A)}$ to reduce it; $\\texttt{RowOperation(A,[i,j])}$ does a single step if you want to go slowly. The computer crunches the arithmetic, but you still read off the pivots and decide what the answer means.\n\nWhy this matters:\nIt frees you from arithmetic slips on big systems, so you can handle 50-variable problems and focus on interpreting the result.",
      bodyLatex: "\\texttt{GaussianElimination},\\quad\\texttt{ReducedRowEchelonForm}",
      visualDirective:
        "Use the interactive console macro chart below to practice building a 3x4 augmented matrix, applying a row swap, and executing the echelon reduction before submitting the final system status.",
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
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000119",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      inventoryCode: "A4.P-Q",
      kind: "computation",
      title: "A4.P Chapter 4 Problem Strategy",
      bodyMarkdown:
        "What this means:\nChapter 4 practice is the master network diagnostics terminal.\n\nTranslation, row operations, echelon classification, parameter systems, and applications all converge here.\n\n$$(A\\mid b)\\ \\longrightarrow\\ \\operatorname{REF}\\ \\longrightarrow\\ \\text{classify}\\ \\longrightarrow\\ \\text{solve or interpret}.$$\n\nAlways state the verdict — inconsistent, a unique solution, or infinitely many solutions.\n\nTreat unique as a rigid locked truss, infinite as a hinged mechanism, and none as a shattered joint.\n\nIn a Maple-style terminal, chain `Matrix([[a, b], [c, d]])`, `RowOperation(A, [i, j])`, and `ReducedRowEchelonForm(A)` without a dropped bracket.\n\nThis is how an engineer certifies the structural status of a full linear network before sign-off.\n\nWhy this matters:\nLinear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Write the augmented matrix, row-reduce systematically, then read consistency and parameters.\n\nSmall example to anchor it:\nA row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.\n\nCommon trap:\nDeclaring no solution before checking the final row condition.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $Ax=b$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is the mixed practice set for the whole chapter, like a sport's match after weeks of drilling separate skills. A problem won't tell you which technique to use, so first set it up as $(A\\mid b)$ and reduce to echelon form, then read the verdict. $$(A\\mid b)\\to\\text{REF}\\to\\text{classify}\\to\\text{solve}.$$ Always state plainly which of the three cases you're in: no solution, exactly one, or infinitely many.\n\nWhy this matters:\nIt trains you to pick the right method on your own and to always commit to a clear verdict, which is exactly what exams test.",
      bodyLatex: "(A\\mid b)\\to\\operatorname{REF}\\to\\operatorname{solution}",
      visualDirective:
        "Use the interactive console macro chart below to build a 3x4 augmented matrix, apply a row swap, run the echelon reduction, and read off the final unique, infinite, or inconsistent verdict.",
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
        "00000007-0000-4000-8000-000000001181",
        "00000007-0000-4000-8000-000000001182",
        "00000007-0000-4000-8000-000000001183"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000098",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
      inventoryCode: "A4.1-T",
      title: "Parametrise a one-equation solution set",
      promptMarkdown: "Express the solutions of $x-2y=1$ parametrically.",
      stepsMarkdown: [
        "Choose a free parameter, say $y=\\lambda$.",
        "Solve for the leading variable: $x=2\\lambda+1$.",
        "Write the solution vector as $\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}$."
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
      id: "00000005-0000-4000-8000-000000000099",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      inventoryCode: "A4.1-D",
      title: "Test whether a vector is a solution",
      promptMarkdown:
        "Decide whether $\\begin{pmatrix}1\\\\2\\end{pmatrix}$ solves $3x-y=1$.",
      stepsMarkdown: [
        "Substitute $x=1$ and $y=2$ into the left side.",
        "$3(1)-2=1$.",
        "The result equals the right side."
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
      id: "00000005-0000-4000-8000-000000000100",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      inventoryCode: "A4.1-C",
      title: "Classify a dependent system",
      promptMarkdown: "Classify the system $x-2y=1$, $2x-4y=2$.",
      stepsMarkdown: [
        "The second equation is exactly twice the first.",
        "The two equations represent the same line.",
        "Let $y=\\lambda$, so $x=2\\lambda+1$."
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
      id: "00000005-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      inventoryCode: "A4.2-D",
      title: "Build an augmented matrix",
      promptMarkdown: "Write the augmented matrix for $x+2y-z=3$, $2x-y+4z=5$.",
      stepsMarkdown: [
        "Read coefficients in the order $x,y,z$.",
        "The first row is $1,2,-1\\mid3$.",
        "The second row is $2,-1,4\\mid5$."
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
      id: "00000005-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      inventoryCode: "A4.2-C",
      title: "Read equations from a matrix",
      promptMarkdown:
        "Read the system represented by $\\begin{pmatrix}1&0&2&4\\\\3&-1&0&5\\end{pmatrix}$ using variables $x_1,x_2,x_3$.",
      stepsMarkdown: [
        "The first row gives $x_1+0x_2+2x_3=4$.",
        "The second row gives $3x_1-x_2+0x_3=5$.",
        "Keep zero coefficients in mind even if they are not written in the equation."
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
      id: "00000005-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      inventoryCode: "A4.3-D",
      title: "Apply one row operation",
      promptMarkdown:
        "Apply $R_2\\mapsto R_2-2R_1$ to $\\begin{pmatrix}1&2&3\\\\2&5&8\\end{pmatrix}$.",
      stepsMarkdown: [
        "Keep row 1 unchanged: $(1,2,3)$.",
        "Compute row 2: $(2,5,8)-2(1,2,3)=(0,1,2)$.",
        "Write the new matrix."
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
      id: "00000005-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      inventoryCode: "A4.3-H",
      title: "Justify an equivalent system",
      promptMarkdown:
        "Explain why replacing equation $E_2$ by $E_2-3E_1$ preserves the solution set.",
      stepsMarkdown: [
        "Any solution satisfying $E_1$ and $E_2$ also satisfies $E_2-3E_1$.",
        "Conversely, from $E_1$ and $E_2-3E_1$, recover $E_2$ by adding $3E_1$.",
        "Therefore both systems have exactly the same solutions."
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
      id: "00000005-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      inventoryCode: "A4.3-C",
      title: "Avoid simultaneous-row mistakes",
      promptMarkdown:
        "Starting from $\\begin{pmatrix}1&2&5\\\\-1&-4&6\\end{pmatrix}$, apply $R_2\\mapsto R_2+R_1$.",
      stepsMarkdown: [
        "Row 1 stays $(1,2,5)$.",
        "Row 2 becomes $(-1,-4,6)+(1,2,5)=(0,-2,11)$.",
        "Only row 2 has changed."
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
      id: "00000005-0000-4000-8000-000000000106",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      inventoryCode: "A4.4-D",
      title: "Identify pivot and free columns",
      promptMarkdown:
        "For $\\begin{pmatrix}1&2&0&3\\\\0&0&1&4\\\\0&0&0&0\\end{pmatrix}$, identify pivot columns in the coefficient part.",
      stepsMarkdown: [
        "The first leading entry is in column 1.",
        "The second leading entry is in column 3.",
        "Column 2 has no leading entry."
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
      id: "00000005-0000-4000-8000-000000000107",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      inventoryCode: "A4.4-T",
      title: "One elimination pass",
      promptMarkdown:
        "Reduce $\\begin{pmatrix}1&2&3\\\\2&3&3\\\\1&3&2\\end{pmatrix}$ to echelon form.",
      stepsMarkdown: [
        "Use row 1 as the first pivot row.",
        "Apply $R_2\\mapsto R_2-2R_1$ and $R_3\\mapsto R_3-R_1$.",
        "This gives $\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&1&-1\\end{pmatrix}$.",
        "Apply $R_3\\mapsto R_3+R_2$ to get $\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&0&-4\\end{pmatrix}$."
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
      id: "00000005-0000-4000-8000-000000000108",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      inventoryCode: "A4.4-T",
      title: "Finish an RREF reduction",
      promptMarkdown: "Reduce $\\begin{pmatrix}1&2&3\\\\0&1&2\\end{pmatrix}$ to RREF.",
      stepsMarkdown: [
        "The second-row pivot is already $1$.",
        "Clear above it with $R_1\\mapsto R_1-2R_2$.",
        "Row 1 becomes $(1,0,-1)$."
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
      id: "00000005-0000-4000-8000-000000000109",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      inventoryCode: "A4.4-C",
      title: "Back-substitute from echelon form",
      promptMarkdown:
        "Solve the echelon system represented by $\\begin{pmatrix}1&2&1&3\\\\0&-1&-1&-3\\\\0&0&1&-4\\end{pmatrix}$.",
      stepsMarkdown: [
        "Bottom row gives $x_3=-4$.",
        "Second row gives $-x_2-x_3=-3$, so $x_2=7$.",
        "First row gives $x_1+2x_2+x_3=3$, so $x_1=-7$."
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
      id: "00000005-0000-4000-8000-000000000110",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      inventoryCode: "A4.5-H",
      title: "Classify by pivot columns",
      promptMarkdown:
        "Classify the system with echelon augmented matrix $\\begin{pmatrix}1&2&3\\\\0&0&1\\end{pmatrix}$.",
      stepsMarkdown: [
        "The coefficient part has two variable columns.",
        "The second row is $0x_1+0x_2=1$.",
        "The augmented column is leading."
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
      id: "00000005-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      inventoryCode: "A4.5-C",
      title: "Count parameters",
      promptMarkdown:
        "How many parameters are needed for $\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}$?",
      stepsMarkdown: [
        "There are three variable columns.",
        "Columns 1 and 2 are leading columns.",
        "Column 3 is non-leading."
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
      id: "00000005-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      inventoryCode: "A4.6-T",
      title: "Find a consistency condition",
      promptMarkdown:
        "For $2x+3y=b_1$, $4x+6y=b_2$, find the condition on $b_1,b_2$ for consistency.",
      stepsMarkdown: [
        "Use $R_2\\mapsto R_2-2R_1$.",
        "The second row becomes $0x+0y=b_2-2b_1$.",
        "For consistency, the right side must be $0$."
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
      id: "00000005-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      inventoryCode: "A4.6-C",
      title: "Solve after the condition holds",
      promptMarkdown:
        "Assume $b_2=2b_1$ for $2x+3y=b_1$, $4x+6y=b_2$. Write the solution set.",
      stepsMarkdown: [
        "Let $y=\\lambda$.",
        "The first equation gives $2x+3\\lambda=b_1$.",
        "So $x=\\frac{b_1}{2}-\\frac{3}{2}\\lambda$."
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
      id: "00000005-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      inventoryCode: "A4.7-H",
      title: "Prove the difference property",
      promptMarkdown:
        "If $v$ and $w$ both solve $Ax=b$, show that $v-w$ solves $Ax=0$.",
      stepsMarkdown: [
        "Since $Av=b$ and $Aw=b$.",
        "Subtract: $A(v-w)=Av-Aw$.",
        "This equals $b-b=0$."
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
      id: "00000005-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      inventoryCode: "A4.7-C",
      title: "Separate particular and homogeneous parts",
      promptMarkdown: "Write $x_1=2-3t$, $x_2=t$ in vector form.",
      stepsMarkdown: [
        "Set $t=0$ to get one particular solution $\\begin{pmatrix}2\\\\0\\end{pmatrix}$.",
        "Collect the coefficient of $t$ as $\\begin{pmatrix}-3\\\\1\\end{pmatrix}$.",
        "Use $t$ as the free parameter."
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
      id: "00000005-0000-4000-8000-000000000116",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      inventoryCode: "A4.8-A",
      title: "Model a mixture problem",
      promptMarkdown:
        "A plant makes product A using $2$ units of raw material and product B using $5$ units. It must use $19$ units and make $7$ products. Set up the linear system.",
      stepsMarkdown: [
        "Let $x$ be units of A and $y$ be units of B.",
        "Total products: $x+y=7$.",
        "Raw material: $2x+5y=19$."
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
      id: "00000005-0000-4000-8000-000000000117",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      inventoryCode: "A4.8-C",
      title: "Solve and interpret a production model",
      promptMarkdown: "Solve $x+y=7$, $2x+5y=19$ and interpret.",
      stepsMarkdown: [
        "From $x=7-y$.",
        "Substitute: $2(7-y)+5y=19$.",
        "Then $14+3y=19$, so $y=5/3$ and $x=16/3$."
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
      id: "00000005-0000-4000-8000-000000000118",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      inventoryCode: "A4.9-A",
      title: "Choose the right Maple command",
      promptMarkdown:
        "Which Maple command gives the reduced row-echelon form after an echelon reduction?",
      stepsMarkdown: [
        "Use `GaussianElimination(A)` to produce echelon form.",
        "The previous output is referenced by `%`.",
        "Apply `ReducedRowEchelonForm(%)`."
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
      id: "00000005-0000-4000-8000-000000000119",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      inventoryCode: "A4.P-Q",
      title: "Run the A4 checklist",
      promptMarkdown:
        "List the decision points after reducing an augmented matrix to echelon form.",
      stepsMarkdown: [
        "Check whether the augmented column is leading.",
        "If not, check whether every variable column is leading.",
        "Assign parameters to non-leading variables if needed.",
        "Back-substitute or read from RREF."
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
      id: "00000006-0000-4000-8000-000000000098",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
      inventoryCode: "A4.1-T",
      title: "Practice set: A4.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972",
        "00000007-0000-4000-8000-000000000973",
        "00000007-0000-4000-8000-000000000974",
        "00000007-0000-4000-8000-000000000975"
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
      id: "00000006-0000-4000-8000-000000000099",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      inventoryCode: "A4.1-D",
      title: "Practice set: A4.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983",
        "00000007-0000-4000-8000-000000000984",
        "00000007-0000-4000-8000-000000000985"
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
      id: "00000006-0000-4000-8000-000000000100",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      inventoryCode: "A4.1-C",
      title: "Practice set: A4.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993",
        "00000007-0000-4000-8000-000000000994",
        "00000007-0000-4000-8000-000000000995"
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
      id: "00000006-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      inventoryCode: "A4.2-D",
      title: "Practice set: A4.2-D",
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
          sectionCode: "A4.2",
          note: "A4.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      inventoryCode: "A4.2-C",
      title: "Practice set: A4.2-C",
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
          sectionCode: "A4.2",
          note: "A4.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      inventoryCode: "A4.3-D",
      title: "Practice set: A4.3-D",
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
          sectionCode: "A4.3",
          note: "A4.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      inventoryCode: "A4.3-H",
      title: "Practice set: A4.3-H",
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
          sectionCode: "A4.3",
          note: "A4.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      inventoryCode: "A4.3-C",
      title: "Practice set: A4.3-C",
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
          sectionCode: "A4.3",
          note: "A4.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000106",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      inventoryCode: "A4.4-D",
      title: "Practice set: A4.4-D",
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
          sectionCode: "A4.4",
          note: "A4.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000107",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      inventoryCode: "A4.4-T",
      title: "Practice set: A4.4-T",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000108",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      inventoryCode: "A4.4-T",
      title: "Practice set: A4.4-T",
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
          sectionCode: "A4.4",
          note: "A4.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000109",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      inventoryCode: "A4.4-C",
      title: "Practice set: A4.4-C",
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
          note: "A4.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000110",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      inventoryCode: "A4.5-H",
      title: "Practice set: A4.5-H",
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
          sectionCode: "A4.5",
          note: "A4.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      inventoryCode: "A4.5-C",
      title: "Practice set: A4.5-C",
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
          sectionCode: "A4.5",
          note: "A4.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      inventoryCode: "A4.6-T",
      title: "Practice set: A4.6-T",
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
          sectionCode: "A4.6",
          note: "A4.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      inventoryCode: "A4.6-C",
      title: "Practice set: A4.6-C",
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
          sectionCode: "A4.6",
          note: "A4.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      inventoryCode: "A4.7-H",
      title: "Practice set: A4.7-H",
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
          sectionCode: "A4.7",
          note: "A4.7-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      inventoryCode: "A4.7-C",
      title: "Practice set: A4.7-C",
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
          sectionCode: "A4.7",
          note: "A4.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000116",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      inventoryCode: "A4.8-A",
      title: "Practice set: A4.8-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153"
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
      id: "00000006-0000-4000-8000-000000000117",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      inventoryCode: "A4.8-C",
      title: "Practice set: A4.8-C",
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
          sectionCode: "A4.8",
          note: "A4.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000118",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      inventoryCode: "A4.9-A",
      title: "Practice set: A4.9-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173"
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
      id: "00000006-0000-4000-8000-000000000119",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      inventoryCode: "A4.P-Q",
      title: "Practice set: A4.P-Q",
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
          sectionCode: "A4.P",
          note: "A4.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000000971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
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
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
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
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.1-T: Choose the correct geometric classification.",
      promptLatex: "\\text{line intersections}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000973-a",
          label: "A",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give a unique solution."
        },
        {
          id: "00000007-0000-4000-8000-000000000973-b",
          label: "B",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give infinitely many solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000000973-c",
          label: "C",
          bodyMarkdown: "Two identical equations in $\\mathbb{R}^2$ give no solutions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000973-a"]
      },
      hints: [
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.1-T: Fill the conclusion after subtracting twice the first equation from the second.",
      promptLatex: "2x_1-3x_2+x_3=20,\\quad 4x_1-6x_2+2x_3=34",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009811",
            promptMarkdown: "New second equation.",
            acceptedLatex: ["0=-6", "0x_1+0x_2+0x_3=-6"],
            hintMarkdown: "Subtract $2$ times the first equation from the second."
          },
          {
            id: "00000012-0000-4000-8000-000000009812",
            promptMarkdown: "System classification.",
            acceptedLatex: ["\\text{no solution}", "\\text{inconsistent}"],
            hintMarkdown: "A false equation means no vector satisfies both equations."
          }
        ]
      },
      hints: [
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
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
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000000981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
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
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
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
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.1-D: Choose the correct geometric classification.",
      promptLatex: "\\text{line intersections}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000983-a",
          label: "A",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give a unique solution."
        },
        {
          id: "00000007-0000-4000-8000-000000000983-b",
          label: "B",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give infinitely many solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000000983-c",
          label: "C",
          bodyMarkdown: "Two identical equations in $\\mathbb{R}^2$ give no solutions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000983-a"]
      },
      hints: [
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.1-D: Fill the conclusion after subtracting twice the first equation from the second.",
      promptLatex: "2x_1-3x_2+x_3=20,\\quad 4x_1-6x_2+2x_3=34",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009911",
            promptMarkdown: "New second equation.",
            acceptedLatex: ["0=-6", "0x_1+0x_2+0x_3=-6"],
            hintMarkdown: "Subtract $2$ times the first equation from the second."
          },
          {
            id: "00000012-0000-4000-8000-000000009912",
            promptMarkdown: "System classification.",
            acceptedLatex: ["\\text{no solution}", "\\text{inconsistent}"],
            hintMarkdown: "A false equation means no vector satisfies both equations."
          }
        ]
      },
      hints: [
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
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
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000000991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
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
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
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
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.1-C: Choose the correct geometric classification.",
      promptLatex: "\\text{line intersections}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000993-a",
          label: "A",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give a unique solution."
        },
        {
          id: "00000007-0000-4000-8000-000000000993-b",
          label: "B",
          bodyMarkdown:
            "Two non-parallel lines in $\\mathbb{R}^2$ give infinitely many solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000000993-c",
          label: "C",
          bodyMarkdown: "Two identical equations in $\\mathbb{R}^2$ give no solutions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000993-a"]
      },
      hints: [
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000994",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.1-C: Fill the conclusion after subtracting twice the first equation from the second.",
      promptLatex: "2x_1-3x_2+x_3=20,\\quad 4x_1-6x_2+2x_3=34",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010011",
            promptMarkdown: "New second equation.",
            acceptedLatex: ["0=-6", "0x_1+0x_2+0x_3=-6"],
            hintMarkdown: "Subtract $2$ times the first equation from the second."
          },
          {
            id: "00000012-0000-4000-8000-000000010012",
            promptMarkdown: "System classification.",
            acceptedLatex: ["\\text{no solution}", "\\text{inconsistent}"],
            hintMarkdown: "A false equation means no vector satisfies both equations."
          }
        ]
      },
      hints: [
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000995",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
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
        "Recognise A4.1 Introduction to linear equations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000101",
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
        "Recognise A4.2 Systems and matrix notation as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000101",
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
        "Recognise A4.2 Systems and matrix notation as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000101",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.2-D: Choose the correct matrix-notation rule.",
      promptLatex: "(A\\mid b)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001003-a",
          label: "A",
          bodyMarkdown: "Zero coefficients must still be represented in the matrix."
        },
        {
          id: "00000007-0000-4000-8000-000000001003-b",
          label: "B",
          bodyMarkdown: "Zero coefficients can be omitted from a matrix row."
        },
        {
          id: "00000007-0000-4000-8000-000000001003-c",
          label: "C",
          bodyMarkdown: "The augmented column is another unknown variable."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001003-a"]
      },
      hints: [
        "Recognise A4.2 Systems and matrix notation as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000101",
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
        "Recognise A4.2 Systems and matrix notation as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000101",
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
        "Recognise A4.2 Systems and matrix notation as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000102",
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
        "Recognise A4.2 Systems and matrix notation as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000102",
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
        "Recognise A4.2 Systems and matrix notation as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000102",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.2-C: Choose the correct matrix-notation rule.",
      promptLatex: "(A\\mid b)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001013-a",
          label: "A",
          bodyMarkdown: "Zero coefficients must still be represented in the matrix."
        },
        {
          id: "00000007-0000-4000-8000-000000001013-b",
          label: "B",
          bodyMarkdown: "Zero coefficients can be omitted from a matrix row."
        },
        {
          id: "00000007-0000-4000-8000-000000001013-c",
          label: "C",
          bodyMarkdown: "The augmented column is another unknown variable."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001013-a"]
      },
      hints: [
        "Recognise A4.2 Systems and matrix notation as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000102",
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
        "Recognise A4.2 Systems and matrix notation as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000102",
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
        "Recognise A4.2 Systems and matrix notation as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000103",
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
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000103",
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
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.3-D: Choose why this row operation is valid.",
      promptLatex: "R_i\\mapsto R_i+\\lambda R_j",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001023-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another is reversible by adding the opposite multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001023-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another changes the solution set."
        },
        {
          id: "00000007-0000-4000-8000-000000001023-c",
          label: "C",
          bodyMarkdown: "Row operations may be applied only to the coefficient columns."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001023-a"]
      },
      hints: [
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000103",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.3-D: Fill the reversible-equivalence argument for replacing $E_2$ by $E_2+\\lambda E_1$.",
      promptLatex: "E_2\\mapsto E_2+\\lambda E_1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010331",
            promptMarkdown: "Forward replacement.",
            acceptedLatex: ["E_2+\\lambda E_1"],
            hintMarkdown: "Write the new second equation."
          },
          {
            id: "00000012-0000-4000-8000-000000010332",
            promptMarkdown: "Recovered old equation.",
            acceptedLatex: ["E_2", "E_2+\\lambda E_1-\\lambda E_1"],
            hintMarkdown: "Subtract $\\lambda E_1$ to recover the old equation."
          }
        ]
      },
      hints: [
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000103",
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
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000104",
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
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000104",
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
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.3-H: Choose why this row operation is valid.",
      promptLatex: "R_i\\mapsto R_i+\\lambda R_j",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001033-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another is reversible by adding the opposite multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001033-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another changes the solution set."
        },
        {
          id: "00000007-0000-4000-8000-000000001033-c",
          label: "C",
          bodyMarkdown: "Row operations may be applied only to the coefficient columns."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001033-a"]
      },
      hints: [
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000104",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.3-H: Fill the reversible-equivalence argument for replacing $E_2$ by $E_2+\\lambda E_1$.",
      promptLatex: "E_2\\mapsto E_2+\\lambda E_1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010431",
            promptMarkdown: "Forward replacement.",
            acceptedLatex: ["E_2+\\lambda E_1"],
            hintMarkdown: "Write the new second equation."
          },
          {
            id: "00000012-0000-4000-8000-000000010432",
            promptMarkdown: "Recovered old equation.",
            acceptedLatex: ["E_2", "E_2+\\lambda E_1-\\lambda E_1"],
            hintMarkdown: "Subtract $\\lambda E_1$ to recover the old equation."
          }
        ]
      },
      hints: [
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000104",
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
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000105",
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
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000105",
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
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.3-C: Choose why this row operation is valid.",
      promptLatex: "R_i\\mapsto R_i+\\lambda R_j",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001043-a",
          label: "A",
          bodyMarkdown:
            "Adding a multiple of one row to another is reversible by adding the opposite multiple."
        },
        {
          id: "00000007-0000-4000-8000-000000001043-b",
          label: "B",
          bodyMarkdown:
            "Adding a multiple of one row to another changes the solution set."
        },
        {
          id: "00000007-0000-4000-8000-000000001043-c",
          label: "C",
          bodyMarkdown: "Row operations may be applied only to the coefficient columns."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001043-a"]
      },
      hints: [
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000105",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.3-C: Fill the reversible-equivalence argument for replacing $E_2$ by $E_2+\\lambda E_1$.",
      promptLatex: "E_2\\mapsto E_2+\\lambda E_1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010531",
            promptMarkdown: "Forward replacement.",
            acceptedLatex: ["E_2+\\lambda E_1"],
            hintMarkdown: "Write the new second equation."
          },
          {
            id: "00000012-0000-4000-8000-000000010532",
            promptMarkdown: "Recovered old equation.",
            acceptedLatex: ["E_2", "E_2+\\lambda E_1-\\lambda E_1"],
            hintMarkdown: "Subtract $\\lambda E_1$ to recover the old equation."
          }
        ]
      },
      hints: [
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000105",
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
        "Recognise A4.3 Elementary row operations as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000106",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000106",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.4-D: Choose the correct RREF condition.",
      promptLatex: "\\operatorname{RREF}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001053-a",
          label: "A",
          bodyMarkdown:
            "In RREF every leading entry is 1 and is the only non-zero entry in its column."
        },
        {
          id: "00000007-0000-4000-8000-000000001053-b",
          label: "B",
          bodyMarkdown: "In RREF leading entries may be any non-zero number."
        },
        {
          id: "00000007-0000-4000-8000-000000001053-c",
          label: "C",
          bodyMarkdown:
            "In row-echelon form all entries above every pivot must be zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001053-a"]
      },
      hints: [
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000106",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A4.4-D: Fill the first two Gaussian elimination decisions.",
      promptLatex: "\\text{Gaussian elimination}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010641",
            promptMarkdown: "First object chosen by the algorithm.",
            acceptedLatex: ["\\text{pivot column}", "C_1"],
            hintMarkdown:
              "Start from the left and choose the first column that is not all zero."
          },
          {
            id: "00000012-0000-4000-8000-000000010642",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000106",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000107",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000107",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.4-T: Choose the correct RREF condition.",
      promptLatex: "\\operatorname{RREF}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001063-a",
          label: "A",
          bodyMarkdown:
            "In RREF every leading entry is 1 and is the only non-zero entry in its column."
        },
        {
          id: "00000007-0000-4000-8000-000000001063-b",
          label: "B",
          bodyMarkdown: "In RREF leading entries may be any non-zero number."
        },
        {
          id: "00000007-0000-4000-8000-000000001063-c",
          label: "C",
          bodyMarkdown:
            "In row-echelon form all entries above every pivot must be zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001063-a"]
      },
      hints: [
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000107",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A4.4-T: Fill the first two Gaussian elimination decisions.",
      promptLatex: "\\text{Gaussian elimination}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010741",
            promptMarkdown: "First object chosen by the algorithm.",
            acceptedLatex: ["\\text{pivot column}", "C_1"],
            hintMarkdown:
              "Start from the left and choose the first column that is not all zero."
          },
          {
            id: "00000012-0000-4000-8000-000000010742",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000107",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000108",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000108",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.4-T: Choose the correct RREF condition.",
      promptLatex: "\\operatorname{RREF}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001073-a",
          label: "A",
          bodyMarkdown:
            "In RREF every leading entry is 1 and is the only non-zero entry in its column."
        },
        {
          id: "00000007-0000-4000-8000-000000001073-b",
          label: "B",
          bodyMarkdown: "In RREF leading entries may be any non-zero number."
        },
        {
          id: "00000007-0000-4000-8000-000000001073-c",
          label: "C",
          bodyMarkdown:
            "In row-echelon form all entries above every pivot must be zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001073-a"]
      },
      hints: [
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000108",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A4.4-T: Fill the first two Gaussian elimination decisions.",
      promptLatex: "\\text{Gaussian elimination}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000010841",
            promptMarkdown: "First object chosen by the algorithm.",
            acceptedLatex: ["\\text{pivot column}", "C_1"],
            hintMarkdown:
              "Start from the left and choose the first column that is not all zero."
          },
          {
            id: "00000012-0000-4000-8000-000000010842",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000108",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000109",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000109",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000001083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.4-C: Choose the correct RREF condition.",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000109",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A4.4-C: Fill the first two Gaussian elimination decisions.",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000109",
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
        "Recognise A4.4 Solving systems as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000110",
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
        "Recognise A4.5 Solubility from row-echelon form as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000110",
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
        "Recognise A4.5 Solubility from row-echelon form as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.5-H: Choose the correct solubility rule.",
      promptLatex: "(U\\mid y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001093-a",
          label: "A",
          bodyMarkdown:
            "If the right-hand column is a leading column, the system has no solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001093-b",
          label: "B",
          bodyMarkdown:
            "If the right-hand column is a leading column, the system has a unique solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001093-c",
          label: "C",
          bodyMarkdown: "A free variable always means no solution."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001093-a"]
      },
      hints: [
        "Recognise A4.5 Solubility from row-echelon form as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000110",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.5-H: Fill the classification rule for a consistent echelon form.",
      promptLatex: "\\text{consistent echelon form}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011051",
            promptMarkdown: "Condition for a unique solution.",
            acceptedLatex: ["\\text{every variable column leading}"],
            hintMarkdown: "No free variables remain."
          },
          {
            id: "00000012-0000-4000-8000-000000011052",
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
        "Recognise A4.5 Solubility from row-echelon form as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000110",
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
        "Recognise A4.5 Solubility from row-echelon form as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000111",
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
        "Recognise A4.5 Solubility from row-echelon form as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000111",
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
        "Recognise A4.5 Solubility from row-echelon form as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.5-C: Choose the correct solubility rule.",
      promptLatex: "(U\\mid y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001103-a",
          label: "A",
          bodyMarkdown:
            "If the right-hand column is a leading column, the system has no solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001103-b",
          label: "B",
          bodyMarkdown:
            "If the right-hand column is a leading column, the system has a unique solution."
        },
        {
          id: "00000007-0000-4000-8000-000000001103-c",
          label: "C",
          bodyMarkdown: "A free variable always means no solution."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001103-a"]
      },
      hints: [
        "Recognise A4.5 Solubility from row-echelon form as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000111",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.5-C: Fill the classification rule for a consistent echelon form.",
      promptLatex: "\\text{consistent echelon form}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011151",
            promptMarkdown: "Condition for a unique solution.",
            acceptedLatex: ["\\text{every variable column leading}"],
            hintMarkdown: "No free variables remain."
          },
          {
            id: "00000012-0000-4000-8000-000000011152",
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
        "Recognise A4.5 Solubility from row-echelon form as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000111",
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
        "Recognise A4.5 Solubility from row-echelon form as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000112",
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
        "Recognise A4.6 Solving Ax = b for indeterminate b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000112",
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
        "Recognise A4.6 Solving Ax = b for indeterminate b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.6-T: Choose the correct interpretation of this symbolic row.",
      promptLatex: "0=b_2-2b_1",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001113-a",
          label: "A",
          bodyMarkdown:
            "A zero coefficient row with symbolic right-hand side gives a condition on $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000001113-b",
          label: "B",
          bodyMarkdown:
            "A zero coefficient row with symbolic right-hand side is always ignored."
        },
        {
          id: "00000007-0000-4000-8000-000000001113-c",
          label: "C",
          bodyMarkdown: "Symbolic right-hand sides prevent row reduction."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001113-a"]
      },
      hints: [
        "Recognise A4.6 Solving Ax = b for indeterminate b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000112",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.6-T: Fill the two outcomes after row reducing a parameter right-hand-side system.",
      promptLatex: "(A\\mid b)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011261",
            promptMarkdown: "Consistency row.",
            acceptedLatex: ["0=b_2-2b_1"],
            hintMarkdown: "A zero coefficient row becomes a condition."
          },
          {
            id: "00000012-0000-4000-8000-000000011262",
            promptMarkdown: "Free-variable assignment.",
            acceptedLatex: ["y=\\lambda", "x_2=\\lambda"],
            hintMarkdown: "The non-leading variable becomes a parameter."
          }
        ]
      },
      hints: [
        "Recognise A4.6 Solving Ax = b for indeterminate b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000112",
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
        "Recognise A4.6 Solving Ax = b for indeterminate b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000113",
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
        "Recognise A4.6 Solving Ax = b for indeterminate b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000113",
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
        "Recognise A4.6 Solving Ax = b for indeterminate b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.6-C: Choose the correct interpretation of this symbolic row.",
      promptLatex: "0=b_2-2b_1",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001123-a",
          label: "A",
          bodyMarkdown:
            "A zero coefficient row with symbolic right-hand side gives a condition on $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000001123-b",
          label: "B",
          bodyMarkdown:
            "A zero coefficient row with symbolic right-hand side is always ignored."
        },
        {
          id: "00000007-0000-4000-8000-000000001123-c",
          label: "C",
          bodyMarkdown: "Symbolic right-hand sides prevent row reduction."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001123-a"]
      },
      hints: [
        "Recognise A4.6 Solving Ax = b for indeterminate b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000113",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A4.6-C: Fill the two outcomes after row reducing a parameter right-hand-side system.",
      promptLatex: "(A\\mid b)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011361",
            promptMarkdown: "Consistency row.",
            acceptedLatex: ["0=b_2-2b_1"],
            hintMarkdown: "A zero coefficient row becomes a condition."
          },
          {
            id: "00000012-0000-4000-8000-000000011362",
            promptMarkdown: "Free-variable assignment.",
            acceptedLatex: ["y=\\lambda", "x_2=\\lambda"],
            hintMarkdown: "The non-leading variable becomes a parameter."
          }
        ]
      },
      hints: [
        "Recognise A4.6 Solving Ax = b for indeterminate b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000113",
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
        "Recognise A4.6 Solving Ax = b for indeterminate b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000114",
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
        "Recognise A4.7 General properties of Ax = b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000114",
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
        "Recognise A4.7 General properties of Ax = b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.7-H: Choose the correct general-solution principle.",
      promptLatex: "x=x_p+x_h",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001133-a",
          label: "A",
          bodyMarkdown:
            "All solutions of a consistent system are one particular solution plus homogeneous solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000001133-b",
          label: "B",
          bodyMarkdown:
            "Homogeneous solutions are added only when the original system is inconsistent."
        },
        {
          id: "00000007-0000-4000-8000-000000001133-c",
          label: "C",
          bodyMarkdown:
            "The difference of two solutions of $Ax=b$ is another solution of $Ax=b$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001133-a"]
      },
      hints: [
        "Recognise A4.7 General properties of Ax = b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000114",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A4.7-H: Fill the closure proof for homogeneous solutions.",
      promptLatex: "Av=0,\\quad Aw=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011471",
            promptMarkdown: "Equation satisfied by $v+w$.",
            acceptedLatex: ["A(v+w)=0"],
            hintMarkdown: "Use linearity of matrix multiplication."
          },
          {
            id: "00000012-0000-4000-8000-000000011472",
            promptMarkdown: "Equation satisfied by $\\lambda v$.",
            acceptedLatex: ["A(\\lambda v)=0"],
            hintMarkdown: "Pull the scalar through $A$."
          }
        ]
      },
      hints: [
        "Recognise A4.7 General properties of Ax = b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000114",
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
        "Recognise A4.7 General properties of Ax = b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000115",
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
        "Recognise A4.7 General properties of Ax = b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000115",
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
        "Recognise A4.7 General properties of Ax = b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.7-C: Choose the correct general-solution principle.",
      promptLatex: "x=x_p+x_h",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001143-a",
          label: "A",
          bodyMarkdown:
            "All solutions of a consistent system are one particular solution plus homogeneous solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000001143-b",
          label: "B",
          bodyMarkdown:
            "Homogeneous solutions are added only when the original system is inconsistent."
        },
        {
          id: "00000007-0000-4000-8000-000000001143-c",
          label: "C",
          bodyMarkdown:
            "The difference of two solutions of $Ax=b$ is another solution of $Ax=b$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001143-a"]
      },
      hints: [
        "Recognise A4.7 General properties of Ax = b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000115",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A4.7-C: Fill the closure proof for homogeneous solutions.",
      promptLatex: "Av=0,\\quad Aw=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000011571",
            promptMarkdown: "Equation satisfied by $v+w$.",
            acceptedLatex: ["A(v+w)=0"],
            hintMarkdown: "Use linearity of matrix multiplication."
          },
          {
            id: "00000012-0000-4000-8000-000000011572",
            promptMarkdown: "Equation satisfied by $\\lambda v$.",
            acceptedLatex: ["A(\\lambda v)=0"],
            hintMarkdown: "Pull the scalar through $A$."
          }
        ]
      },
      hints: [
        "Recognise A4.7 General properties of Ax = b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000001145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000115",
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
        "Recognise A4.7 General properties of Ax = b as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000116",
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
        "Recognise A4.8 Applications as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000116",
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
        "Recognise A4.8 Applications as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000116",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A4.8-A: Choose the correct application-problem habit.",
      promptLatex: "Ax=b",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001153-a",
          label: "A",
          bodyMarkdown:
            "After solving, interpret signs, units, and feasibility in the original context."
        },
        {
          id: "00000007-0000-4000-8000-000000001153-b",
          label: "B",
          bodyMarkdown: "Any algebraic solution is automatically physically feasible."
        },
        {
          id: "00000007-0000-4000-8000-000000001153-c",
          label: "C",
          bodyMarkdown: "Application problems do not require defining unknowns."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001153-a"]
      },
      hints: [
        "Recognise A4.8 Applications as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000117",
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
        "Recognise A4.8 Applications as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000117",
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
        "Recognise A4.8 Applications as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000117",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A4.8-C: Choose the correct application-problem habit.",
      promptLatex: "Ax=b",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001163-a",
          label: "A",
          bodyMarkdown:
            "After solving, interpret signs, units, and feasibility in the original context."
        },
        {
          id: "00000007-0000-4000-8000-000000001163-b",
          label: "B",
          bodyMarkdown: "Any algebraic solution is automatically physically feasible."
        },
        {
          id: "00000007-0000-4000-8000-000000001163-c",
          label: "C",
          bodyMarkdown: "Application problems do not require defining unknowns."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001163-a"]
      },
      hints: [
        "Recognise A4.8 Applications as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000117",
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
        "Recognise A4.8 Applications as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Use Maple column syntax for matrices, e.g. <<1,3>|<1,2>>."
    },
    {
      id: "00000007-0000-4000-8000-000000001165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000117",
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
        "Recognise A4.8 Applications as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000118",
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
        "Recognise A4.9 Matrix reduction and Maple as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000118",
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
        "Recognise A4.9 Matrix reduction and Maple as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000118",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A4.9-A: Choose the correct Maple warning.",
      promptLatex: "<A\\mid b>",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001173-a",
          label: "A",
          bodyMarkdown:
            "Maple can augment matrices, but it does not remember the visual partition as mathematical meaning."
        },
        {
          id: "00000007-0000-4000-8000-000000001173-b",
          label: "B",
          bodyMarkdown: "Maple treats the augmented bar as an extra equation."
        },
        {
          id: "00000007-0000-4000-8000-000000001173-c",
          label: "C",
          bodyMarkdown: "Maple cannot row-reduce matrices with symbolic entries."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001173-a"]
      },
      hints: [
        "Recognise A4.9 Matrix reduction and Maple as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000001181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000119",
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
        "Recognise A4.P Problems for Chapter 4 as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000001182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000119",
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
        "Recognise A4.P Problems for Chapter 4 as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000001183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000119",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A4.P-Q: Choose the safest Chapter 4 problem checklist.",
      promptLatex: "(U\\mid y)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001183-a",
          label: "A",
          bodyMarkdown:
            "After echelon form, check consistency before assigning free variables or back-substituting."
        },
        {
          id: "00000007-0000-4000-8000-000000001183-b",
          label: "B",
          bodyMarkdown: "Always assign a parameter before checking for a contradiction."
        },
        {
          id: "00000007-0000-4000-8000-000000001183-c",
          label: "C",
          bodyMarkdown:
            "A zero row in the coefficient part always means infinitely many solutions."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001183-a"]
      },
      hints: [
        "Recognise A4.P Problems for Chapter 4 as a linear-system question: write the system as an augmented matrix before doing anything else.",
        "Row-reduce one operation at a time toward row-echelon form; name each operation (e.g. R2 -> R2 - 2R1) and keep the rows aligned.",
        "Once in echelon form, back-substitute, then classify the system as unique, infinite, or inconsistent. Type matrices in Maple-style columns such as <<1,3>|<1,2>> and check the preview."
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
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      title: "A4 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972",
        "00000007-0000-4000-8000-000000000973",
        "00000007-0000-4000-8000-000000000974",
        "00000007-0000-4000-8000-000000000975",
        "00000007-0000-4000-8000-000000000981"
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
      id: "00000014-0000-4000-8000-000000000033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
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
      id: "00000014-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "a4-two-line-system",
      title: "A4: a4 two line system",
      promptMarkdown:
        "Use the a4 two line system to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "a4-matrix-notation",
      title: "A4: a4 matrix notation",
      promptMarkdown:
        "Use the a4 matrix notation to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "a4-row-ops",
      title: "A4: a4 row ops",
      promptMarkdown:
        "Use the a4 row ops to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "a4-gaussian",
      title: "A4: a4 gaussian",
      promptMarkdown:
        "Use the a4 gaussian to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "a4-solubility",
      title: "A4: a4 solubility",
      promptMarkdown:
        "Use the a4 solubility to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "a4-general-solution",
      title: "A4: a4 general solution",
      promptMarkdown:
        "Use the a4 general solution to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "a4-homogeneous",
      title: "A4: a4 homogeneous",
      promptMarkdown:
        "Use the a4 homogeneous to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "a4-application",
      title: "A4: a4 application",
      promptMarkdown:
        "Use the a4 application to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A4",
      topicId: "00000002-0000-4000-8000-000000000004",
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
      id: "00000010-0000-4000-8000-000000000971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000971",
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
      id: "00000010-0000-4000-8000-000000000972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000972",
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
      id: "00000010-0000-4000-8000-000000000973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000973",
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
      id: "00000010-0000-4000-8000-000000000974",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000974",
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
      id: "00000010-0000-4000-8000-000000000975",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000975",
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
      id: "00000010-0000-4000-8000-000000000981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000981",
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
      id: "00000010-0000-4000-8000-000000000982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000982",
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
      id: "00000010-0000-4000-8000-000000000983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000983",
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
      id: "00000010-0000-4000-8000-000000000984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000984",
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
      id: "00000010-0000-4000-8000-000000000985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000985",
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
      id: "00000010-0000-4000-8000-000000000991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000991",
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
      id: "00000010-0000-4000-8000-000000000992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000992",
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
      id: "00000010-0000-4000-8000-000000000993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000993",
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
      id: "00000010-0000-4000-8000-000000000994",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000994",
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
      id: "00000010-0000-4000-8000-000000000995",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000995",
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
      id: "00000010-0000-4000-8000-000000001001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001001",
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
      id: "00000010-0000-4000-8000-000000001002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001002",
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
      id: "00000010-0000-4000-8000-000000001003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001003",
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
      id: "00000010-0000-4000-8000-000000001004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001004",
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
      id: "00000010-0000-4000-8000-000000001005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001005",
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
      id: "00000010-0000-4000-8000-000000001011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001011",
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
      id: "00000010-0000-4000-8000-000000001012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001012",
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
      id: "00000010-0000-4000-8000-000000001013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001013",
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
      id: "00000010-0000-4000-8000-000000001014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001014",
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
      id: "00000010-0000-4000-8000-000000001015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001015",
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
      id: "00000010-0000-4000-8000-000000001021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001021",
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
      id: "00000010-0000-4000-8000-000000001022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001022",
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
      id: "00000010-0000-4000-8000-000000001023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001023",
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
      id: "00000010-0000-4000-8000-000000001024",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001024",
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
      id: "00000010-0000-4000-8000-000000001025",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001025",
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
      id: "00000010-0000-4000-8000-000000001031",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001031",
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
      id: "00000010-0000-4000-8000-000000001032",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001032",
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
      id: "00000010-0000-4000-8000-000000001033",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001033",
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
      id: "00000010-0000-4000-8000-000000001034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001034",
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
      id: "00000010-0000-4000-8000-000000001035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001035",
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
      id: "00000010-0000-4000-8000-000000001041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001041",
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
      id: "00000010-0000-4000-8000-000000001042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001042",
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
      id: "00000010-0000-4000-8000-000000001043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001043",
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
      id: "00000010-0000-4000-8000-000000001044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001044",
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
      id: "00000010-0000-4000-8000-000000001045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001045",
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
      id: "00000010-0000-4000-8000-000000001051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001051",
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
      id: "00000010-0000-4000-8000-000000001052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001052",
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
      id: "00000010-0000-4000-8000-000000001053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001053",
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
      id: "00000010-0000-4000-8000-000000001054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001054",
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
      id: "00000010-0000-4000-8000-000000001055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001055",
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
      id: "00000010-0000-4000-8000-000000001061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001061",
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
      id: "00000010-0000-4000-8000-000000001062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001062",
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
      id: "00000010-0000-4000-8000-000000001063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001063",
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
      id: "00000010-0000-4000-8000-000000001064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001064",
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
      id: "00000010-0000-4000-8000-000000001065",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001065",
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
      id: "00000010-0000-4000-8000-000000001071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001071",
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
      id: "00000010-0000-4000-8000-000000001072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001072",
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
      id: "00000010-0000-4000-8000-000000001073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001073",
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
      id: "00000010-0000-4000-8000-000000001074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001074",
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
      id: "00000010-0000-4000-8000-000000001075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001075",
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
      id: "00000010-0000-4000-8000-000000001081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001081",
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
      id: "00000010-0000-4000-8000-000000001082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001082",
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
      id: "00000010-0000-4000-8000-000000001083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001083",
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
      id: "00000010-0000-4000-8000-000000001084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001084",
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
      id: "00000010-0000-4000-8000-000000001085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001085",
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
      id: "00000010-0000-4000-8000-000000001091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001091",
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
      id: "00000010-0000-4000-8000-000000001092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001092",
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
      id: "00000010-0000-4000-8000-000000001093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001093",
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
      id: "00000010-0000-4000-8000-000000001094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001094",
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
      id: "00000010-0000-4000-8000-000000001095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001095",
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
      id: "00000010-0000-4000-8000-000000001101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001101",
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
      id: "00000010-0000-4000-8000-000000001102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001102",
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
      id: "00000010-0000-4000-8000-000000001103",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001103",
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
      id: "00000010-0000-4000-8000-000000001104",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001104",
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
      id: "00000010-0000-4000-8000-000000001105",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001105",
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
      id: "00000010-0000-4000-8000-000000001111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001111",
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
      id: "00000010-0000-4000-8000-000000001112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001112",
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
      id: "00000010-0000-4000-8000-000000001113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001113",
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
      id: "00000010-0000-4000-8000-000000001114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001114",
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
      id: "00000010-0000-4000-8000-000000001115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001115",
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
      id: "00000010-0000-4000-8000-000000001121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001121",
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
      id: "00000010-0000-4000-8000-000000001122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001122",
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
      id: "00000010-0000-4000-8000-000000001123",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001123",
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
      id: "00000010-0000-4000-8000-000000001124",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001124",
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
      id: "00000010-0000-4000-8000-000000001125",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001125",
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
      id: "00000010-0000-4000-8000-000000001131",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001131",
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
      id: "00000010-0000-4000-8000-000000001132",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001132",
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
      id: "00000010-0000-4000-8000-000000001133",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001133",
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
      id: "00000010-0000-4000-8000-000000001134",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001134",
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
      id: "00000010-0000-4000-8000-000000001135",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001135",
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
      id: "00000010-0000-4000-8000-000000001141",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001141",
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
      id: "00000010-0000-4000-8000-000000001142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001142",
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
      id: "00000010-0000-4000-8000-000000001143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001143",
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
      id: "00000010-0000-4000-8000-000000001144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001144",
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
      id: "00000010-0000-4000-8000-000000001145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001145",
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
      id: "00000010-0000-4000-8000-000000001151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001151",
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
      id: "00000010-0000-4000-8000-000000001152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001152",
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
      id: "00000010-0000-4000-8000-000000001153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001153",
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
      id: "00000010-0000-4000-8000-000000001161",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001161",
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
      id: "00000010-0000-4000-8000-000000001162",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001162",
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
      id: "00000010-0000-4000-8000-000000001163",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001163",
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
      id: "00000010-0000-4000-8000-000000001164",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001164",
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
      id: "00000010-0000-4000-8000-000000001165",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001165",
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
      id: "00000010-0000-4000-8000-000000001171",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001171",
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
      id: "00000010-0000-4000-8000-000000001172",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001172",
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
      id: "00000010-0000-4000-8000-000000001173",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001173",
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
      id: "00000010-0000-4000-8000-000000001181",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001181",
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
      id: "00000010-0000-4000-8000-000000001182",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001182",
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
      id: "00000010-0000-4000-8000-000000001183",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001183",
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
    id: "00000008-0000-4000-8000-000000000004",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "a4-boss",
    title: "A4 Boss Fight: Linear Equations and Matrices",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000004",
    questionIds: [
      "00000007-0000-4000-8000-000000000971",
      "00000007-0000-4000-8000-000000000972",
      "00000007-0000-4000-8000-000000000973",
      "00000007-0000-4000-8000-000000000975",
      "00000007-0000-4000-8000-000000000981",
      "00000007-0000-4000-8000-000000000982",
      "00000007-0000-4000-8000-000000000983",
      "00000007-0000-4000-8000-000000000985",
      "00000007-0000-4000-8000-000000000991",
      "00000007-0000-4000-8000-000000000992"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000005"],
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
      leafKey: "A4.1-T#098",
      code: "A4.1-T",
      chapterCode: "A4",
      sectionCode: "A4.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972",
        "00000007-0000-4000-8000-000000000973",
        "00000007-0000-4000-8000-000000000974",
        "00000007-0000-4000-8000-000000000975"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a4-two-line-system",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972",
        "00000007-0000-4000-8000-000000000973",
        "00000007-0000-4000-8000-000000000975"
      ]
    },
    {
      leafKey: "A4.1-D#099",
      code: "A4.1-D",
      chapterCode: "A4",
      sectionCode: "A4.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983",
        "00000007-0000-4000-8000-000000000984",
        "00000007-0000-4000-8000-000000000985"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a4-two-line-system",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983",
        "00000007-0000-4000-8000-000000000985"
      ]
    },
    {
      leafKey: "A4.1-C#100",
      code: "A4.1-C",
      chapterCode: "A4",
      sectionCode: "A4.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993",
        "00000007-0000-4000-8000-000000000994",
        "00000007-0000-4000-8000-000000000995"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a4-two-line-system",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993",
        "00000007-0000-4000-8000-000000000995"
      ]
    },
    {
      leafKey: "A4.2-D#101",
      code: "A4.2-D",
      chapterCode: "A4",
      sectionCode: "A4.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001001",
        "00000007-0000-4000-8000-000000001002",
        "00000007-0000-4000-8000-000000001003",
        "00000007-0000-4000-8000-000000001004",
        "00000007-0000-4000-8000-000000001005"
      ],
      questionKinds: ["matrix", "free-form-latex", "mcq", "numeric", "matrix"],
      questionCount: 5,
      widgetKey: "a4-matrix-notation",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      leafKey: "A4.2-C#102",
      code: "A4.2-C",
      chapterCode: "A4",
      sectionCode: "A4.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001011",
        "00000007-0000-4000-8000-000000001012",
        "00000007-0000-4000-8000-000000001013",
        "00000007-0000-4000-8000-000000001014",
        "00000007-0000-4000-8000-000000001015"
      ],
      questionKinds: ["matrix", "free-form-latex", "mcq", "numeric", "matrix"],
      questionCount: 5,
      widgetKey: "a4-matrix-notation",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      leafKey: "A4.3-D#103",
      code: "A4.3-D",
      chapterCode: "A4",
      sectionCode: "A4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001021",
        "00000007-0000-4000-8000-000000001022",
        "00000007-0000-4000-8000-000000001023",
        "00000007-0000-4000-8000-000000001024",
        "00000007-0000-4000-8000-000000001025"
      ],
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "a4-row-ops",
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
      leafKey: "A4.3-H#104",
      code: "A4.3-H",
      chapterCode: "A4",
      sectionCode: "A4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001031",
        "00000007-0000-4000-8000-000000001032",
        "00000007-0000-4000-8000-000000001033",
        "00000007-0000-4000-8000-000000001034",
        "00000007-0000-4000-8000-000000001035"
      ],
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "a4-row-ops",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001031",
        "00000007-0000-4000-8000-000000001032",
        "00000007-0000-4000-8000-000000001033",
        "00000007-0000-4000-8000-000000001035"
      ]
    },
    {
      leafKey: "A4.3-C#105",
      code: "A4.3-C",
      chapterCode: "A4",
      sectionCode: "A4.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001041",
        "00000007-0000-4000-8000-000000001042",
        "00000007-0000-4000-8000-000000001043",
        "00000007-0000-4000-8000-000000001044",
        "00000007-0000-4000-8000-000000001045"
      ],
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "matrix"],
      questionCount: 5,
      widgetKey: "a4-row-ops",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001041",
        "00000007-0000-4000-8000-000000001042",
        "00000007-0000-4000-8000-000000001043",
        "00000007-0000-4000-8000-000000001045"
      ]
    },
    {
      leafKey: "A4.4-D#106",
      code: "A4.4-D",
      chapterCode: "A4",
      sectionCode: "A4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001051",
        "00000007-0000-4000-8000-000000001052",
        "00000007-0000-4000-8000-000000001053",
        "00000007-0000-4000-8000-000000001054",
        "00000007-0000-4000-8000-000000001055"
      ],
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "a4-gaussian",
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
      leafKey: "A4.4-T#107",
      code: "A4.4-T",
      chapterCode: "A4",
      sectionCode: "A4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001061",
        "00000007-0000-4000-8000-000000001062",
        "00000007-0000-4000-8000-000000001063",
        "00000007-0000-4000-8000-000000001064",
        "00000007-0000-4000-8000-000000001065"
      ],
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "a4-gaussian",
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
      leafKey: "A4.4-T#108",
      code: "A4.4-T",
      chapterCode: "A4",
      sectionCode: "A4.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001071",
        "00000007-0000-4000-8000-000000001072",
        "00000007-0000-4000-8000-000000001073",
        "00000007-0000-4000-8000-000000001074",
        "00000007-0000-4000-8000-000000001075"
      ],
      questionKinds: ["matrix", "free-form-latex", "mcq", "step-derivation", "numeric"],
      questionCount: 5,
      widgetKey: "a4-gaussian",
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
      leafKey: "A4.4-C#109",
      code: "A4.4-C",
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
      widgetKey: "a4-gaussian",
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
      leafKey: "A4.5-H#110",
      code: "A4.5-H",
      chapterCode: "A4",
      sectionCode: "A4.5",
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
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a4-solubility",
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
      leafKey: "A4.5-C#111",
      code: "A4.5-C",
      chapterCode: "A4",
      sectionCode: "A4.5",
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
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "a4-solubility",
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
      leafKey: "A4.6-T#112",
      code: "A4.6-T",
      chapterCode: "A4",
      sectionCode: "A4.6",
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
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a4-general-solution",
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
      leafKey: "A4.6-C#113",
      code: "A4.6-C",
      chapterCode: "A4",
      sectionCode: "A4.6",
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
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a4-general-solution",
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
      leafKey: "A4.7-H#114",
      code: "A4.7-H",
      chapterCode: "A4",
      sectionCode: "A4.7",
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
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a4-homogeneous",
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
      leafKey: "A4.7-C#115",
      code: "A4.7-C",
      chapterCode: "A4",
      sectionCode: "A4.7",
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
      widgetKey: "a4-homogeneous",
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
      leafKey: "A4.8-A#116",
      code: "A4.8-A",
      chapterCode: "A4",
      sectionCode: "A4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "a4-application",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001151",
        "00000007-0000-4000-8000-000000001152",
        "00000007-0000-4000-8000-000000001153"
      ]
    },
    {
      leafKey: "A4.8-C#117",
      code: "A4.8-C",
      chapterCode: "A4",
      sectionCode: "A4.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001161",
        "00000007-0000-4000-8000-000000001162",
        "00000007-0000-4000-8000-000000001163",
        "00000007-0000-4000-8000-000000001164",
        "00000007-0000-4000-8000-000000001165"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "matrix", "free-form-latex"],
      questionCount: 5,
      widgetKey: "a4-application",
      authoredOverlay: true,
      authoredReview: "A4 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001161",
        "00000007-0000-4000-8000-000000001162",
        "00000007-0000-4000-8000-000000001163",
        "00000007-0000-4000-8000-000000001164",
        "00000007-0000-4000-8000-000000001165"
      ]
    },
    {
      leafKey: "A4.9-A#118",
      code: "A4.9-A",
      chapterCode: "A4",
      sectionCode: "A4.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173"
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
        "00000007-0000-4000-8000-000000001171",
        "00000007-0000-4000-8000-000000001172",
        "00000007-0000-4000-8000-000000001173"
      ]
    },
    {
      leafKey: "A4.P-Q#119",
      code: "A4.P-Q",
      chapterCode: "A4",
      sectionCode: "A4.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000001181",
        "00000007-0000-4000-8000-000000001182",
        "00000007-0000-4000-8000-000000001183"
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
        "00000007-0000-4000-8000-000000001181",
        "00000007-0000-4000-8000-000000001182",
        "00000007-0000-4000-8000-000000001183"
      ]
    }
  ]
};
