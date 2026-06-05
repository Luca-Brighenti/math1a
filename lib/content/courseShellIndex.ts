import type { Chapter, SubLesson, Topic } from "./types";

export interface BossFightIndexEntry {
  id: string;
  key: string;
  topicId: string;
  title: string;
  description: string;
  questionCount: number;
  timeLimitSeconds: number;
  passingScorePercent: number;
}

export const fullCourseChapters: Chapter[] = [
  {
    id: "00000001-0000-4000-8000-000000000001",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A1",
    strand: "algebra",
    title: "Introduction to Vectors",
    order: 1,
    topicIds: ["00000002-0000-4000-8000-000000000001"],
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
  {
    id: "00000001-0000-4000-8000-000000000002",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A2",
    strand: "algebra",
    title: "Vector Geometry",
    order: 2,
    topicIds: ["00000002-0000-4000-8000-000000000002"],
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
  {
    id: "00000001-0000-4000-8000-000000000003",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A3",
    strand: "algebra",
    title: "Complex Numbers",
    order: 3,
    topicIds: ["00000002-0000-4000-8000-000000000003"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A3",
        note: "A3"
      }
    ],
    summary: "Full-course study track for Complex Numbers."
  },
  {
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
  {
    id: "00000001-0000-4000-8000-000000000005",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A5",
    strand: "algebra",
    title: "Matrices",
    order: 5,
    topicIds: ["00000002-0000-4000-8000-000000000005"],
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
  {
    id: "00000001-0000-4000-8000-000000000006",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C1",
    strand: "calculus",
    title: "Sets, Inequalities and Functions",
    order: 6,
    topicIds: ["00000002-0000-4000-8000-000000000006"],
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
  {
    id: "00000001-0000-4000-8000-000000000007",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C2",
    strand: "calculus",
    title: "Limits",
    order: 7,
    topicIds: ["00000002-0000-4000-8000-000000000007"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2",
        note: "C2"
      }
    ],
    summary: "Full-course study track for Limits."
  },
  {
    id: "00000001-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C3",
    strand: "calculus",
    title: "Properties of Continuous Functions",
    order: 8,
    topicIds: ["00000002-0000-4000-8000-000000000008"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C3",
        note: "C3"
      }
    ],
    summary: "Full-course study track for Properties of Continuous Functions."
  },
  {
    id: "00000001-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C4",
    strand: "calculus",
    title: "Differentiable Functions",
    order: 9,
    topicIds: ["00000002-0000-4000-8000-000000000009"],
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
  {
    id: "00000001-0000-4000-8000-000000000010",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C5",
    strand: "calculus",
    title: "Mean Value Theorem and Applications",
    order: 10,
    topicIds: ["00000002-0000-4000-8000-000000000010"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C5",
        note: "C5"
      }
    ],
    summary: "Full-course study track for Mean Value Theorem and Applications."
  },
  {
    id: "00000001-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C6",
    strand: "calculus",
    title: "Inverse Functions",
    order: 11,
    topicIds: ["00000002-0000-4000-8000-000000000011"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C6",
        note: "C6"
      }
    ],
    summary: "Full-course study track for Inverse Functions."
  },
  {
    id: "00000001-0000-4000-8000-000000000012",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C7",
    strand: "calculus",
    title: "Curve Sketching",
    order: 12,
    topicIds: ["00000002-0000-4000-8000-000000000012"],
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
  {
    id: "00000001-0000-4000-8000-000000000013",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C8",
    strand: "calculus",
    title: "Integration",
    order: 13,
    topicIds: ["00000002-0000-4000-8000-000000000013"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C8",
        note: "C8"
      }
    ],
    summary: "Full-course study track for Integration."
  },
  {
    id: "00000001-0000-4000-8000-000000000014",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C9",
    strand: "calculus",
    title: "Logarithmic and Exponential Functions",
    order: 14,
    topicIds: ["00000002-0000-4000-8000-000000000014"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C9",
        note: "C9"
      }
    ],
    summary: "Full-course study track for Logarithmic and Exponential Functions."
  },
  {
    id: "00000001-0000-4000-8000-000000000015",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C10",
    strand: "calculus",
    title: "Hyperbolic Functions",
    order: 15,
    topicIds: ["00000002-0000-4000-8000-000000000015"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C10",
        note: "C10"
      }
    ],
    summary: "Full-course study track for Hyperbolic Functions."
  },
  {
    id: "00000001-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "R1",
    strand: "revision",
    title: "Prerequisite Algebra and Calculus Revision",
    order: 16,
    topicIds: ["00000002-0000-4000-8000-000000000016"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ],
    summary: "Full-course study track for Prerequisite Algebra and Calculus Revision."
  }
];

export const fullCourseTopics: Topic[] = [
  {
    id: "00000002-0000-4000-8000-000000000001",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A1",
    strand: "algebra",
    course: "shared",
    title: "Introduction to Vectors",
    summary:
      "scalar versus vector quantities; magnitude and direction; geometric vector notation. geometric vectors as the notes' first model of vectors before the algebraic R^n definition. two-dimensional vector quantities, bearings, component resol...",
    order: 1,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000001",
      "00000003-0000-4000-8000-000000000002",
      "00000003-0000-4000-8000-000000000003",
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
      "00000003-0000-4000-8000-000000000033"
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
  {
    id: "00000002-0000-4000-8000-000000000002",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A2",
    strand: "algebra",
    course: "shared",
    title: "Vector Geometry",
    summary:
      "vector norm as length in R^n and geometric distance. compute vector lengths; interpret length geometrically. dot product definition, arithmetic properties, and angle interpretation.",
    order: 2,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000001"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000034",
      "00000003-0000-4000-8000-000000000035",
      "00000003-0000-4000-8000-000000000036",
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
      "00000003-0000-4000-8000-000000000064"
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
  {
    id: "00000002-0000-4000-8000-000000000003",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A3",
    strand: "algebra",
    course: "shared",
    title: "Complex Numbers",
    summary:
      "review of number systems N, Z, Q, R, C and the motivation for extending number systems. nested number systems; closure motivation for complex numbers. imaginary unit and standard complex form.",
    order: 3,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000002"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000065",
      "00000003-0000-4000-8000-000000000066",
      "00000003-0000-4000-8000-000000000067",
      "00000003-0000-4000-8000-000000000068",
      "00000003-0000-4000-8000-000000000069",
      "00000003-0000-4000-8000-000000000070",
      "00000003-0000-4000-8000-000000000071",
      "00000003-0000-4000-8000-000000000072",
      "00000003-0000-4000-8000-000000000073",
      "00000003-0000-4000-8000-000000000074",
      "00000003-0000-4000-8000-000000000075",
      "00000003-0000-4000-8000-000000000076",
      "00000003-0000-4000-8000-000000000077",
      "00000003-0000-4000-8000-000000000078",
      "00000003-0000-4000-8000-000000000079",
      "00000003-0000-4000-8000-000000000080",
      "00000003-0000-4000-8000-000000000081",
      "00000003-0000-4000-8000-000000000082",
      "00000003-0000-4000-8000-000000000083",
      "00000003-0000-4000-8000-000000000084",
      "00000003-0000-4000-8000-000000000085",
      "00000003-0000-4000-8000-000000000086",
      "00000003-0000-4000-8000-000000000087",
      "00000003-0000-4000-8000-000000000088",
      "00000003-0000-4000-8000-000000000089",
      "00000003-0000-4000-8000-000000000090",
      "00000003-0000-4000-8000-000000000091",
      "00000003-0000-4000-8000-000000000092",
      "00000003-0000-4000-8000-000000000093",
      "00000003-0000-4000-8000-000000000094",
      "00000003-0000-4000-8000-000000000095",
      "00000003-0000-4000-8000-000000000096",
      "00000003-0000-4000-8000-000000000097"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A3",
        note: "A3"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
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
  {
    id: "00000002-0000-4000-8000-000000000005",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A5",
    strand: "algebra",
    course: "shared",
    title: "Matrices",
    summary:
      "matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. matrix multiplication and compatible dimensions. matrix arithmetic and systems of linear equations.",
    order: 5,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000004"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000120",
      "00000003-0000-4000-8000-000000000121",
      "00000003-0000-4000-8000-000000000122",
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
      "00000003-0000-4000-8000-000000000144"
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
  {
    id: "00000002-0000-4000-8000-000000000006",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C1",
    strand: "calculus",
    course: "shared",
    title: "Sets, Inequalities and Functions",
    summary:
      "natural, integer, rational, real intervals and set notation; subset relation. classify numbers; use interval and set-builder notation. algebraic inequalities, sign charts, rational inequalities, and interval solutions.",
    order: 6,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000145",
      "00000003-0000-4000-8000-000000000146",
      "00000003-0000-4000-8000-000000000147",
      "00000003-0000-4000-8000-000000000148",
      "00000003-0000-4000-8000-000000000149",
      "00000003-0000-4000-8000-000000000150",
      "00000003-0000-4000-8000-000000000151",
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
      "00000003-0000-4000-8000-000000000165"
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
  {
    id: "00000002-0000-4000-8000-000000000007",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C2",
    strand: "calculus",
    course: "shared",
    title: "Limits",
    summary:
      "limit as x tends to infinity; large-x behaviour. basic rules for limits at infinity. the pinching theorem at infinity.",
    order: 7,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000006"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000166",
      "00000003-0000-4000-8000-000000000167",
      "00000003-0000-4000-8000-000000000168",
      "00000003-0000-4000-8000-000000000169",
      "00000003-0000-4000-8000-000000000170",
      "00000003-0000-4000-8000-000000000171",
      "00000003-0000-4000-8000-000000000172",
      "00000003-0000-4000-8000-000000000173",
      "00000003-0000-4000-8000-000000000174",
      "00000003-0000-4000-8000-000000000175",
      "00000003-0000-4000-8000-000000000176",
      "00000003-0000-4000-8000-000000000177",
      "00000003-0000-4000-8000-000000000178",
      "00000003-0000-4000-8000-000000000179",
      "00000003-0000-4000-8000-000000000180",
      "00000003-0000-4000-8000-000000000181",
      "00000003-0000-4000-8000-000000000182",
      "00000003-0000-4000-8000-000000000183",
      "00000003-0000-4000-8000-000000000184",
      "00000003-0000-4000-8000-000000000185",
      "00000003-0000-4000-8000-000000000186",
      "00000003-0000-4000-8000-000000000187"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2",
        note: "C2"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: "00000002-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C3",
    strand: "calculus",
    course: "shared",
    title: "Properties of Continuous Functions",
    summary:
      "sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. prove or classify continuity of combined functions. continuity on open, closed, and half-open intervals.",
    order: 8,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000007"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000188",
      "00000003-0000-4000-8000-000000000189",
      "00000003-0000-4000-8000-000000000190",
      "00000003-0000-4000-8000-000000000191",
      "00000003-0000-4000-8000-000000000192",
      "00000003-0000-4000-8000-000000000193",
      "00000003-0000-4000-8000-000000000194",
      "00000003-0000-4000-8000-000000000195",
      "00000003-0000-4000-8000-000000000196"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C3",
        note: "C3"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: "00000002-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C4",
    strand: "calculus",
    course: "shared",
    title: "Differentiable Functions",
    summary:
      "gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. compute derivatives from first principles; interpret tangent slopes. constant, power, sum, product, quotient, and cha...",
    order: 9,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000008"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000197",
      "00000003-0000-4000-8000-000000000198",
      "00000003-0000-4000-8000-000000000199",
      "00000003-0000-4000-8000-000000000200",
      "00000003-0000-4000-8000-000000000201",
      "00000003-0000-4000-8000-000000000202",
      "00000003-0000-4000-8000-000000000203",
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
      "00000003-0000-4000-8000-000000000215"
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
  {
    id: "00000002-0000-4000-8000-000000000010",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C5",
    strand: "calculus",
    course: "shared",
    title: "Mean Value Theorem and Applications",
    summary:
      "mean value theorem with continuity/differentiability hypotheses. verify hypotheses and find/interpret MVT points. Rolle-style auxiliary function proof.",
    order: 10,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000009"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000216",
      "00000003-0000-4000-8000-000000000217",
      "00000003-0000-4000-8000-000000000218",
      "00000003-0000-4000-8000-000000000219",
      "00000003-0000-4000-8000-000000000220",
      "00000003-0000-4000-8000-000000000221",
      "00000003-0000-4000-8000-000000000222",
      "00000003-0000-4000-8000-000000000223",
      "00000003-0000-4000-8000-000000000224",
      "00000003-0000-4000-8000-000000000225",
      "00000003-0000-4000-8000-000000000226",
      "00000003-0000-4000-8000-000000000227",
      "00000003-0000-4000-8000-000000000228",
      "00000003-0000-4000-8000-000000000229",
      "00000003-0000-4000-8000-000000000230",
      "00000003-0000-4000-8000-000000000231",
      "00000003-0000-4000-8000-000000000232",
      "00000003-0000-4000-8000-000000000233",
      "00000003-0000-4000-8000-000000000234",
      "00000003-0000-4000-8000-000000000235",
      "00000003-0000-4000-8000-000000000236",
      "00000003-0000-4000-8000-000000000237",
      "00000003-0000-4000-8000-000000000238",
      "00000003-0000-4000-8000-000000000239"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C5",
        note: "C5"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: "00000002-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C6",
    strand: "calculus",
    course: "shared",
    title: "Inverse Functions",
    summary:
      "undoing functions and graphical intuition for inverses. one-to-one/injective function and horizontal-line test. horizontal line test; monotone increasing or decreasing functions are one-to-one.",
    order: 11,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000010"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000240",
      "00000003-0000-4000-8000-000000000241",
      "00000003-0000-4000-8000-000000000242",
      "00000003-0000-4000-8000-000000000243",
      "00000003-0000-4000-8000-000000000244",
      "00000003-0000-4000-8000-000000000245",
      "00000003-0000-4000-8000-000000000246",
      "00000003-0000-4000-8000-000000000247",
      "00000003-0000-4000-8000-000000000248",
      "00000003-0000-4000-8000-000000000249",
      "00000003-0000-4000-8000-000000000250",
      "00000003-0000-4000-8000-000000000251",
      "00000003-0000-4000-8000-000000000252",
      "00000003-0000-4000-8000-000000000253"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C6",
        note: "C6"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: "00000002-0000-4000-8000-000000000012",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C7",
    strand: "calculus",
    course: "shared",
    title: "Curve Sketching",
    summary:
      "graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. checklist for sketching curves from a ...",
    order: 12,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000011"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000254",
      "00000003-0000-4000-8000-000000000255",
      "00000003-0000-4000-8000-000000000256",
      "00000003-0000-4000-8000-000000000257",
      "00000003-0000-4000-8000-000000000258",
      "00000003-0000-4000-8000-000000000259",
      "00000003-0000-4000-8000-000000000260",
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
      "00000003-0000-4000-8000-000000000271"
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
  {
    id: "00000002-0000-4000-8000-000000000013",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C8",
    strand: "calculus",
    course: "shared",
    title: "Integration",
    summary:
      "area under a curve; partition; Riemann sum; Riemann integral; integrability. area of regions with curved boundaries. approximations of area using Riemann sums.",
    order: 13,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000012"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000272",
      "00000003-0000-4000-8000-000000000273",
      "00000003-0000-4000-8000-000000000274",
      "00000003-0000-4000-8000-000000000275",
      "00000003-0000-4000-8000-000000000276",
      "00000003-0000-4000-8000-000000000277",
      "00000003-0000-4000-8000-000000000278",
      "00000003-0000-4000-8000-000000000279",
      "00000003-0000-4000-8000-000000000280",
      "00000003-0000-4000-8000-000000000281",
      "00000003-0000-4000-8000-000000000282",
      "00000003-0000-4000-8000-000000000283",
      "00000003-0000-4000-8000-000000000284",
      "00000003-0000-4000-8000-000000000285",
      "00000003-0000-4000-8000-000000000286",
      "00000003-0000-4000-8000-000000000287",
      "00000003-0000-4000-8000-000000000288",
      "00000003-0000-4000-8000-000000000289",
      "00000003-0000-4000-8000-000000000290",
      "00000003-0000-4000-8000-000000000291",
      "00000003-0000-4000-8000-000000000292",
      "00000003-0000-4000-8000-000000000293",
      "00000003-0000-4000-8000-000000000294",
      "00000003-0000-4000-8000-000000000295",
      "00000003-0000-4000-8000-000000000296",
      "00000003-0000-4000-8000-000000000297",
      "00000003-0000-4000-8000-000000000298",
      "00000003-0000-4000-8000-000000000299",
      "00000003-0000-4000-8000-000000000300",
      "00000003-0000-4000-8000-000000000301",
      "00000003-0000-4000-8000-000000000302",
      "00000003-0000-4000-8000-000000000303"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C8",
        note: "C8"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: "00000002-0000-4000-8000-000000000014",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C9",
    strand: "calculus",
    course: "shared",
    title: "Logarithmic and Exponential Functions",
    summary:
      "power laws and logarithm laws as calculus prerequisites. natural logarithm via integral/area viewpoint where introduced; domain/range. natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links.",
    order: 14,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000013"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000304",
      "00000003-0000-4000-8000-000000000305",
      "00000003-0000-4000-8000-000000000306",
      "00000003-0000-4000-8000-000000000307",
      "00000003-0000-4000-8000-000000000308",
      "00000003-0000-4000-8000-000000000309",
      "00000003-0000-4000-8000-000000000310",
      "00000003-0000-4000-8000-000000000311",
      "00000003-0000-4000-8000-000000000312",
      "00000003-0000-4000-8000-000000000313",
      "00000003-0000-4000-8000-000000000314",
      "00000003-0000-4000-8000-000000000315",
      "00000003-0000-4000-8000-000000000316",
      "00000003-0000-4000-8000-000000000317",
      "00000003-0000-4000-8000-000000000318"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C9",
        note: "C9"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: "00000002-0000-4000-8000-000000000015",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C10",
    strand: "calculus",
    course: "shared",
    title: "Hyperbolic Functions",
    summary:
      "hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. basic cosh/sinh properties and graph behaviour. evaluate and graph sinh/cosh.",
    order: 15,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000014"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000319",
      "00000003-0000-4000-8000-000000000320",
      "00000003-0000-4000-8000-000000000321",
      "00000003-0000-4000-8000-000000000322",
      "00000003-0000-4000-8000-000000000323",
      "00000003-0000-4000-8000-000000000324",
      "00000003-0000-4000-8000-000000000325",
      "00000003-0000-4000-8000-000000000326",
      "00000003-0000-4000-8000-000000000327",
      "00000003-0000-4000-8000-000000000328",
      "00000003-0000-4000-8000-000000000329",
      "00000003-0000-4000-8000-000000000330",
      "00000003-0000-4000-8000-000000000331",
      "00000003-0000-4000-8000-000000000332",
      "00000003-0000-4000-8000-000000000333",
      "00000003-0000-4000-8000-000000000334",
      "00000003-0000-4000-8000-000000000335",
      "00000003-0000-4000-8000-000000000336"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C10",
        note: "C10"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: true
  },
  {
    id: "00000002-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "R1",
    strand: "revision",
    course: "shared",
    title: "Prerequisite Algebra and Calculus Revision",
    summary:
      "sketch regions, solve polynomial/rational/absolute inequalities. exact values, compound/double-angle formulae, amplitude/period, single-sine form. domain/range, graph sketching, split functions, tangent identity.",
    order: 16,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000337",
      "00000003-0000-4000-8000-000000000338",
      "00000003-0000-4000-8000-000000000339",
      "00000003-0000-4000-8000-000000000340",
      "00000003-0000-4000-8000-000000000341",
      "00000003-0000-4000-8000-000000000342",
      "00000003-0000-4000-8000-000000000343",
      "00000003-0000-4000-8000-000000000344",
      "00000003-0000-4000-8000-000000000345",
      "00000003-0000-4000-8000-000000000346",
      "00000003-0000-4000-8000-000000000347",
      "00000003-0000-4000-8000-000000000348",
      "00000003-0000-4000-8000-000000000349"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  }
];

export const fullCourseSubLessons: SubLesson[] = [
  {
    id: "00000016-0000-4000-8000-000000000001",
    chapterCode: "A1",
    topicId: "00000002-0000-4000-8000-000000000001",
    code: "A1.1",
    title: "Vector quantities",
    summary:
      "scalar versus vector quantities; magnitude and direction; geometric vector notation.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000001",
      "00000004-0000-4000-8000-000000000002",
      "00000004-0000-4000-8000-000000000003",
      "00000004-0000-4000-8000-000000000004",
      "00000004-0000-4000-8000-000000000005"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000001",
      "00000005-0000-4000-8000-000000000002",
      "00000005-0000-4000-8000-000000000003",
      "00000005-0000-4000-8000-000000000004",
      "00000005-0000-4000-8000-000000000005"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000001",
      "00000007-0000-4000-8000-000000000002",
      "00000007-0000-4000-8000-000000000003",
      "00000007-0000-4000-8000-000000000004",
      "00000007-0000-4000-8000-000000000005",
      "00000007-0000-4000-8000-000000000011",
      "00000007-0000-4000-8000-000000000012",
      "00000007-0000-4000-8000-000000000013",
      "00000007-0000-4000-8000-000000000014",
      "00000007-0000-4000-8000-000000000015",
      "00000007-0000-4000-8000-000000000021",
      "00000007-0000-4000-8000-000000000022",
      "00000007-0000-4000-8000-000000000023",
      "00000007-0000-4000-8000-000000000024",
      "00000007-0000-4000-8000-000000000025",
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
    quickCheckCount: 25
  },
  {
    id: "00000016-0000-4000-8000-000000000002",
    chapterCode: "A1",
    topicId: "00000002-0000-4000-8000-000000000001",
    code: "A1.2",
    title: "Vector quantities and R^n",
    summary:
      "coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000006",
      "00000004-0000-4000-8000-000000000007",
      "00000004-0000-4000-8000-000000000008",
      "00000004-0000-4000-8000-000000000009",
      "00000004-0000-4000-8000-000000000010",
      "00000004-0000-4000-8000-000000000011"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000006",
      "00000005-0000-4000-8000-000000000007",
      "00000005-0000-4000-8000-000000000008",
      "00000005-0000-4000-8000-000000000009",
      "00000005-0000-4000-8000-000000000010",
      "00000005-0000-4000-8000-000000000011"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000051",
      "00000007-0000-4000-8000-000000000052",
      "00000007-0000-4000-8000-000000000053",
      "00000007-0000-4000-8000-000000000054",
      "00000007-0000-4000-8000-000000000055",
      "00000007-0000-4000-8000-000000000061",
      "00000007-0000-4000-8000-000000000062",
      "00000007-0000-4000-8000-000000000063",
      "00000007-0000-4000-8000-000000000064",
      "00000007-0000-4000-8000-000000000065",
      "00000007-0000-4000-8000-000000000071",
      "00000007-0000-4000-8000-000000000072",
      "00000007-0000-4000-8000-000000000073",
      "00000007-0000-4000-8000-000000000074",
      "00000007-0000-4000-8000-000000000075",
      "00000007-0000-4000-8000-000000000081",
      "00000007-0000-4000-8000-000000000082",
      "00000007-0000-4000-8000-000000000083",
      "00000007-0000-4000-8000-000000000084",
      "00000007-0000-4000-8000-000000000085",
      "00000007-0000-4000-8000-000000000091",
      "00000007-0000-4000-8000-000000000092",
      "00000007-0000-4000-8000-000000000093",
      "00000007-0000-4000-8000-000000000101",
      "00000007-0000-4000-8000-000000000102",
      "00000007-0000-4000-8000-000000000103",
      "00000007-0000-4000-8000-000000000104",
      "00000007-0000-4000-8000-000000000105"
    ],
    quickCheckCount: 28
  },
  {
    id: "00000016-0000-4000-8000-000000000003",
    chapterCode: "A1",
    topicId: "00000002-0000-4000-8000-000000000001",
    code: "A1.3",
    title: "R^n and analytic geometry",
    summary:
      "analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000012",
      "00000004-0000-4000-8000-000000000013",
      "00000004-0000-4000-8000-000000000014",
      "00000004-0000-4000-8000-000000000015",
      "00000004-0000-4000-8000-000000000016",
      "00000004-0000-4000-8000-000000000017"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000012",
      "00000005-0000-4000-8000-000000000013",
      "00000005-0000-4000-8000-000000000014",
      "00000005-0000-4000-8000-000000000015",
      "00000005-0000-4000-8000-000000000016",
      "00000005-0000-4000-8000-000000000017"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000111",
      "00000007-0000-4000-8000-000000000112",
      "00000007-0000-4000-8000-000000000113",
      "00000007-0000-4000-8000-000000000114",
      "00000007-0000-4000-8000-000000000115",
      "00000007-0000-4000-8000-000000000121",
      "00000007-0000-4000-8000-000000000122",
      "00000007-0000-4000-8000-000000000123",
      "00000007-0000-4000-8000-000000000124",
      "00000007-0000-4000-8000-000000000125",
      "00000007-0000-4000-8000-000000000131",
      "00000007-0000-4000-8000-000000000132",
      "00000007-0000-4000-8000-000000000133",
      "00000007-0000-4000-8000-000000000134",
      "00000007-0000-4000-8000-000000000135",
      "00000007-0000-4000-8000-000000000141",
      "00000007-0000-4000-8000-000000000142",
      "00000007-0000-4000-8000-000000000143",
      "00000007-0000-4000-8000-000000000144",
      "00000007-0000-4000-8000-000000000145",
      "00000007-0000-4000-8000-000000000151",
      "00000007-0000-4000-8000-000000000152",
      "00000007-0000-4000-8000-000000000153",
      "00000007-0000-4000-8000-000000000154",
      "00000007-0000-4000-8000-000000000155",
      "00000007-0000-4000-8000-000000000161",
      "00000007-0000-4000-8000-000000000162",
      "00000007-0000-4000-8000-000000000163",
      "00000007-0000-4000-8000-000000000164",
      "00000007-0000-4000-8000-000000000165"
    ],
    quickCheckCount: 30
  },
  {
    id: "00000016-0000-4000-8000-000000000004",
    chapterCode: "A1",
    topicId: "00000002-0000-4000-8000-000000000001",
    code: "A1.4",
    title: "Lines",
    summary:
      "lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000018",
      "00000004-0000-4000-8000-000000000019",
      "00000004-0000-4000-8000-000000000020",
      "00000004-0000-4000-8000-000000000021",
      "00000004-0000-4000-8000-000000000022",
      "00000004-0000-4000-8000-000000000023"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000018",
      "00000005-0000-4000-8000-000000000019",
      "00000005-0000-4000-8000-000000000020",
      "00000005-0000-4000-8000-000000000021",
      "00000005-0000-4000-8000-000000000022",
      "00000005-0000-4000-8000-000000000023"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000171",
      "00000007-0000-4000-8000-000000000172",
      "00000007-0000-4000-8000-000000000173",
      "00000007-0000-4000-8000-000000000174",
      "00000007-0000-4000-8000-000000000175",
      "00000007-0000-4000-8000-000000000181",
      "00000007-0000-4000-8000-000000000182",
      "00000007-0000-4000-8000-000000000183",
      "00000007-0000-4000-8000-000000000184",
      "00000007-0000-4000-8000-000000000185",
      "00000007-0000-4000-8000-000000000191",
      "00000007-0000-4000-8000-000000000192",
      "00000007-0000-4000-8000-000000000193",
      "00000007-0000-4000-8000-000000000194",
      "00000007-0000-4000-8000-000000000195",
      "00000007-0000-4000-8000-000000000201",
      "00000007-0000-4000-8000-000000000202",
      "00000007-0000-4000-8000-000000000203",
      "00000007-0000-4000-8000-000000000204",
      "00000007-0000-4000-8000-000000000205",
      "00000007-0000-4000-8000-000000000211",
      "00000007-0000-4000-8000-000000000212",
      "00000007-0000-4000-8000-000000000213",
      "00000007-0000-4000-8000-000000000214",
      "00000007-0000-4000-8000-000000000215",
      "00000007-0000-4000-8000-000000000221",
      "00000007-0000-4000-8000-000000000222",
      "00000007-0000-4000-8000-000000000223",
      "00000007-0000-4000-8000-000000000224",
      "00000007-0000-4000-8000-000000000225"
    ],
    quickCheckCount: 30
  },
  {
    id: "00000016-0000-4000-8000-000000000005",
    chapterCode: "A1",
    topicId: "00000002-0000-4000-8000-000000000001",
    code: "A1.5",
    title: "Planes",
    summary:
      "planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms.",
    order: 5,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000024",
      "00000004-0000-4000-8000-000000000025",
      "00000004-0000-4000-8000-000000000026",
      "00000004-0000-4000-8000-000000000027",
      "00000004-0000-4000-8000-000000000028",
      "00000004-0000-4000-8000-000000000029",
      "00000004-0000-4000-8000-000000000030"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000024",
      "00000005-0000-4000-8000-000000000025",
      "00000005-0000-4000-8000-000000000026",
      "00000005-0000-4000-8000-000000000027",
      "00000005-0000-4000-8000-000000000028",
      "00000005-0000-4000-8000-000000000029",
      "00000005-0000-4000-8000-000000000030"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000231",
      "00000007-0000-4000-8000-000000000232",
      "00000007-0000-4000-8000-000000000233",
      "00000007-0000-4000-8000-000000000234",
      "00000007-0000-4000-8000-000000000235",
      "00000007-0000-4000-8000-000000000241",
      "00000007-0000-4000-8000-000000000242",
      "00000007-0000-4000-8000-000000000243",
      "00000007-0000-4000-8000-000000000244",
      "00000007-0000-4000-8000-000000000245",
      "00000007-0000-4000-8000-000000000251",
      "00000007-0000-4000-8000-000000000252",
      "00000007-0000-4000-8000-000000000253",
      "00000007-0000-4000-8000-000000000254",
      "00000007-0000-4000-8000-000000000255",
      "00000007-0000-4000-8000-000000000261",
      "00000007-0000-4000-8000-000000000262",
      "00000007-0000-4000-8000-000000000263",
      "00000007-0000-4000-8000-000000000264",
      "00000007-0000-4000-8000-000000000265",
      "00000007-0000-4000-8000-000000000271",
      "00000007-0000-4000-8000-000000000272",
      "00000007-0000-4000-8000-000000000273",
      "00000007-0000-4000-8000-000000000274",
      "00000007-0000-4000-8000-000000000275",
      "00000007-0000-4000-8000-000000000281",
      "00000007-0000-4000-8000-000000000282",
      "00000007-0000-4000-8000-000000000283",
      "00000007-0000-4000-8000-000000000291",
      "00000007-0000-4000-8000-000000000292",
      "00000007-0000-4000-8000-000000000293",
      "00000007-0000-4000-8000-000000000294",
      "00000007-0000-4000-8000-000000000295"
    ],
    quickCheckCount: 33
  },
  {
    id: "00000016-0000-4000-8000-000000000006",
    chapterCode: "A1",
    topicId: "00000002-0000-4000-8000-000000000001",
    code: "A1.6",
    title: "Vectors and Maple",
    summary:
      "Maple vector syntax for creating vectors, vector operations, lines, and planes.",
    order: 6,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000031",
      "00000004-0000-4000-8000-000000000032"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000031",
      "00000005-0000-4000-8000-000000000032"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000301",
      "00000007-0000-4000-8000-000000000302",
      "00000007-0000-4000-8000-000000000303",
      "00000007-0000-4000-8000-000000000311",
      "00000007-0000-4000-8000-000000000312",
      "00000007-0000-4000-8000-000000000313"
    ],
    quickCheckCount: 6
  },
  {
    id: "00000016-0000-4000-8000-000000000007",
    chapterCode: "A1",
    topicId: "00000002-0000-4000-8000-000000000001",
    code: "A1.P",
    title: "Problems for Chapter 1",
    summary:
      "vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions.",
    order: 7,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000033"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000033"],
    questionIds: [
      "00000007-0000-4000-8000-000000000321",
      "00000007-0000-4000-8000-000000000322",
      "00000007-0000-4000-8000-000000000323"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000008",
    chapterCode: "A2",
    topicId: "00000002-0000-4000-8000-000000000002",
    code: "A2.1",
    title: "Lengths",
    summary: "vector norm as length in R^n and geometric distance.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000034",
      "00000004-0000-4000-8000-000000000035"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000034",
      "00000005-0000-4000-8000-000000000035"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000331",
      "00000007-0000-4000-8000-000000000332",
      "00000007-0000-4000-8000-000000000333",
      "00000007-0000-4000-8000-000000000334",
      "00000007-0000-4000-8000-000000000335",
      "00000007-0000-4000-8000-000000000341",
      "00000007-0000-4000-8000-000000000342",
      "00000007-0000-4000-8000-000000000343",
      "00000007-0000-4000-8000-000000000344",
      "00000007-0000-4000-8000-000000000345"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000009",
    chapterCode: "A2",
    topicId: "00000002-0000-4000-8000-000000000002",
    code: "A2.2",
    title: "The dot product",
    summary: "dot product definition, arithmetic properties, and angle interpretation.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000036",
      "00000004-0000-4000-8000-000000000037",
      "00000004-0000-4000-8000-000000000038",
      "00000004-0000-4000-8000-000000000039"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000036",
      "00000005-0000-4000-8000-000000000037",
      "00000005-0000-4000-8000-000000000038",
      "00000005-0000-4000-8000-000000000039"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000351",
      "00000007-0000-4000-8000-000000000352",
      "00000007-0000-4000-8000-000000000353",
      "00000007-0000-4000-8000-000000000354",
      "00000007-0000-4000-8000-000000000355",
      "00000007-0000-4000-8000-000000000361",
      "00000007-0000-4000-8000-000000000362",
      "00000007-0000-4000-8000-000000000363",
      "00000007-0000-4000-8000-000000000364",
      "00000007-0000-4000-8000-000000000365",
      "00000007-0000-4000-8000-000000000371",
      "00000007-0000-4000-8000-000000000372",
      "00000007-0000-4000-8000-000000000373",
      "00000007-0000-4000-8000-000000000374",
      "00000007-0000-4000-8000-000000000375",
      "00000007-0000-4000-8000-000000000381",
      "00000007-0000-4000-8000-000000000382",
      "00000007-0000-4000-8000-000000000383",
      "00000007-0000-4000-8000-000000000384",
      "00000007-0000-4000-8000-000000000385"
    ],
    quickCheckCount: 20
  },
  {
    id: "00000016-0000-4000-8000-000000000010",
    chapterCode: "A2",
    topicId: "00000002-0000-4000-8000-000000000002",
    code: "A2.3",
    title: "Orthogonality and projection",
    summary:
      "orthogonal vectors, projections, resolving components, and distances to lines.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000040",
      "00000004-0000-4000-8000-000000000041",
      "00000004-0000-4000-8000-000000000042",
      "00000004-0000-4000-8000-000000000043",
      "00000004-0000-4000-8000-000000000044",
      "00000004-0000-4000-8000-000000000045",
      "00000004-0000-4000-8000-000000000046"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000040",
      "00000005-0000-4000-8000-000000000041",
      "00000005-0000-4000-8000-000000000042",
      "00000005-0000-4000-8000-000000000043",
      "00000005-0000-4000-8000-000000000044",
      "00000005-0000-4000-8000-000000000045",
      "00000005-0000-4000-8000-000000000046"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000391",
      "00000007-0000-4000-8000-000000000392",
      "00000007-0000-4000-8000-000000000393",
      "00000007-0000-4000-8000-000000000394",
      "00000007-0000-4000-8000-000000000395",
      "00000007-0000-4000-8000-000000000401",
      "00000007-0000-4000-8000-000000000402",
      "00000007-0000-4000-8000-000000000403",
      "00000007-0000-4000-8000-000000000404",
      "00000007-0000-4000-8000-000000000405",
      "00000007-0000-4000-8000-000000000411",
      "00000007-0000-4000-8000-000000000412",
      "00000007-0000-4000-8000-000000000413",
      "00000007-0000-4000-8000-000000000414",
      "00000007-0000-4000-8000-000000000415",
      "00000007-0000-4000-8000-000000000421",
      "00000007-0000-4000-8000-000000000422",
      "00000007-0000-4000-8000-000000000423",
      "00000007-0000-4000-8000-000000000424",
      "00000007-0000-4000-8000-000000000425",
      "00000007-0000-4000-8000-000000000431",
      "00000007-0000-4000-8000-000000000432",
      "00000007-0000-4000-8000-000000000433",
      "00000007-0000-4000-8000-000000000434",
      "00000007-0000-4000-8000-000000000435",
      "00000007-0000-4000-8000-000000000441",
      "00000007-0000-4000-8000-000000000442",
      "00000007-0000-4000-8000-000000000443",
      "00000007-0000-4000-8000-000000000451",
      "00000007-0000-4000-8000-000000000452",
      "00000007-0000-4000-8000-000000000453",
      "00000007-0000-4000-8000-000000000454",
      "00000007-0000-4000-8000-000000000455"
    ],
    quickCheckCount: 33
  },
  {
    id: "00000016-0000-4000-8000-000000000011",
    chapterCode: "A2",
    topicId: "00000002-0000-4000-8000-000000000002",
    code: "A2.4",
    title: "The cross product",
    summary:
      "cross product definition, properties, orientation, and geometric meaning.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000047",
      "00000004-0000-4000-8000-000000000048",
      "00000004-0000-4000-8000-000000000049",
      "00000004-0000-4000-8000-000000000050",
      "00000004-0000-4000-8000-000000000051",
      "00000004-0000-4000-8000-000000000052",
      "00000004-0000-4000-8000-000000000053"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000047",
      "00000005-0000-4000-8000-000000000048",
      "00000005-0000-4000-8000-000000000049",
      "00000005-0000-4000-8000-000000000050",
      "00000005-0000-4000-8000-000000000051",
      "00000005-0000-4000-8000-000000000052",
      "00000005-0000-4000-8000-000000000053"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000461",
      "00000007-0000-4000-8000-000000000462",
      "00000007-0000-4000-8000-000000000463",
      "00000007-0000-4000-8000-000000000464",
      "00000007-0000-4000-8000-000000000465",
      "00000007-0000-4000-8000-000000000471",
      "00000007-0000-4000-8000-000000000472",
      "00000007-0000-4000-8000-000000000473",
      "00000007-0000-4000-8000-000000000481",
      "00000007-0000-4000-8000-000000000482",
      "00000007-0000-4000-8000-000000000483",
      "00000007-0000-4000-8000-000000000484",
      "00000007-0000-4000-8000-000000000485",
      "00000007-0000-4000-8000-000000000491",
      "00000007-0000-4000-8000-000000000492",
      "00000007-0000-4000-8000-000000000493",
      "00000007-0000-4000-8000-000000000494",
      "00000007-0000-4000-8000-000000000495",
      "00000007-0000-4000-8000-000000000501",
      "00000007-0000-4000-8000-000000000502",
      "00000007-0000-4000-8000-000000000503",
      "00000007-0000-4000-8000-000000000504",
      "00000007-0000-4000-8000-000000000505",
      "00000007-0000-4000-8000-000000000511",
      "00000007-0000-4000-8000-000000000512",
      "00000007-0000-4000-8000-000000000513",
      "00000007-0000-4000-8000-000000000514",
      "00000007-0000-4000-8000-000000000515",
      "00000007-0000-4000-8000-000000000521",
      "00000007-0000-4000-8000-000000000522",
      "00000007-0000-4000-8000-000000000523",
      "00000007-0000-4000-8000-000000000524",
      "00000007-0000-4000-8000-000000000525"
    ],
    quickCheckCount: 33
  },
  {
    id: "00000016-0000-4000-8000-000000000012",
    chapterCode: "A2",
    topicId: "00000002-0000-4000-8000-000000000002",
    code: "A2.5",
    title: "Scalar triple product and volume",
    summary: "scalar triple product and signed/absolute volume.",
    order: 5,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000054",
      "00000004-0000-4000-8000-000000000055",
      "00000004-0000-4000-8000-000000000056"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000054",
      "00000005-0000-4000-8000-000000000055",
      "00000005-0000-4000-8000-000000000056"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000531",
      "00000007-0000-4000-8000-000000000532",
      "00000007-0000-4000-8000-000000000533",
      "00000007-0000-4000-8000-000000000534",
      "00000007-0000-4000-8000-000000000535",
      "00000007-0000-4000-8000-000000000541",
      "00000007-0000-4000-8000-000000000542",
      "00000007-0000-4000-8000-000000000543",
      "00000007-0000-4000-8000-000000000544",
      "00000007-0000-4000-8000-000000000545",
      "00000007-0000-4000-8000-000000000551",
      "00000007-0000-4000-8000-000000000552",
      "00000007-0000-4000-8000-000000000553",
      "00000007-0000-4000-8000-000000000554",
      "00000007-0000-4000-8000-000000000555"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000013",
    chapterCode: "A2",
    topicId: "00000002-0000-4000-8000-000000000002",
    code: "A2.6",
    title: "Planes in R^3",
    summary: "normal vectors, Cartesian plane equations, and point-plane distances.",
    order: 6,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000057",
      "00000004-0000-4000-8000-000000000058",
      "00000004-0000-4000-8000-000000000059",
      "00000004-0000-4000-8000-000000000060",
      "00000004-0000-4000-8000-000000000061"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000057",
      "00000005-0000-4000-8000-000000000058",
      "00000005-0000-4000-8000-000000000059",
      "00000005-0000-4000-8000-000000000060",
      "00000005-0000-4000-8000-000000000061"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000561",
      "00000007-0000-4000-8000-000000000562",
      "00000007-0000-4000-8000-000000000563",
      "00000007-0000-4000-8000-000000000564",
      "00000007-0000-4000-8000-000000000565",
      "00000007-0000-4000-8000-000000000571",
      "00000007-0000-4000-8000-000000000572",
      "00000007-0000-4000-8000-000000000573",
      "00000007-0000-4000-8000-000000000574",
      "00000007-0000-4000-8000-000000000575",
      "00000007-0000-4000-8000-000000000581",
      "00000007-0000-4000-8000-000000000582",
      "00000007-0000-4000-8000-000000000583",
      "00000007-0000-4000-8000-000000000584",
      "00000007-0000-4000-8000-000000000585",
      "00000007-0000-4000-8000-000000000591",
      "00000007-0000-4000-8000-000000000592",
      "00000007-0000-4000-8000-000000000593",
      "00000007-0000-4000-8000-000000000594",
      "00000007-0000-4000-8000-000000000595",
      "00000007-0000-4000-8000-000000000601",
      "00000007-0000-4000-8000-000000000602",
      "00000007-0000-4000-8000-000000000603",
      "00000007-0000-4000-8000-000000000604",
      "00000007-0000-4000-8000-000000000605"
    ],
    quickCheckCount: 25
  },
  {
    id: "00000016-0000-4000-8000-000000000014",
    chapterCode: "A2",
    topicId: "00000002-0000-4000-8000-000000000002",
    code: "A2.7",
    title: "Geometry and Maple",
    summary:
      "Maple commands for dot products, cross products, projections, plane equations, and distances.",
    order: 7,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000062",
      "00000004-0000-4000-8000-000000000063"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000062",
      "00000005-0000-4000-8000-000000000063"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000611",
      "00000007-0000-4000-8000-000000000612",
      "00000007-0000-4000-8000-000000000613",
      "00000007-0000-4000-8000-000000000621",
      "00000007-0000-4000-8000-000000000622",
      "00000007-0000-4000-8000-000000000623"
    ],
    quickCheckCount: 6
  },
  {
    id: "00000016-0000-4000-8000-000000000015",
    chapterCode: "A2",
    topicId: "00000002-0000-4000-8000-000000000002",
    code: "A2.P",
    title: "Problems for Chapter 2",
    summary:
      "lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple.",
    order: 8,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000064"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000064"],
    questionIds: [
      "00000007-0000-4000-8000-000000000631",
      "00000007-0000-4000-8000-000000000632",
      "00000007-0000-4000-8000-000000000633"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000016",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.1",
    title: "Number systems",
    summary:
      "review of number systems N, Z, Q, R, C and the motivation for extending number systems.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000065",
      "00000004-0000-4000-8000-000000000066"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000065",
      "00000005-0000-4000-8000-000000000066"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000641",
      "00000007-0000-4000-8000-000000000642",
      "00000007-0000-4000-8000-000000000643",
      "00000007-0000-4000-8000-000000000644",
      "00000007-0000-4000-8000-000000000645",
      "00000007-0000-4000-8000-000000000651",
      "00000007-0000-4000-8000-000000000652",
      "00000007-0000-4000-8000-000000000653",
      "00000007-0000-4000-8000-000000000654",
      "00000007-0000-4000-8000-000000000655"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000017",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.2",
    title: "Introduction to complex numbers",
    summary: "imaginary unit and standard complex form.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000067",
      "00000004-0000-4000-8000-000000000068",
      "00000004-0000-4000-8000-000000000069"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000067",
      "00000005-0000-4000-8000-000000000068",
      "00000005-0000-4000-8000-000000000069"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000661",
      "00000007-0000-4000-8000-000000000662",
      "00000007-0000-4000-8000-000000000663",
      "00000007-0000-4000-8000-000000000664",
      "00000007-0000-4000-8000-000000000665",
      "00000007-0000-4000-8000-000000000671",
      "00000007-0000-4000-8000-000000000672",
      "00000007-0000-4000-8000-000000000673",
      "00000007-0000-4000-8000-000000000674",
      "00000007-0000-4000-8000-000000000675",
      "00000007-0000-4000-8000-000000000681",
      "00000007-0000-4000-8000-000000000682",
      "00000007-0000-4000-8000-000000000683",
      "00000007-0000-4000-8000-000000000684",
      "00000007-0000-4000-8000-000000000685"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000018",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.3",
    title: "Arithmetic rules",
    summary: "addition, subtraction, multiplication, division, and field-like rules.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000070",
      "00000004-0000-4000-8000-000000000071",
      "00000004-0000-4000-8000-000000000072"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000070",
      "00000005-0000-4000-8000-000000000071",
      "00000005-0000-4000-8000-000000000072"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000691",
      "00000007-0000-4000-8000-000000000692",
      "00000007-0000-4000-8000-000000000693",
      "00000007-0000-4000-8000-000000000694",
      "00000007-0000-4000-8000-000000000695",
      "00000007-0000-4000-8000-000000000701",
      "00000007-0000-4000-8000-000000000702",
      "00000007-0000-4000-8000-000000000711",
      "00000007-0000-4000-8000-000000000712",
      "00000007-0000-4000-8000-000000000713",
      "00000007-0000-4000-8000-000000000714",
      "00000007-0000-4000-8000-000000000715"
    ],
    quickCheckCount: 12
  },
  {
    id: "00000016-0000-4000-8000-000000000019",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.4",
    title: "Real parts, imaginary parts, conjugates",
    summary:
      "real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000073",
      "00000004-0000-4000-8000-000000000074",
      "00000004-0000-4000-8000-000000000075"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000073",
      "00000005-0000-4000-8000-000000000074",
      "00000005-0000-4000-8000-000000000075"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000721",
      "00000007-0000-4000-8000-000000000722",
      "00000007-0000-4000-8000-000000000723",
      "00000007-0000-4000-8000-000000000724",
      "00000007-0000-4000-8000-000000000725",
      "00000007-0000-4000-8000-000000000731",
      "00000007-0000-4000-8000-000000000732",
      "00000007-0000-4000-8000-000000000733",
      "00000007-0000-4000-8000-000000000734",
      "00000007-0000-4000-8000-000000000735",
      "00000007-0000-4000-8000-000000000741",
      "00000007-0000-4000-8000-000000000742",
      "00000007-0000-4000-8000-000000000743",
      "00000007-0000-4000-8000-000000000744",
      "00000007-0000-4000-8000-000000000745"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000020",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.5",
    title: "Argand diagram",
    summary: "the Argand diagram and complex numbers as plane points/vectors.",
    order: 5,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000076",
      "00000004-0000-4000-8000-000000000077",
      "00000004-0000-4000-8000-000000000078"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000076",
      "00000005-0000-4000-8000-000000000077",
      "00000005-0000-4000-8000-000000000078"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000751",
      "00000007-0000-4000-8000-000000000752",
      "00000007-0000-4000-8000-000000000753",
      "00000007-0000-4000-8000-000000000754",
      "00000007-0000-4000-8000-000000000755",
      "00000007-0000-4000-8000-000000000761",
      "00000007-0000-4000-8000-000000000762",
      "00000007-0000-4000-8000-000000000763",
      "00000007-0000-4000-8000-000000000764",
      "00000007-0000-4000-8000-000000000765",
      "00000007-0000-4000-8000-000000000771",
      "00000007-0000-4000-8000-000000000772",
      "00000007-0000-4000-8000-000000000773",
      "00000007-0000-4000-8000-000000000774",
      "00000007-0000-4000-8000-000000000775"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000021",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.6",
    title: "Polar form, modulus and argument",
    summary:
      "modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument.",
    order: 6,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000079",
      "00000004-0000-4000-8000-000000000080"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000079",
      "00000005-0000-4000-8000-000000000080"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000781",
      "00000007-0000-4000-8000-000000000782",
      "00000007-0000-4000-8000-000000000783",
      "00000007-0000-4000-8000-000000000784",
      "00000007-0000-4000-8000-000000000785",
      "00000007-0000-4000-8000-000000000791",
      "00000007-0000-4000-8000-000000000792",
      "00000007-0000-4000-8000-000000000793",
      "00000007-0000-4000-8000-000000000794",
      "00000007-0000-4000-8000-000000000795"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000022",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.7",
    title: "Properties and applications of polar form",
    summary:
      "properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity.",
    order: 7,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000081",
      "00000004-0000-4000-8000-000000000082"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000081",
      "00000005-0000-4000-8000-000000000082"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000801",
      "00000007-0000-4000-8000-000000000802",
      "00000007-0000-4000-8000-000000000803",
      "00000007-0000-4000-8000-000000000804",
      "00000007-0000-4000-8000-000000000805",
      "00000007-0000-4000-8000-000000000811",
      "00000007-0000-4000-8000-000000000812",
      "00000007-0000-4000-8000-000000000813",
      "00000007-0000-4000-8000-000000000814",
      "00000007-0000-4000-8000-000000000815"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000023",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.8",
    title: "Trigonometric applications",
    summary:
      "derive and use trigonometric identities from complex exponentials/polar form.",
    order: 8,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000083",
      "00000004-0000-4000-8000-000000000084"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000083",
      "00000005-0000-4000-8000-000000000084"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000821",
      "00000007-0000-4000-8000-000000000822",
      "00000007-0000-4000-8000-000000000823",
      "00000007-0000-4000-8000-000000000831",
      "00000007-0000-4000-8000-000000000832",
      "00000007-0000-4000-8000-000000000833",
      "00000007-0000-4000-8000-000000000834",
      "00000007-0000-4000-8000-000000000835"
    ],
    quickCheckCount: 8
  },
  {
    id: "00000016-0000-4000-8000-000000000024",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.9",
    title: "Geometric applications",
    summary: "complex loci as circles, lines, rays, sectors, and regions.",
    order: 9,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000085",
      "00000004-0000-4000-8000-000000000086"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000085",
      "00000005-0000-4000-8000-000000000086"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000841",
      "00000007-0000-4000-8000-000000000842",
      "00000007-0000-4000-8000-000000000843",
      "00000007-0000-4000-8000-000000000844",
      "00000007-0000-4000-8000-000000000845",
      "00000007-0000-4000-8000-000000000851",
      "00000007-0000-4000-8000-000000000852",
      "00000007-0000-4000-8000-000000000853",
      "00000007-0000-4000-8000-000000000854",
      "00000007-0000-4000-8000-000000000855"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000025",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.10",
    title: "Complex polynomials",
    summary:
      "roots, factors, polynomial division/factorisation, and real-coefficient constraints.",
    order: 10,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000087",
      "00000004-0000-4000-8000-000000000088",
      "00000004-0000-4000-8000-000000000089",
      "00000004-0000-4000-8000-000000000090",
      "00000004-0000-4000-8000-000000000091"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000087",
      "00000005-0000-4000-8000-000000000088",
      "00000005-0000-4000-8000-000000000089",
      "00000005-0000-4000-8000-000000000090",
      "00000005-0000-4000-8000-000000000091"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000861",
      "00000007-0000-4000-8000-000000000862",
      "00000007-0000-4000-8000-000000000863",
      "00000007-0000-4000-8000-000000000864",
      "00000007-0000-4000-8000-000000000865",
      "00000007-0000-4000-8000-000000000871",
      "00000007-0000-4000-8000-000000000872",
      "00000007-0000-4000-8000-000000000873",
      "00000007-0000-4000-8000-000000000874",
      "00000007-0000-4000-8000-000000000875",
      "00000007-0000-4000-8000-000000000881",
      "00000007-0000-4000-8000-000000000882",
      "00000007-0000-4000-8000-000000000883",
      "00000007-0000-4000-8000-000000000891",
      "00000007-0000-4000-8000-000000000892",
      "00000007-0000-4000-8000-000000000893",
      "00000007-0000-4000-8000-000000000894",
      "00000007-0000-4000-8000-000000000895",
      "00000007-0000-4000-8000-000000000901",
      "00000007-0000-4000-8000-000000000902",
      "00000007-0000-4000-8000-000000000903",
      "00000007-0000-4000-8000-000000000904",
      "00000007-0000-4000-8000-000000000905"
    ],
    quickCheckCount: 23
  },
  {
    id: "00000016-0000-4000-8000-000000000026",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.11",
    title: "Proof by induction",
    summary:
      "appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns.",
    order: 11,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000092",
      "00000004-0000-4000-8000-000000000093"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000092",
      "00000005-0000-4000-8000-000000000093"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000911",
      "00000007-0000-4000-8000-000000000912",
      "00000007-0000-4000-8000-000000000921",
      "00000007-0000-4000-8000-000000000922"
    ],
    quickCheckCount: 4
  },
  {
    id: "00000016-0000-4000-8000-000000000027",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.12",
    title: "Binomial theorem",
    summary:
      "appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use.",
    order: 12,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000094",
      "00000004-0000-4000-8000-000000000095"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000094",
      "00000005-0000-4000-8000-000000000095"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000000931",
      "00000007-0000-4000-8000-000000000932",
      "00000007-0000-4000-8000-000000000941",
      "00000007-0000-4000-8000-000000000942"
    ],
    quickCheckCount: 4
  },
  {
    id: "00000016-0000-4000-8000-000000000028",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.13",
    title: "Complex numbers and Maple",
    summary: "Maple syntax for complex arithmetic, polar form, roots, and plotting.",
    order: 13,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000096"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000096"],
    questionIds: [
      "00000007-0000-4000-8000-000000000951",
      "00000007-0000-4000-8000-000000000952",
      "00000007-0000-4000-8000-000000000953"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000029",
    chapterCode: "A3",
    topicId: "00000002-0000-4000-8000-000000000003",
    code: "A3.P",
    title: "Problems for Chapter 3",
    summary:
      "arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple.",
    order: 14,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000097"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000097"],
    questionIds: [
      "00000007-0000-4000-8000-000000000961",
      "00000007-0000-4000-8000-000000000962",
      "00000007-0000-4000-8000-000000000963"
    ],
    quickCheckCount: 3
  },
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
  },
  {
    id: "00000016-0000-4000-8000-000000000040",
    chapterCode: "A5",
    topicId: "00000002-0000-4000-8000-000000000005",
    code: "A5.1",
    title: "Matrix arithmetic and algebra",
    summary:
      "matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000120",
      "00000004-0000-4000-8000-000000000121",
      "00000004-0000-4000-8000-000000000122",
      "00000004-0000-4000-8000-000000000123",
      "00000004-0000-4000-8000-000000000124"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000120",
      "00000005-0000-4000-8000-000000000121",
      "00000005-0000-4000-8000-000000000122",
      "00000005-0000-4000-8000-000000000123",
      "00000005-0000-4000-8000-000000000124"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001191",
      "00000007-0000-4000-8000-000000001192",
      "00000007-0000-4000-8000-000000001193",
      "00000007-0000-4000-8000-000000001194",
      "00000007-0000-4000-8000-000000001195",
      "00000007-0000-4000-8000-000000001201",
      "00000007-0000-4000-8000-000000001202",
      "00000007-0000-4000-8000-000000001203",
      "00000007-0000-4000-8000-000000001204",
      "00000007-0000-4000-8000-000000001205",
      "00000007-0000-4000-8000-000000001211",
      "00000007-0000-4000-8000-000000001212",
      "00000007-0000-4000-8000-000000001213",
      "00000007-0000-4000-8000-000000001214",
      "00000007-0000-4000-8000-000000001215",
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
    quickCheckCount: 25
  },
  {
    id: "00000016-0000-4000-8000-000000000041",
    chapterCode: "A5",
    topicId: "00000002-0000-4000-8000-000000000005",
    code: "A5.2",
    title: "Transpose",
    summary: "transpose of a matrix; symmetric matrix; skew-symmetric matrix.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000125",
      "00000004-0000-4000-8000-000000000126",
      "00000004-0000-4000-8000-000000000127",
      "00000004-0000-4000-8000-000000000128"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000125",
      "00000005-0000-4000-8000-000000000126",
      "00000005-0000-4000-8000-000000000127",
      "00000005-0000-4000-8000-000000000128"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001241",
      "00000007-0000-4000-8000-000000001242",
      "00000007-0000-4000-8000-000000001243",
      "00000007-0000-4000-8000-000000001244",
      "00000007-0000-4000-8000-000000001245",
      "00000007-0000-4000-8000-000000001251",
      "00000007-0000-4000-8000-000000001252",
      "00000007-0000-4000-8000-000000001253",
      "00000007-0000-4000-8000-000000001261",
      "00000007-0000-4000-8000-000000001262",
      "00000007-0000-4000-8000-000000001263",
      "00000007-0000-4000-8000-000000001264",
      "00000007-0000-4000-8000-000000001265",
      "00000007-0000-4000-8000-000000001271",
      "00000007-0000-4000-8000-000000001272",
      "00000007-0000-4000-8000-000000001273",
      "00000007-0000-4000-8000-000000001274",
      "00000007-0000-4000-8000-000000001275"
    ],
    quickCheckCount: 18
  },
  {
    id: "00000016-0000-4000-8000-000000000042",
    chapterCode: "A5",
    topicId: "00000002-0000-4000-8000-000000000005",
    code: "A5.3",
    title: "Inverse",
    summary:
      "inverse of a matrix; left inverse; right inverse; invertible/singular matrix.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000129",
      "00000004-0000-4000-8000-000000000130",
      "00000004-0000-4000-8000-000000000131",
      "00000004-0000-4000-8000-000000000132",
      "00000004-0000-4000-8000-000000000133",
      "00000004-0000-4000-8000-000000000134",
      "00000004-0000-4000-8000-000000000135"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000129",
      "00000005-0000-4000-8000-000000000130",
      "00000005-0000-4000-8000-000000000131",
      "00000005-0000-4000-8000-000000000132",
      "00000005-0000-4000-8000-000000000133",
      "00000005-0000-4000-8000-000000000134",
      "00000005-0000-4000-8000-000000000135"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001281",
      "00000007-0000-4000-8000-000000001282",
      "00000007-0000-4000-8000-000000001283",
      "00000007-0000-4000-8000-000000001284",
      "00000007-0000-4000-8000-000000001285",
      "00000007-0000-4000-8000-000000001291",
      "00000007-0000-4000-8000-000000001292",
      "00000007-0000-4000-8000-000000001293",
      "00000007-0000-4000-8000-000000001294",
      "00000007-0000-4000-8000-000000001295",
      "00000007-0000-4000-8000-000000001301",
      "00000007-0000-4000-8000-000000001302",
      "00000007-0000-4000-8000-000000001303",
      "00000007-0000-4000-8000-000000001304",
      "00000007-0000-4000-8000-000000001305",
      "00000007-0000-4000-8000-000000001311",
      "00000007-0000-4000-8000-000000001312",
      "00000007-0000-4000-8000-000000001313",
      "00000007-0000-4000-8000-000000001314",
      "00000007-0000-4000-8000-000000001315",
      "00000007-0000-4000-8000-000000001321",
      "00000007-0000-4000-8000-000000001322",
      "00000007-0000-4000-8000-000000001323",
      "00000007-0000-4000-8000-000000001324",
      "00000007-0000-4000-8000-000000001325",
      "00000007-0000-4000-8000-000000001331",
      "00000007-0000-4000-8000-000000001332",
      "00000007-0000-4000-8000-000000001333",
      "00000007-0000-4000-8000-000000001334",
      "00000007-0000-4000-8000-000000001335",
      "00000007-0000-4000-8000-000000001341",
      "00000007-0000-4000-8000-000000001342",
      "00000007-0000-4000-8000-000000001343",
      "00000007-0000-4000-8000-000000001344",
      "00000007-0000-4000-8000-000000001345"
    ],
    quickCheckCount: 35
  },
  {
    id: "00000016-0000-4000-8000-000000000043",
    chapterCode: "A5",
    topicId: "00000002-0000-4000-8000-000000000005",
    code: "A5.4",
    title: "Determinants",
    summary:
      "determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000136",
      "00000004-0000-4000-8000-000000000137",
      "00000004-0000-4000-8000-000000000138",
      "00000004-0000-4000-8000-000000000139",
      "00000004-0000-4000-8000-000000000140",
      "00000004-0000-4000-8000-000000000141",
      "00000004-0000-4000-8000-000000000142"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000136",
      "00000005-0000-4000-8000-000000000137",
      "00000005-0000-4000-8000-000000000138",
      "00000005-0000-4000-8000-000000000139",
      "00000005-0000-4000-8000-000000000140",
      "00000005-0000-4000-8000-000000000141",
      "00000005-0000-4000-8000-000000000142"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001351",
      "00000007-0000-4000-8000-000000001352",
      "00000007-0000-4000-8000-000000001353",
      "00000007-0000-4000-8000-000000001354",
      "00000007-0000-4000-8000-000000001355",
      "00000007-0000-4000-8000-000000001361",
      "00000007-0000-4000-8000-000000001362",
      "00000007-0000-4000-8000-000000001363",
      "00000007-0000-4000-8000-000000001364",
      "00000007-0000-4000-8000-000000001365",
      "00000007-0000-4000-8000-000000001371",
      "00000007-0000-4000-8000-000000001372",
      "00000007-0000-4000-8000-000000001373",
      "00000007-0000-4000-8000-000000001374",
      "00000007-0000-4000-8000-000000001375",
      "00000007-0000-4000-8000-000000001381",
      "00000007-0000-4000-8000-000000001382",
      "00000007-0000-4000-8000-000000001383",
      "00000007-0000-4000-8000-000000001384",
      "00000007-0000-4000-8000-000000001385",
      "00000007-0000-4000-8000-000000001391",
      "00000007-0000-4000-8000-000000001392",
      "00000007-0000-4000-8000-000000001393",
      "00000007-0000-4000-8000-000000001394",
      "00000007-0000-4000-8000-000000001395",
      "00000007-0000-4000-8000-000000001401",
      "00000007-0000-4000-8000-000000001402",
      "00000007-0000-4000-8000-000000001403",
      "00000007-0000-4000-8000-000000001404",
      "00000007-0000-4000-8000-000000001405",
      "00000007-0000-4000-8000-000000001411",
      "00000007-0000-4000-8000-000000001412",
      "00000007-0000-4000-8000-000000001413",
      "00000007-0000-4000-8000-000000001414",
      "00000007-0000-4000-8000-000000001415"
    ],
    quickCheckCount: 35
  },
  {
    id: "00000016-0000-4000-8000-000000000044",
    chapterCode: "A5",
    topicId: "00000002-0000-4000-8000-000000000005",
    code: "A5.5",
    title: "Matrices and Maple",
    summary:
      "Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems.",
    order: 5,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000143"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000143"],
    questionIds: [
      "00000007-0000-4000-8000-000000001421",
      "00000007-0000-4000-8000-000000001422",
      "00000007-0000-4000-8000-000000001423"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000045",
    chapterCode: "A5",
    topicId: "00000002-0000-4000-8000-000000000005",
    code: "A5.P",
    title: "Problems for Chapter 5",
    summary:
      "matrix operations, products, transpose, inverse, determinants, systems, applications, Maple.",
    order: 6,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000144"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000144"],
    questionIds: [
      "00000007-0000-4000-8000-000000001431",
      "00000007-0000-4000-8000-000000001432",
      "00000007-0000-4000-8000-000000001433"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000046",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.1",
    title: "Sets of numbers",
    summary:
      "natural, integer, rational, real intervals and set notation; subset relation.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000145",
      "00000004-0000-4000-8000-000000000146"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000145",
      "00000005-0000-4000-8000-000000000146"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001441",
      "00000007-0000-4000-8000-000000001442",
      "00000007-0000-4000-8000-000000001443",
      "00000007-0000-4000-8000-000000001444",
      "00000007-0000-4000-8000-000000001445",
      "00000007-0000-4000-8000-000000001451",
      "00000007-0000-4000-8000-000000001452",
      "00000007-0000-4000-8000-000000001453",
      "00000007-0000-4000-8000-000000001454",
      "00000007-0000-4000-8000-000000001455"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000047",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.2",
    title: "Solving inequalities",
    summary:
      "algebraic inequalities, sign charts, rational inequalities, and interval solutions.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000147",
      "00000004-0000-4000-8000-000000000148"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000147",
      "00000005-0000-4000-8000-000000000148"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001461",
      "00000007-0000-4000-8000-000000001462",
      "00000007-0000-4000-8000-000000001463",
      "00000007-0000-4000-8000-000000001464",
      "00000007-0000-4000-8000-000000001465",
      "00000007-0000-4000-8000-000000001471",
      "00000007-0000-4000-8000-000000001472",
      "00000007-0000-4000-8000-000000001473",
      "00000007-0000-4000-8000-000000001474",
      "00000007-0000-4000-8000-000000001475"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000048",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.3",
    title: "Absolute values",
    summary: "absolute value as distance and piecewise rule.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000149",
      "00000004-0000-4000-8000-000000000150",
      "00000004-0000-4000-8000-000000000151"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000149",
      "00000005-0000-4000-8000-000000000150",
      "00000005-0000-4000-8000-000000000151"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001481",
      "00000007-0000-4000-8000-000000001482",
      "00000007-0000-4000-8000-000000001483",
      "00000007-0000-4000-8000-000000001484",
      "00000007-0000-4000-8000-000000001485",
      "00000007-0000-4000-8000-000000001491",
      "00000007-0000-4000-8000-000000001492",
      "00000007-0000-4000-8000-000000001493",
      "00000007-0000-4000-8000-000000001494",
      "00000007-0000-4000-8000-000000001495",
      "00000007-0000-4000-8000-000000001501",
      "00000007-0000-4000-8000-000000001502",
      "00000007-0000-4000-8000-000000001503",
      "00000007-0000-4000-8000-000000001504",
      "00000007-0000-4000-8000-000000001505"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000049",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.4",
    title: "Functions",
    summary: "function, domain, codomain, range, real-valued function, composition.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000152",
      "00000004-0000-4000-8000-000000000153"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000152",
      "00000005-0000-4000-8000-000000000153"
    ],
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
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000050",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.5",
    title: "Polynomials and rational functions",
    summary: "polynomial function; rational function.",
    order: 5,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000154",
      "00000004-0000-4000-8000-000000000155"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000154",
      "00000005-0000-4000-8000-000000000155"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001531",
      "00000007-0000-4000-8000-000000001532",
      "00000007-0000-4000-8000-000000001533",
      "00000007-0000-4000-8000-000000001534",
      "00000007-0000-4000-8000-000000001535",
      "00000007-0000-4000-8000-000000001541",
      "00000007-0000-4000-8000-000000001542",
      "00000007-0000-4000-8000-000000001543",
      "00000007-0000-4000-8000-000000001544",
      "00000007-0000-4000-8000-000000001545"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000051",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.6",
    title: "Trigonometric functions",
    summary:
      "sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values.",
    order: 6,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000156",
      "00000004-0000-4000-8000-000000000157",
      "00000004-0000-4000-8000-000000000158"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000156",
      "00000005-0000-4000-8000-000000000157",
      "00000005-0000-4000-8000-000000000158"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001551",
      "00000007-0000-4000-8000-000000001552",
      "00000007-0000-4000-8000-000000001553",
      "00000007-0000-4000-8000-000000001554",
      "00000007-0000-4000-8000-000000001555",
      "00000007-0000-4000-8000-000000001561",
      "00000007-0000-4000-8000-000000001562",
      "00000007-0000-4000-8000-000000001563",
      "00000007-0000-4000-8000-000000001564",
      "00000007-0000-4000-8000-000000001565",
      "00000007-0000-4000-8000-000000001571",
      "00000007-0000-4000-8000-000000001572",
      "00000007-0000-4000-8000-000000001573",
      "00000007-0000-4000-8000-000000001574",
      "00000007-0000-4000-8000-000000001575"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000052",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.7",
    title: "Elementary functions",
    summary:
      "algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions.",
    order: 7,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000159"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000159"],
    questionIds: [
      "00000007-0000-4000-8000-000000001581",
      "00000007-0000-4000-8000-000000001582",
      "00000007-0000-4000-8000-000000001583",
      "00000007-0000-4000-8000-000000001584",
      "00000007-0000-4000-8000-000000001585"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000053",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.8",
    title: "Implicitly defined functions",
    summary: "implicit relation and implicitly defined function.",
    order: 8,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000160",
      "00000004-0000-4000-8000-000000000161"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000160",
      "00000005-0000-4000-8000-000000000161"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001591",
      "00000007-0000-4000-8000-000000001592",
      "00000007-0000-4000-8000-000000001593",
      "00000007-0000-4000-8000-000000001594",
      "00000007-0000-4000-8000-000000001595",
      "00000007-0000-4000-8000-000000001601",
      "00000007-0000-4000-8000-000000001602",
      "00000007-0000-4000-8000-000000001603",
      "00000007-0000-4000-8000-000000001604",
      "00000007-0000-4000-8000-000000001605"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000054",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.9",
    title: "Continuous functions",
    summary: "intuitive and formal continuity at a point and on a domain.",
    order: 9,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000162",
      "00000004-0000-4000-8000-000000000163"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000162",
      "00000005-0000-4000-8000-000000000163"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001611",
      "00000007-0000-4000-8000-000000001612",
      "00000007-0000-4000-8000-000000001613",
      "00000007-0000-4000-8000-000000001614",
      "00000007-0000-4000-8000-000000001615",
      "00000007-0000-4000-8000-000000001621",
      "00000007-0000-4000-8000-000000001622",
      "00000007-0000-4000-8000-000000001623",
      "00000007-0000-4000-8000-000000001624",
      "00000007-0000-4000-8000-000000001625"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000055",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.10",
    title: "Maple notes",
    summary:
      "Maple syntax for functions, inequalities, plotting, and symbolic manipulation.",
    order: 10,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000164"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000164"],
    questionIds: [
      "00000007-0000-4000-8000-000000001631",
      "00000007-0000-4000-8000-000000001632",
      "00000007-0000-4000-8000-000000001633"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000056",
    chapterCode: "C1",
    topicId: "00000002-0000-4000-8000-000000000006",
    code: "C1.P",
    title: "Problems for Chapter 1",
    summary:
      "sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple.",
    order: 11,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000165"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000165"],
    questionIds: [
      "00000007-0000-4000-8000-000000001641",
      "00000007-0000-4000-8000-000000001642",
      "00000007-0000-4000-8000-000000001643"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000057",
    chapterCode: "C2",
    topicId: "00000002-0000-4000-8000-000000000007",
    code: "C2.1",
    title: "Limits at infinity",
    summary: "limit as x tends to infinity; large-x behaviour.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000166",
      "00000004-0000-4000-8000-000000000167",
      "00000004-0000-4000-8000-000000000168",
      "00000004-0000-4000-8000-000000000169",
      "00000004-0000-4000-8000-000000000170",
      "00000004-0000-4000-8000-000000000171",
      "00000004-0000-4000-8000-000000000172",
      "00000004-0000-4000-8000-000000000173"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000166",
      "00000005-0000-4000-8000-000000000167",
      "00000005-0000-4000-8000-000000000168",
      "00000005-0000-4000-8000-000000000169",
      "00000005-0000-4000-8000-000000000170",
      "00000005-0000-4000-8000-000000000171",
      "00000005-0000-4000-8000-000000000172",
      "00000005-0000-4000-8000-000000000173"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001651",
      "00000007-0000-4000-8000-000000001652",
      "00000007-0000-4000-8000-000000001653",
      "00000007-0000-4000-8000-000000001654",
      "00000007-0000-4000-8000-000000001655",
      "00000007-0000-4000-8000-000000001661",
      "00000007-0000-4000-8000-000000001662",
      "00000007-0000-4000-8000-000000001663",
      "00000007-0000-4000-8000-000000001664",
      "00000007-0000-4000-8000-000000001665",
      "00000007-0000-4000-8000-000000001671",
      "00000007-0000-4000-8000-000000001672",
      "00000007-0000-4000-8000-000000001673",
      "00000007-0000-4000-8000-000000001674",
      "00000007-0000-4000-8000-000000001675",
      "00000007-0000-4000-8000-000000001681",
      "00000007-0000-4000-8000-000000001682",
      "00000007-0000-4000-8000-000000001683",
      "00000007-0000-4000-8000-000000001684",
      "00000007-0000-4000-8000-000000001685",
      "00000007-0000-4000-8000-000000001691",
      "00000007-0000-4000-8000-000000001692",
      "00000007-0000-4000-8000-000000001693",
      "00000007-0000-4000-8000-000000001694",
      "00000007-0000-4000-8000-000000001695",
      "00000007-0000-4000-8000-000000001701",
      "00000007-0000-4000-8000-000000001702",
      "00000007-0000-4000-8000-000000001703",
      "00000007-0000-4000-8000-000000001704",
      "00000007-0000-4000-8000-000000001705",
      "00000007-0000-4000-8000-000000001711",
      "00000007-0000-4000-8000-000000001712",
      "00000007-0000-4000-8000-000000001713",
      "00000007-0000-4000-8000-000000001714",
      "00000007-0000-4000-8000-000000001715",
      "00000007-0000-4000-8000-000000001721",
      "00000007-0000-4000-8000-000000001722",
      "00000007-0000-4000-8000-000000001723",
      "00000007-0000-4000-8000-000000001724",
      "00000007-0000-4000-8000-000000001725"
    ],
    quickCheckCount: 40
  },
  {
    id: "00000016-0000-4000-8000-000000000058",
    chapterCode: "C2",
    topicId: "00000002-0000-4000-8000-000000000007",
    code: "C2.2",
    title: "Definition of limit at infinity",
    summary:
      "definition of lim f(x) as x tends to infinity using epsilon-M quantifiers.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000174",
      "00000004-0000-4000-8000-000000000175"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000174",
      "00000005-0000-4000-8000-000000000175"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001731",
      "00000007-0000-4000-8000-000000001732",
      "00000007-0000-4000-8000-000000001733",
      "00000007-0000-4000-8000-000000001734",
      "00000007-0000-4000-8000-000000001735",
      "00000007-0000-4000-8000-000000001741",
      "00000007-0000-4000-8000-000000001742",
      "00000007-0000-4000-8000-000000001743",
      "00000007-0000-4000-8000-000000001744",
      "00000007-0000-4000-8000-000000001745"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000059",
    chapterCode: "C2",
    topicId: "00000002-0000-4000-8000-000000000007",
    code: "C2.3",
    title: "Proving limits from the definition",
    summary:
      "proving that lim f(x)=L using the limit definition; choosing M in response to epsilon.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000176",
      "00000004-0000-4000-8000-000000000177"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000176",
      "00000005-0000-4000-8000-000000000177"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001751",
      "00000007-0000-4000-8000-000000001752",
      "00000007-0000-4000-8000-000000001753",
      "00000007-0000-4000-8000-000000001761",
      "00000007-0000-4000-8000-000000001762",
      "00000007-0000-4000-8000-000000001763",
      "00000007-0000-4000-8000-000000001764",
      "00000007-0000-4000-8000-000000001765"
    ],
    quickCheckCount: 8
  },
  {
    id: "00000016-0000-4000-8000-000000000060",
    chapterCode: "C2",
    topicId: "00000002-0000-4000-8000-000000000007",
    code: "C2.4",
    title: "Proofs of basic limit results",
    summary: "MATH1141-only proofs of limit laws.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000178",
      "00000004-0000-4000-8000-000000000179"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000178",
      "00000005-0000-4000-8000-000000000179"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001771",
      "00000007-0000-4000-8000-000000001772",
      "00000007-0000-4000-8000-000000001781",
      "00000007-0000-4000-8000-000000001782",
      "00000007-0000-4000-8000-000000001783"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000061",
    chapterCode: "C2",
    topicId: "00000002-0000-4000-8000-000000000007",
    code: "C2.5",
    title: "Limits at a point",
    summary:
      "left-hand limit; right-hand limit; two-sided limit; continuity via limits.",
    order: 5,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000180",
      "00000004-0000-4000-8000-000000000181",
      "00000004-0000-4000-8000-000000000182",
      "00000004-0000-4000-8000-000000000183",
      "00000004-0000-4000-8000-000000000184",
      "00000004-0000-4000-8000-000000000185"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000180",
      "00000005-0000-4000-8000-000000000181",
      "00000005-0000-4000-8000-000000000182",
      "00000005-0000-4000-8000-000000000183",
      "00000005-0000-4000-8000-000000000184",
      "00000005-0000-4000-8000-000000000185"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001791",
      "00000007-0000-4000-8000-000000001792",
      "00000007-0000-4000-8000-000000001793",
      "00000007-0000-4000-8000-000000001794",
      "00000007-0000-4000-8000-000000001795",
      "00000007-0000-4000-8000-000000001801",
      "00000007-0000-4000-8000-000000001802",
      "00000007-0000-4000-8000-000000001803",
      "00000007-0000-4000-8000-000000001804",
      "00000007-0000-4000-8000-000000001805",
      "00000007-0000-4000-8000-000000001811",
      "00000007-0000-4000-8000-000000001812",
      "00000007-0000-4000-8000-000000001813",
      "00000007-0000-4000-8000-000000001814",
      "00000007-0000-4000-8000-000000001815",
      "00000007-0000-4000-8000-000000001821",
      "00000007-0000-4000-8000-000000001822",
      "00000007-0000-4000-8000-000000001823",
      "00000007-0000-4000-8000-000000001824",
      "00000007-0000-4000-8000-000000001825",
      "00000007-0000-4000-8000-000000001831",
      "00000007-0000-4000-8000-000000001832",
      "00000007-0000-4000-8000-000000001833",
      "00000007-0000-4000-8000-000000001834",
      "00000007-0000-4000-8000-000000001835",
      "00000007-0000-4000-8000-000000001841",
      "00000007-0000-4000-8000-000000001842",
      "00000007-0000-4000-8000-000000001843",
      "00000007-0000-4000-8000-000000001844",
      "00000007-0000-4000-8000-000000001845"
    ],
    quickCheckCount: 30
  },
  {
    id: "00000016-0000-4000-8000-000000000062",
    chapterCode: "C2",
    topicId: "00000002-0000-4000-8000-000000000007",
    code: "C2.6",
    title: "Maple notes",
    summary: "Maple limit syntax and graph-supported limit exploration.",
    order: 6,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000186"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000186"],
    questionIds: [
      "00000007-0000-4000-8000-000000001851",
      "00000007-0000-4000-8000-000000001852",
      "00000007-0000-4000-8000-000000001853"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000063",
    chapterCode: "C2",
    topicId: "00000002-0000-4000-8000-000000000007",
    code: "C2.P",
    title: "Problems for Chapter 2",
    summary:
      "limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple.",
    order: 7,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000187"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000187"],
    questionIds: [
      "00000007-0000-4000-8000-000000001861",
      "00000007-0000-4000-8000-000000001862",
      "00000007-0000-4000-8000-000000001863"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000064",
    chapterCode: "C3",
    topicId: "00000002-0000-4000-8000-000000000008",
    code: "C3.1",
    title: "Combining continuous functions",
    summary:
      "sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000188",
      "00000004-0000-4000-8000-000000000189"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000188",
      "00000005-0000-4000-8000-000000000189"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001871",
      "00000007-0000-4000-8000-000000001872",
      "00000007-0000-4000-8000-000000001873",
      "00000007-0000-4000-8000-000000001874",
      "00000007-0000-4000-8000-000000001875",
      "00000007-0000-4000-8000-000000001881",
      "00000007-0000-4000-8000-000000001882",
      "00000007-0000-4000-8000-000000001883",
      "00000007-0000-4000-8000-000000001884",
      "00000007-0000-4000-8000-000000001885"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000065",
    chapterCode: "C3",
    topicId: "00000002-0000-4000-8000-000000000008",
    code: "C3.2",
    title: "Continuity on intervals",
    summary: "continuity on open, closed, and half-open intervals.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000190",
      "00000004-0000-4000-8000-000000000191"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000190",
      "00000005-0000-4000-8000-000000000191"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001891",
      "00000007-0000-4000-8000-000000001892",
      "00000007-0000-4000-8000-000000001893",
      "00000007-0000-4000-8000-000000001894",
      "00000007-0000-4000-8000-000000001895",
      "00000007-0000-4000-8000-000000001901",
      "00000007-0000-4000-8000-000000001902",
      "00000007-0000-4000-8000-000000001903",
      "00000007-0000-4000-8000-000000001904",
      "00000007-0000-4000-8000-000000001905"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000066",
    chapterCode: "C3",
    topicId: "00000002-0000-4000-8000-000000000008",
    code: "C3.3",
    title: "Intermediate value theorem",
    summary: "intermediate value theorem and existence of roots/solutions.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000192",
      "00000004-0000-4000-8000-000000000193"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000192",
      "00000005-0000-4000-8000-000000000193"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001911",
      "00000007-0000-4000-8000-000000001912",
      "00000007-0000-4000-8000-000000001913",
      "00000007-0000-4000-8000-000000001914",
      "00000007-0000-4000-8000-000000001915",
      "00000007-0000-4000-8000-000000001921",
      "00000007-0000-4000-8000-000000001922",
      "00000007-0000-4000-8000-000000001923",
      "00000007-0000-4000-8000-000000001924",
      "00000007-0000-4000-8000-000000001925"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000067",
    chapterCode: "C3",
    topicId: "00000002-0000-4000-8000-000000000008",
    code: "C3.4",
    title: "Maximum-minimum theorem",
    summary:
      "maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000194",
      "00000004-0000-4000-8000-000000000195"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000194",
      "00000005-0000-4000-8000-000000000195"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001931",
      "00000007-0000-4000-8000-000000001932",
      "00000007-0000-4000-8000-000000001933",
      "00000007-0000-4000-8000-000000001934",
      "00000007-0000-4000-8000-000000001935",
      "00000007-0000-4000-8000-000000001941",
      "00000007-0000-4000-8000-000000001942",
      "00000007-0000-4000-8000-000000001943",
      "00000007-0000-4000-8000-000000001944",
      "00000007-0000-4000-8000-000000001945"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000068",
    chapterCode: "C3",
    topicId: "00000002-0000-4000-8000-000000000008",
    code: "C3.P",
    title: "Problems for Chapter 3",
    summary:
      "continuity combinations, interval continuity, IVT, maximum-minimum theorem.",
    order: 5,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000196"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000196"],
    questionIds: [
      "00000007-0000-4000-8000-000000001951",
      "00000007-0000-4000-8000-000000001952",
      "00000007-0000-4000-8000-000000001953",
      "00000007-0000-4000-8000-000000001954",
      "00000007-0000-4000-8000-000000001955"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000069",
    chapterCode: "C4",
    topicId: "00000002-0000-4000-8000-000000000009",
    code: "C4.1",
    title: "Tangents and derivatives",
    summary:
      "gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000197",
      "00000004-0000-4000-8000-000000000198"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000197",
      "00000005-0000-4000-8000-000000000198"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001961",
      "00000007-0000-4000-8000-000000001962",
      "00000007-0000-4000-8000-000000001963",
      "00000007-0000-4000-8000-000000001964",
      "00000007-0000-4000-8000-000000001965",
      "00000007-0000-4000-8000-000000001971",
      "00000007-0000-4000-8000-000000001972",
      "00000007-0000-4000-8000-000000001973",
      "00000007-0000-4000-8000-000000001974",
      "00000007-0000-4000-8000-000000001975"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000070",
    chapterCode: "C4",
    topicId: "00000002-0000-4000-8000-000000000009",
    code: "C4.2",
    title: "Rules for differentiation",
    summary: "constant, power, sum, product, quotient, and chain rules.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000199",
      "00000004-0000-4000-8000-000000000200"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000199",
      "00000005-0000-4000-8000-000000000200"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000001981",
      "00000007-0000-4000-8000-000000001982",
      "00000007-0000-4000-8000-000000001983",
      "00000007-0000-4000-8000-000000001984",
      "00000007-0000-4000-8000-000000001985",
      "00000007-0000-4000-8000-000000001991",
      "00000007-0000-4000-8000-000000001992",
      "00000007-0000-4000-8000-000000001993",
      "00000007-0000-4000-8000-000000001994",
      "00000007-0000-4000-8000-000000001995"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000071",
    chapterCode: "C4",
    topicId: "00000002-0000-4000-8000-000000000009",
    code: "C4.3",
    title: "Proofs of differentiation rules",
    summary:
      "proofs of results in Section 4.2; derivations of rules from the derivative definition.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000201",
      "00000004-0000-4000-8000-000000000202"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000201",
      "00000005-0000-4000-8000-000000000202"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002001",
      "00000007-0000-4000-8000-000000002002",
      "00000007-0000-4000-8000-000000002003",
      "00000007-0000-4000-8000-000000002011",
      "00000007-0000-4000-8000-000000002012",
      "00000007-0000-4000-8000-000000002013"
    ],
    quickCheckCount: 6
  },
  {
    id: "00000016-0000-4000-8000-000000000072",
    chapterCode: "C4",
    topicId: "00000002-0000-4000-8000-000000000009",
    code: "C4.4",
    title: "Implicit differentiation",
    summary: "differentiating implicitly defined relations.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000203",
      "00000004-0000-4000-8000-000000000204"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000203",
      "00000005-0000-4000-8000-000000000204"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002021",
      "00000007-0000-4000-8000-000000002022",
      "00000007-0000-4000-8000-000000002023",
      "00000007-0000-4000-8000-000000002024",
      "00000007-0000-4000-8000-000000002025",
      "00000007-0000-4000-8000-000000002031",
      "00000007-0000-4000-8000-000000002032",
      "00000007-0000-4000-8000-000000002033",
      "00000007-0000-4000-8000-000000002034",
      "00000007-0000-4000-8000-000000002035"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000073",
    chapterCode: "C4",
    topicId: "00000002-0000-4000-8000-000000000009",
    code: "C4.5",
    title: "Differentiation, continuity and split functions",
    summary:
      "differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation.",
    order: 5,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000205",
      "00000004-0000-4000-8000-000000000206"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000205",
      "00000005-0000-4000-8000-000000000206"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002041",
      "00000007-0000-4000-8000-000000002042",
      "00000007-0000-4000-8000-000000002043",
      "00000007-0000-4000-8000-000000002044",
      "00000007-0000-4000-8000-000000002045",
      "00000007-0000-4000-8000-000000002051",
      "00000007-0000-4000-8000-000000002052",
      "00000007-0000-4000-8000-000000002053",
      "00000007-0000-4000-8000-000000002054",
      "00000007-0000-4000-8000-000000002055"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000074",
    chapterCode: "C4",
    topicId: "00000002-0000-4000-8000-000000000009",
    code: "C4.6",
    title: "Function approximation",
    summary:
      "derivatives and function approximation; linear approximation and local tangent-line approximation.",
    order: 6,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000207",
      "00000004-0000-4000-8000-000000000208"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000207",
      "00000005-0000-4000-8000-000000000208"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002061",
      "00000007-0000-4000-8000-000000002062",
      "00000007-0000-4000-8000-000000002063",
      "00000007-0000-4000-8000-000000002064",
      "00000007-0000-4000-8000-000000002065",
      "00000007-0000-4000-8000-000000002071",
      "00000007-0000-4000-8000-000000002072",
      "00000007-0000-4000-8000-000000002073",
      "00000007-0000-4000-8000-000000002074",
      "00000007-0000-4000-8000-000000002075"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000075",
    chapterCode: "C4",
    topicId: "00000002-0000-4000-8000-000000000009",
    code: "C4.7",
    title: "Rates of change",
    summary:
      "derivatives and rates of change, including related-rate style interpretations.",
    order: 7,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000209",
      "00000004-0000-4000-8000-000000000210"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000209",
      "00000005-0000-4000-8000-000000000210"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002081",
      "00000007-0000-4000-8000-000000002082",
      "00000007-0000-4000-8000-000000002083",
      "00000007-0000-4000-8000-000000002084",
      "00000007-0000-4000-8000-000000002085",
      "00000007-0000-4000-8000-000000002091",
      "00000007-0000-4000-8000-000000002092",
      "00000007-0000-4000-8000-000000002093",
      "00000007-0000-4000-8000-000000002094",
      "00000007-0000-4000-8000-000000002095"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000076",
    chapterCode: "C4",
    topicId: "00000002-0000-4000-8000-000000000009",
    code: "C4.8",
    title: "Stationary points",
    summary:
      "local maximum, local minimum and stationary points; critical point where introduced.",
    order: 8,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000211",
      "00000004-0000-4000-8000-000000000212",
      "00000004-0000-4000-8000-000000000213"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000211",
      "00000005-0000-4000-8000-000000000212",
      "00000005-0000-4000-8000-000000000213"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002101",
      "00000007-0000-4000-8000-000000002102",
      "00000007-0000-4000-8000-000000002103",
      "00000007-0000-4000-8000-000000002104",
      "00000007-0000-4000-8000-000000002105",
      "00000007-0000-4000-8000-000000002111",
      "00000007-0000-4000-8000-000000002112",
      "00000007-0000-4000-8000-000000002113",
      "00000007-0000-4000-8000-000000002121",
      "00000007-0000-4000-8000-000000002122",
      "00000007-0000-4000-8000-000000002123",
      "00000007-0000-4000-8000-000000002124",
      "00000007-0000-4000-8000-000000002125"
    ],
    quickCheckCount: 13
  },
  {
    id: "00000016-0000-4000-8000-000000000077",
    chapterCode: "C4",
    topicId: "00000002-0000-4000-8000-000000000009",
    code: "C4.9",
    title: "Maple notes",
    summary:
      "Maple derivative syntax, implicit differentiation, and plotting derivatives.",
    order: 9,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000214"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000214"],
    questionIds: [
      "00000007-0000-4000-8000-000000002131",
      "00000007-0000-4000-8000-000000002132",
      "00000007-0000-4000-8000-000000002133"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000078",
    chapterCode: "C4",
    topicId: "00000002-0000-4000-8000-000000000009",
    code: "C4.P",
    title: "Problems for Chapter 4",
    summary:
      "derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple.",
    order: 10,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000215"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000215"],
    questionIds: [
      "00000007-0000-4000-8000-000000002141",
      "00000007-0000-4000-8000-000000002142",
      "00000007-0000-4000-8000-000000002143"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000079",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.1",
    title: "Mean value theorem",
    summary: "mean value theorem with continuity/differentiability hypotheses.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000216",
      "00000004-0000-4000-8000-000000000217"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000216",
      "00000005-0000-4000-8000-000000000217"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002151",
      "00000007-0000-4000-8000-000000002152",
      "00000007-0000-4000-8000-000000002153",
      "00000007-0000-4000-8000-000000002154",
      "00000007-0000-4000-8000-000000002155",
      "00000007-0000-4000-8000-000000002161",
      "00000007-0000-4000-8000-000000002162",
      "00000007-0000-4000-8000-000000002163",
      "00000007-0000-4000-8000-000000002164",
      "00000007-0000-4000-8000-000000002165"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000080",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.2",
    title: "Proof of the mean value theorem",
    summary: "Rolle-style auxiliary function proof.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000218",
      "00000004-0000-4000-8000-000000000219"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000218",
      "00000005-0000-4000-8000-000000000219"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002171",
      "00000007-0000-4000-8000-000000002172",
      "00000007-0000-4000-8000-000000002173",
      "00000007-0000-4000-8000-000000002181",
      "00000007-0000-4000-8000-000000002182",
      "00000007-0000-4000-8000-000000002183"
    ],
    quickCheckCount: 6
  },
  {
    id: "00000016-0000-4000-8000-000000000081",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.3",
    title: "Inequalities using MVT",
    summary: "proving inequalities by bounding derivatives.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000220",
      "00000004-0000-4000-8000-000000000221"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000220",
      "00000005-0000-4000-8000-000000000221"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002191",
      "00000007-0000-4000-8000-000000002192",
      "00000007-0000-4000-8000-000000002193",
      "00000007-0000-4000-8000-000000002201",
      "00000007-0000-4000-8000-000000002202",
      "00000007-0000-4000-8000-000000002203",
      "00000007-0000-4000-8000-000000002204",
      "00000007-0000-4000-8000-000000002205"
    ],
    quickCheckCount: 8
  },
  {
    id: "00000016-0000-4000-8000-000000000082",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.4",
    title: "Error bounds",
    summary: "derivative-based approximation error bounds.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000222",
      "00000004-0000-4000-8000-000000000223"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000222",
      "00000005-0000-4000-8000-000000000223"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002211",
      "00000007-0000-4000-8000-000000002212",
      "00000007-0000-4000-8000-000000002213",
      "00000007-0000-4000-8000-000000002221",
      "00000007-0000-4000-8000-000000002222",
      "00000007-0000-4000-8000-000000002223",
      "00000007-0000-4000-8000-000000002224",
      "00000007-0000-4000-8000-000000002225"
    ],
    quickCheckCount: 8
  },
  {
    id: "00000016-0000-4000-8000-000000000083",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.5",
    title: "Sign of a derivative",
    summary:
      "sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant.",
    order: 5,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000224",
      "00000004-0000-4000-8000-000000000225"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000224",
      "00000005-0000-4000-8000-000000000225"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002231",
      "00000007-0000-4000-8000-000000002232",
      "00000007-0000-4000-8000-000000002233",
      "00000007-0000-4000-8000-000000002234",
      "00000007-0000-4000-8000-000000002235",
      "00000007-0000-4000-8000-000000002241",
      "00000007-0000-4000-8000-000000002242",
      "00000007-0000-4000-8000-000000002243",
      "00000007-0000-4000-8000-000000002244",
      "00000007-0000-4000-8000-000000002245"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000084",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.6",
    title: "Second derivative and applications",
    summary: "concavity and inflection behaviour where introduced.",
    order: 6,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000226",
      "00000004-0000-4000-8000-000000000227",
      "00000004-0000-4000-8000-000000000228"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000226",
      "00000005-0000-4000-8000-000000000227",
      "00000005-0000-4000-8000-000000000228"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002251",
      "00000007-0000-4000-8000-000000002252",
      "00000007-0000-4000-8000-000000002253",
      "00000007-0000-4000-8000-000000002254",
      "00000007-0000-4000-8000-000000002255",
      "00000007-0000-4000-8000-000000002261",
      "00000007-0000-4000-8000-000000002262",
      "00000007-0000-4000-8000-000000002263",
      "00000007-0000-4000-8000-000000002264",
      "00000007-0000-4000-8000-000000002265",
      "00000007-0000-4000-8000-000000002271",
      "00000007-0000-4000-8000-000000002272",
      "00000007-0000-4000-8000-000000002273",
      "00000007-0000-4000-8000-000000002274",
      "00000007-0000-4000-8000-000000002275"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000085",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.7",
    title: "Critical points, maxima and minima",
    summary: "global maximum/minimum; local extrema; critical point.",
    order: 7,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000229",
      "00000004-0000-4000-8000-000000000230",
      "00000004-0000-4000-8000-000000000231"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000229",
      "00000005-0000-4000-8000-000000000230",
      "00000005-0000-4000-8000-000000000231"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002281",
      "00000007-0000-4000-8000-000000002282",
      "00000007-0000-4000-8000-000000002283",
      "00000007-0000-4000-8000-000000002284",
      "00000007-0000-4000-8000-000000002285",
      "00000007-0000-4000-8000-000000002291",
      "00000007-0000-4000-8000-000000002292",
      "00000007-0000-4000-8000-000000002293",
      "00000007-0000-4000-8000-000000002294",
      "00000007-0000-4000-8000-000000002295",
      "00000007-0000-4000-8000-000000002301",
      "00000007-0000-4000-8000-000000002302",
      "00000007-0000-4000-8000-000000002303",
      "00000007-0000-4000-8000-000000002304",
      "00000007-0000-4000-8000-000000002305"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000086",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.8",
    title: "Counting zeros",
    summary: "use derivative/MVT reasoning to bound the number of roots.",
    order: 8,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000232",
      "00000004-0000-4000-8000-000000000233"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000232",
      "00000005-0000-4000-8000-000000000233"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002311",
      "00000007-0000-4000-8000-000000002312",
      "00000007-0000-4000-8000-000000002313",
      "00000007-0000-4000-8000-000000002321",
      "00000007-0000-4000-8000-000000002322",
      "00000007-0000-4000-8000-000000002323",
      "00000007-0000-4000-8000-000000002324",
      "00000007-0000-4000-8000-000000002325"
    ],
    quickCheckCount: 8
  },
  {
    id: "00000016-0000-4000-8000-000000000087",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.9",
    title: "Antiderivatives",
    summary: "antiderivative and family of primitives.",
    order: 9,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000234",
      "00000004-0000-4000-8000-000000000235",
      "00000004-0000-4000-8000-000000000236"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000234",
      "00000005-0000-4000-8000-000000000235",
      "00000005-0000-4000-8000-000000000236"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002331",
      "00000007-0000-4000-8000-000000002332",
      "00000007-0000-4000-8000-000000002333",
      "00000007-0000-4000-8000-000000002334",
      "00000007-0000-4000-8000-000000002335",
      "00000007-0000-4000-8000-000000002341",
      "00000007-0000-4000-8000-000000002342",
      "00000007-0000-4000-8000-000000002343",
      "00000007-0000-4000-8000-000000002344",
      "00000007-0000-4000-8000-000000002345",
      "00000007-0000-4000-8000-000000002351",
      "00000007-0000-4000-8000-000000002352",
      "00000007-0000-4000-8000-000000002353",
      "00000007-0000-4000-8000-000000002354",
      "00000007-0000-4000-8000-000000002355"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000088",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.10",
    title: "L'Hopital's rule",
    summary:
      "L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions.",
    order: 10,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000237",
      "00000004-0000-4000-8000-000000000238"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000237",
      "00000005-0000-4000-8000-000000000238"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002361",
      "00000007-0000-4000-8000-000000002362",
      "00000007-0000-4000-8000-000000002363",
      "00000007-0000-4000-8000-000000002364",
      "00000007-0000-4000-8000-000000002365",
      "00000007-0000-4000-8000-000000002371",
      "00000007-0000-4000-8000-000000002372",
      "00000007-0000-4000-8000-000000002373",
      "00000007-0000-4000-8000-000000002374",
      "00000007-0000-4000-8000-000000002375"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000089",
    chapterCode: "C5",
    topicId: "00000002-0000-4000-8000-000000000010",
    code: "C5.P",
    title: "Problems for Chapter 5",
    summary:
      "MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital.",
    order: 11,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000239"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000239"],
    questionIds: [
      "00000007-0000-4000-8000-000000002381",
      "00000007-0000-4000-8000-000000002382",
      "00000007-0000-4000-8000-000000002383",
      "00000007-0000-4000-8000-000000002384",
      "00000007-0000-4000-8000-000000002385"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000090",
    chapterCode: "C6",
    topicId: "00000002-0000-4000-8000-000000000011",
    code: "C6.1",
    title: "Preliminary examples",
    summary: "undoing functions and graphical intuition for inverses.",
    order: 1,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000240"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000240"],
    questionIds: [
      "00000007-0000-4000-8000-000000002391",
      "00000007-0000-4000-8000-000000002392",
      "00000007-0000-4000-8000-000000002393",
      "00000007-0000-4000-8000-000000002394",
      "00000007-0000-4000-8000-000000002395"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000091",
    chapterCode: "C6",
    topicId: "00000002-0000-4000-8000-000000000011",
    code: "C6.2",
    title: "One-to-one functions",
    summary: "one-to-one/injective function and horizontal-line test.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000241",
      "00000004-0000-4000-8000-000000000242",
      "00000004-0000-4000-8000-000000000243"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000241",
      "00000005-0000-4000-8000-000000000242",
      "00000005-0000-4000-8000-000000000243"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002401",
      "00000007-0000-4000-8000-000000002402",
      "00000007-0000-4000-8000-000000002403",
      "00000007-0000-4000-8000-000000002404",
      "00000007-0000-4000-8000-000000002405",
      "00000007-0000-4000-8000-000000002411",
      "00000007-0000-4000-8000-000000002412",
      "00000007-0000-4000-8000-000000002413",
      "00000007-0000-4000-8000-000000002414",
      "00000007-0000-4000-8000-000000002415",
      "00000007-0000-4000-8000-000000002421",
      "00000007-0000-4000-8000-000000002422",
      "00000007-0000-4000-8000-000000002423",
      "00000007-0000-4000-8000-000000002424",
      "00000007-0000-4000-8000-000000002425"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000092",
    chapterCode: "C6",
    topicId: "00000002-0000-4000-8000-000000000011",
    code: "C6.3",
    title: "Inverse functions",
    summary:
      "inverse function, inverse domain/range relationship, composition identity.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000244",
      "00000004-0000-4000-8000-000000000245",
      "00000004-0000-4000-8000-000000000246"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000244",
      "00000005-0000-4000-8000-000000000245",
      "00000005-0000-4000-8000-000000000246"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002431",
      "00000007-0000-4000-8000-000000002432",
      "00000007-0000-4000-8000-000000002433",
      "00000007-0000-4000-8000-000000002434",
      "00000007-0000-4000-8000-000000002435",
      "00000007-0000-4000-8000-000000002441",
      "00000007-0000-4000-8000-000000002442",
      "00000007-0000-4000-8000-000000002443",
      "00000007-0000-4000-8000-000000002444",
      "00000007-0000-4000-8000-000000002445",
      "00000007-0000-4000-8000-000000002451",
      "00000007-0000-4000-8000-000000002452",
      "00000007-0000-4000-8000-000000002453",
      "00000007-0000-4000-8000-000000002454",
      "00000007-0000-4000-8000-000000002455"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000093",
    chapterCode: "C6",
    topicId: "00000002-0000-4000-8000-000000000011",
    code: "C6.4",
    title: "Inverse function theorem",
    summary:
      "derivative of an inverse function and hypotheses for local inverse behaviour.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000247",
      "00000004-0000-4000-8000-000000000248"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000247",
      "00000005-0000-4000-8000-000000000248"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002461",
      "00000007-0000-4000-8000-000000002462",
      "00000007-0000-4000-8000-000000002463",
      "00000007-0000-4000-8000-000000002471",
      "00000007-0000-4000-8000-000000002472",
      "00000007-0000-4000-8000-000000002473",
      "00000007-0000-4000-8000-000000002474",
      "00000007-0000-4000-8000-000000002475"
    ],
    quickCheckCount: 8
  },
  {
    id: "00000016-0000-4000-8000-000000000094",
    chapterCode: "C6",
    topicId: "00000002-0000-4000-8000-000000000011",
    code: "C6.5",
    title: "Inverse trigonometric functions",
    summary: "arcsin, arccos, arctan and their restricted domains/ranges.",
    order: 5,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000249",
      "00000004-0000-4000-8000-000000000250",
      "00000004-0000-4000-8000-000000000251"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000249",
      "00000005-0000-4000-8000-000000000250",
      "00000005-0000-4000-8000-000000000251"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002481",
      "00000007-0000-4000-8000-000000002482",
      "00000007-0000-4000-8000-000000002483",
      "00000007-0000-4000-8000-000000002484",
      "00000007-0000-4000-8000-000000002485",
      "00000007-0000-4000-8000-000000002491",
      "00000007-0000-4000-8000-000000002492",
      "00000007-0000-4000-8000-000000002493",
      "00000007-0000-4000-8000-000000002494",
      "00000007-0000-4000-8000-000000002495",
      "00000007-0000-4000-8000-000000002501",
      "00000007-0000-4000-8000-000000002502",
      "00000007-0000-4000-8000-000000002503",
      "00000007-0000-4000-8000-000000002504",
      "00000007-0000-4000-8000-000000002505"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000095",
    chapterCode: "C6",
    topicId: "00000002-0000-4000-8000-000000000011",
    code: "C6.6",
    title: "Maple notes",
    summary: "Maple inverse-function and inverse-trig syntax.",
    order: 6,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000252"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000252"],
    questionIds: [
      "00000007-0000-4000-8000-000000002511",
      "00000007-0000-4000-8000-000000002512",
      "00000007-0000-4000-8000-000000002513"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000096",
    chapterCode: "C6",
    topicId: "00000002-0000-4000-8000-000000000011",
    code: "C6.P",
    title: "Problems for Chapter 6",
    summary:
      "injectivity, inverse functions, inverse derivatives, inverse trig, Maple.",
    order: 7,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000253"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000253"],
    questionIds: [
      "00000007-0000-4000-8000-000000002521",
      "00000007-0000-4000-8000-000000002522",
      "00000007-0000-4000-8000-000000002523"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000097",
    chapterCode: "C7",
    topicId: "00000002-0000-4000-8000-000000000012",
    code: "C7.1",
    title: "Cartesian curves",
    summary:
      "graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000254",
      "00000004-0000-4000-8000-000000000255",
      "00000004-0000-4000-8000-000000000256",
      "00000004-0000-4000-8000-000000000257",
      "00000004-0000-4000-8000-000000000258"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000254",
      "00000005-0000-4000-8000-000000000255",
      "00000005-0000-4000-8000-000000000256",
      "00000005-0000-4000-8000-000000000257",
      "00000005-0000-4000-8000-000000000258"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002531",
      "00000007-0000-4000-8000-000000002532",
      "00000007-0000-4000-8000-000000002533",
      "00000007-0000-4000-8000-000000002541",
      "00000007-0000-4000-8000-000000002542",
      "00000007-0000-4000-8000-000000002543",
      "00000007-0000-4000-8000-000000002544",
      "00000007-0000-4000-8000-000000002545",
      "00000007-0000-4000-8000-000000002551",
      "00000007-0000-4000-8000-000000002552",
      "00000007-0000-4000-8000-000000002553",
      "00000007-0000-4000-8000-000000002554",
      "00000007-0000-4000-8000-000000002555",
      "00000007-0000-4000-8000-000000002561",
      "00000007-0000-4000-8000-000000002562",
      "00000007-0000-4000-8000-000000002563",
      "00000007-0000-4000-8000-000000002564",
      "00000007-0000-4000-8000-000000002565",
      "00000007-0000-4000-8000-000000002571",
      "00000007-0000-4000-8000-000000002572",
      "00000007-0000-4000-8000-000000002573",
      "00000007-0000-4000-8000-000000002574",
      "00000007-0000-4000-8000-000000002575"
    ],
    quickCheckCount: 23
  },
  {
    id: "00000016-0000-4000-8000-000000000098",
    chapterCode: "C7",
    topicId: "00000002-0000-4000-8000-000000000012",
    code: "C7.2",
    title: "Parametric curves",
    summary: "parametric curve; parameter; parametrisation of conics.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000259",
      "00000004-0000-4000-8000-000000000260",
      "00000004-0000-4000-8000-000000000261",
      "00000004-0000-4000-8000-000000000262",
      "00000004-0000-4000-8000-000000000263",
      "00000004-0000-4000-8000-000000000264"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000259",
      "00000005-0000-4000-8000-000000000260",
      "00000005-0000-4000-8000-000000000261",
      "00000005-0000-4000-8000-000000000262",
      "00000005-0000-4000-8000-000000000263",
      "00000005-0000-4000-8000-000000000264"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002581",
      "00000007-0000-4000-8000-000000002582",
      "00000007-0000-4000-8000-000000002583",
      "00000007-0000-4000-8000-000000002584",
      "00000007-0000-4000-8000-000000002585",
      "00000007-0000-4000-8000-000000002591",
      "00000007-0000-4000-8000-000000002592",
      "00000007-0000-4000-8000-000000002593",
      "00000007-0000-4000-8000-000000002601",
      "00000007-0000-4000-8000-000000002602",
      "00000007-0000-4000-8000-000000002603",
      "00000007-0000-4000-8000-000000002604",
      "00000007-0000-4000-8000-000000002605",
      "00000007-0000-4000-8000-000000002611",
      "00000007-0000-4000-8000-000000002612",
      "00000007-0000-4000-8000-000000002613",
      "00000007-0000-4000-8000-000000002614",
      "00000007-0000-4000-8000-000000002615",
      "00000007-0000-4000-8000-000000002621",
      "00000007-0000-4000-8000-000000002622",
      "00000007-0000-4000-8000-000000002623",
      "00000007-0000-4000-8000-000000002624",
      "00000007-0000-4000-8000-000000002625",
      "00000007-0000-4000-8000-000000002631",
      "00000007-0000-4000-8000-000000002632",
      "00000007-0000-4000-8000-000000002633",
      "00000007-0000-4000-8000-000000002634",
      "00000007-0000-4000-8000-000000002635"
    ],
    quickCheckCount: 28
  },
  {
    id: "00000016-0000-4000-8000-000000000099",
    chapterCode: "C7",
    topicId: "00000002-0000-4000-8000-000000000012",
    code: "C7.3",
    title: "Polar curves",
    summary: "polar coordinates; polar curve r=f(theta).",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000265",
      "00000004-0000-4000-8000-000000000266",
      "00000004-0000-4000-8000-000000000267",
      "00000004-0000-4000-8000-000000000268",
      "00000004-0000-4000-8000-000000000269"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000265",
      "00000005-0000-4000-8000-000000000266",
      "00000005-0000-4000-8000-000000000267",
      "00000005-0000-4000-8000-000000000268",
      "00000005-0000-4000-8000-000000000269"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002641",
      "00000007-0000-4000-8000-000000002642",
      "00000007-0000-4000-8000-000000002643",
      "00000007-0000-4000-8000-000000002644",
      "00000007-0000-4000-8000-000000002645",
      "00000007-0000-4000-8000-000000002651",
      "00000007-0000-4000-8000-000000002652",
      "00000007-0000-4000-8000-000000002653",
      "00000007-0000-4000-8000-000000002654",
      "00000007-0000-4000-8000-000000002655",
      "00000007-0000-4000-8000-000000002661",
      "00000007-0000-4000-8000-000000002662",
      "00000007-0000-4000-8000-000000002663",
      "00000007-0000-4000-8000-000000002664",
      "00000007-0000-4000-8000-000000002665",
      "00000007-0000-4000-8000-000000002671",
      "00000007-0000-4000-8000-000000002672",
      "00000007-0000-4000-8000-000000002673",
      "00000007-0000-4000-8000-000000002674",
      "00000007-0000-4000-8000-000000002675",
      "00000007-0000-4000-8000-000000002681",
      "00000007-0000-4000-8000-000000002682",
      "00000007-0000-4000-8000-000000002683",
      "00000007-0000-4000-8000-000000002684",
      "00000007-0000-4000-8000-000000002685"
    ],
    quickCheckCount: 25
  },
  {
    id: "00000016-0000-4000-8000-000000000100",
    chapterCode: "C7",
    topicId: "00000002-0000-4000-8000-000000000012",
    code: "C7.4",
    title: "Maple notes",
    summary: "Maple plotting for Cartesian, parametric, and polar curves.",
    order: 4,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000270"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000270"],
    questionIds: [
      "00000007-0000-4000-8000-000000002691",
      "00000007-0000-4000-8000-000000002692",
      "00000007-0000-4000-8000-000000002693"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000101",
    chapterCode: "C7",
    topicId: "00000002-0000-4000-8000-000000000012",
    code: "C7.P",
    title: "Problems for Chapter 7",
    summary:
      "Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple.",
    order: 5,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000271"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000271"],
    questionIds: [
      "00000007-0000-4000-8000-000000002701",
      "00000007-0000-4000-8000-000000002702",
      "00000007-0000-4000-8000-000000002703"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000102",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.1",
    title: "Area and Riemann integral",
    summary:
      "area under a curve; partition; Riemann sum; Riemann integral; integrability.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000272",
      "00000004-0000-4000-8000-000000000273",
      "00000004-0000-4000-8000-000000000274",
      "00000004-0000-4000-8000-000000000275",
      "00000004-0000-4000-8000-000000000276"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000272",
      "00000005-0000-4000-8000-000000000273",
      "00000005-0000-4000-8000-000000000274",
      "00000005-0000-4000-8000-000000000275",
      "00000005-0000-4000-8000-000000000276"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002711",
      "00000007-0000-4000-8000-000000002712",
      "00000007-0000-4000-8000-000000002713",
      "00000007-0000-4000-8000-000000002714",
      "00000007-0000-4000-8000-000000002715",
      "00000007-0000-4000-8000-000000002721",
      "00000007-0000-4000-8000-000000002722",
      "00000007-0000-4000-8000-000000002723",
      "00000007-0000-4000-8000-000000002724",
      "00000007-0000-4000-8000-000000002725",
      "00000007-0000-4000-8000-000000002731",
      "00000007-0000-4000-8000-000000002732",
      "00000007-0000-4000-8000-000000002733",
      "00000007-0000-4000-8000-000000002734",
      "00000007-0000-4000-8000-000000002735",
      "00000007-0000-4000-8000-000000002741",
      "00000007-0000-4000-8000-000000002742",
      "00000007-0000-4000-8000-000000002743",
      "00000007-0000-4000-8000-000000002744",
      "00000007-0000-4000-8000-000000002745",
      "00000007-0000-4000-8000-000000002751",
      "00000007-0000-4000-8000-000000002752",
      "00000007-0000-4000-8000-000000002753",
      "00000007-0000-4000-8000-000000002754",
      "00000007-0000-4000-8000-000000002755"
    ],
    quickCheckCount: 25
  },
  {
    id: "00000016-0000-4000-8000-000000000103",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.2",
    title: "Integration using Riemann sums",
    summary:
      "bounded piecewise continuous functions on a closed interval are Riemann integrable.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000277",
      "00000004-0000-4000-8000-000000000278"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000277",
      "00000005-0000-4000-8000-000000000278"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002761",
      "00000007-0000-4000-8000-000000002762",
      "00000007-0000-4000-8000-000000002763",
      "00000007-0000-4000-8000-000000002771",
      "00000007-0000-4000-8000-000000002772",
      "00000007-0000-4000-8000-000000002773",
      "00000007-0000-4000-8000-000000002774",
      "00000007-0000-4000-8000-000000002775"
    ],
    quickCheckCount: 8
  },
  {
    id: "00000016-0000-4000-8000-000000000104",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.3",
    title: "Signed area",
    summary: "signed area and orientation relative to the x-axis.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000279",
      "00000004-0000-4000-8000-000000000280"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000279",
      "00000005-0000-4000-8000-000000000280"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002781",
      "00000007-0000-4000-8000-000000002782",
      "00000007-0000-4000-8000-000000002783",
      "00000007-0000-4000-8000-000000002784",
      "00000007-0000-4000-8000-000000002785",
      "00000007-0000-4000-8000-000000002791",
      "00000007-0000-4000-8000-000000002792",
      "00000007-0000-4000-8000-000000002793",
      "00000007-0000-4000-8000-000000002794",
      "00000007-0000-4000-8000-000000002795"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000105",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.4",
    title: "Basic properties",
    summary:
      "basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000281",
      "00000004-0000-4000-8000-000000000282"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000281",
      "00000005-0000-4000-8000-000000000282"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002801",
      "00000007-0000-4000-8000-000000002802",
      "00000007-0000-4000-8000-000000002803",
      "00000007-0000-4000-8000-000000002804",
      "00000007-0000-4000-8000-000000002805",
      "00000007-0000-4000-8000-000000002811",
      "00000007-0000-4000-8000-000000002812",
      "00000007-0000-4000-8000-000000002813",
      "00000007-0000-4000-8000-000000002814",
      "00000007-0000-4000-8000-000000002815"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000106",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.5",
    title: "First fundamental theorem",
    summary: "first fundamental theorem of calculus for accumulation functions.",
    order: 5,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000283",
      "00000004-0000-4000-8000-000000000284"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000283",
      "00000005-0000-4000-8000-000000000284"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002821",
      "00000007-0000-4000-8000-000000002822",
      "00000007-0000-4000-8000-000000002823",
      "00000007-0000-4000-8000-000000002824",
      "00000007-0000-4000-8000-000000002825",
      "00000007-0000-4000-8000-000000002831",
      "00000007-0000-4000-8000-000000002832",
      "00000007-0000-4000-8000-000000002833",
      "00000007-0000-4000-8000-000000002834",
      "00000007-0000-4000-8000-000000002835"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000107",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.6",
    title: "Second fundamental theorem",
    summary: "second fundamental theorem of calculus/evaluation theorem.",
    order: 6,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000285",
      "00000004-0000-4000-8000-000000000286",
      "00000004-0000-4000-8000-000000000287"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000285",
      "00000005-0000-4000-8000-000000000286",
      "00000005-0000-4000-8000-000000000287"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002841",
      "00000007-0000-4000-8000-000000002842",
      "00000007-0000-4000-8000-000000002843",
      "00000007-0000-4000-8000-000000002844",
      "00000007-0000-4000-8000-000000002845",
      "00000007-0000-4000-8000-000000002851",
      "00000007-0000-4000-8000-000000002852",
      "00000007-0000-4000-8000-000000002853",
      "00000007-0000-4000-8000-000000002854",
      "00000007-0000-4000-8000-000000002855",
      "00000007-0000-4000-8000-000000002861",
      "00000007-0000-4000-8000-000000002862",
      "00000007-0000-4000-8000-000000002863",
      "00000007-0000-4000-8000-000000002864",
      "00000007-0000-4000-8000-000000002865"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000108",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.7",
    title: "Indefinite integrals",
    summary: "indefinite integral and constant of integration.",
    order: 7,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000288",
      "00000004-0000-4000-8000-000000000289",
      "00000004-0000-4000-8000-000000000290"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000288",
      "00000005-0000-4000-8000-000000000289",
      "00000005-0000-4000-8000-000000000290"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002871",
      "00000007-0000-4000-8000-000000002872",
      "00000007-0000-4000-8000-000000002873",
      "00000007-0000-4000-8000-000000002874",
      "00000007-0000-4000-8000-000000002875",
      "00000007-0000-4000-8000-000000002881",
      "00000007-0000-4000-8000-000000002882",
      "00000007-0000-4000-8000-000000002883",
      "00000007-0000-4000-8000-000000002884",
      "00000007-0000-4000-8000-000000002885",
      "00000007-0000-4000-8000-000000002891",
      "00000007-0000-4000-8000-000000002892",
      "00000007-0000-4000-8000-000000002893",
      "00000007-0000-4000-8000-000000002894",
      "00000007-0000-4000-8000-000000002895"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000109",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.8",
    title: "Substitution",
    summary:
      "substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities.",
    order: 8,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000291",
      "00000004-0000-4000-8000-000000000292"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000291",
      "00000005-0000-4000-8000-000000000292"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002901",
      "00000007-0000-4000-8000-000000002902",
      "00000007-0000-4000-8000-000000002903",
      "00000007-0000-4000-8000-000000002904",
      "00000007-0000-4000-8000-000000002905",
      "00000007-0000-4000-8000-000000002911",
      "00000007-0000-4000-8000-000000002912",
      "00000007-0000-4000-8000-000000002913",
      "00000007-0000-4000-8000-000000002914",
      "00000007-0000-4000-8000-000000002915"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000110",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.9",
    title: "Integration by parts",
    summary: "integration by parts formula.",
    order: 9,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000293",
      "00000004-0000-4000-8000-000000000294"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000293",
      "00000005-0000-4000-8000-000000000294"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002921",
      "00000007-0000-4000-8000-000000002922",
      "00000007-0000-4000-8000-000000002923",
      "00000007-0000-4000-8000-000000002931",
      "00000007-0000-4000-8000-000000002932",
      "00000007-0000-4000-8000-000000002933",
      "00000007-0000-4000-8000-000000002934",
      "00000007-0000-4000-8000-000000002935"
    ],
    quickCheckCount: 8
  },
  {
    id: "00000016-0000-4000-8000-000000000111",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.10",
    title: "Improper integrals",
    summary:
      "improper integral over infinite intervals and with infinite discontinuities.",
    order: 10,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000295",
      "00000004-0000-4000-8000-000000000296",
      "00000004-0000-4000-8000-000000000297"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000295",
      "00000005-0000-4000-8000-000000000296",
      "00000005-0000-4000-8000-000000000297"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002941",
      "00000007-0000-4000-8000-000000002942",
      "00000007-0000-4000-8000-000000002943",
      "00000007-0000-4000-8000-000000002944",
      "00000007-0000-4000-8000-000000002945",
      "00000007-0000-4000-8000-000000002951",
      "00000007-0000-4000-8000-000000002952",
      "00000007-0000-4000-8000-000000002953",
      "00000007-0000-4000-8000-000000002954",
      "00000007-0000-4000-8000-000000002955",
      "00000007-0000-4000-8000-000000002961",
      "00000007-0000-4000-8000-000000002962",
      "00000007-0000-4000-8000-000000002963",
      "00000007-0000-4000-8000-000000002964",
      "00000007-0000-4000-8000-000000002965"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000112",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.11",
    title: "Comparison tests",
    summary: "comparison and limit-comparison tests for improper integrals.",
    order: 11,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000298",
      "00000004-0000-4000-8000-000000000299"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000298",
      "00000005-0000-4000-8000-000000000299"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002971",
      "00000007-0000-4000-8000-000000002972",
      "00000007-0000-4000-8000-000000002973",
      "00000007-0000-4000-8000-000000002981",
      "00000007-0000-4000-8000-000000002982",
      "00000007-0000-4000-8000-000000002983",
      "00000007-0000-4000-8000-000000002984",
      "00000007-0000-4000-8000-000000002985"
    ],
    quickCheckCount: 8
  },
  {
    id: "00000016-0000-4000-8000-000000000113",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.12",
    title: "Functions defined by integrals",
    summary:
      "functions defined by variable-limit integrals and their derivatives/properties.",
    order: 12,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000300",
      "00000004-0000-4000-8000-000000000301"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000300",
      "00000005-0000-4000-8000-000000000301"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000002991",
      "00000007-0000-4000-8000-000000002992",
      "00000007-0000-4000-8000-000000002993",
      "00000007-0000-4000-8000-000000003001",
      "00000007-0000-4000-8000-000000003002",
      "00000007-0000-4000-8000-000000003003",
      "00000007-0000-4000-8000-000000003004",
      "00000007-0000-4000-8000-000000003005"
    ],
    quickCheckCount: 8
  },
  {
    id: "00000016-0000-4000-8000-000000000114",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.13",
    title: "Maple notes",
    summary: "Maple definite/indefinite integration and plotting integral functions.",
    order: 13,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000302"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000302"],
    questionIds: [
      "00000007-0000-4000-8000-000000003011",
      "00000007-0000-4000-8000-000000003012",
      "00000007-0000-4000-8000-000000003013"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000115",
    chapterCode: "C8",
    topicId: "00000002-0000-4000-8000-000000000013",
    code: "C8.P",
    title: "Problems for Chapter 8",
    summary:
      "Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple.",
    order: 14,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000303"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000303"],
    questionIds: [
      "00000007-0000-4000-8000-000000003021",
      "00000007-0000-4000-8000-000000003022",
      "00000007-0000-4000-8000-000000003023"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000116",
    chapterCode: "C9",
    topicId: "00000002-0000-4000-8000-000000000014",
    code: "C9.1",
    title: "Powers and logarithms",
    summary: "power laws and logarithm laws as calculus prerequisites.",
    order: 1,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000304"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000304"],
    questionIds: [
      "00000007-0000-4000-8000-000000003031",
      "00000007-0000-4000-8000-000000003032",
      "00000007-0000-4000-8000-000000003033",
      "00000007-0000-4000-8000-000000003034",
      "00000007-0000-4000-8000-000000003035"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000117",
    chapterCode: "C9",
    topicId: "00000002-0000-4000-8000-000000000014",
    code: "C9.2",
    title: "Natural logarithm",
    summary:
      "natural logarithm via integral/area viewpoint where introduced; domain/range.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000305",
      "00000004-0000-4000-8000-000000000306",
      "00000004-0000-4000-8000-000000000307"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000305",
      "00000005-0000-4000-8000-000000000306",
      "00000005-0000-4000-8000-000000000307"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000003041",
      "00000007-0000-4000-8000-000000003042",
      "00000007-0000-4000-8000-000000003043",
      "00000007-0000-4000-8000-000000003044",
      "00000007-0000-4000-8000-000000003045",
      "00000007-0000-4000-8000-000000003051",
      "00000007-0000-4000-8000-000000003052",
      "00000007-0000-4000-8000-000000003053",
      "00000007-0000-4000-8000-000000003054",
      "00000007-0000-4000-8000-000000003055",
      "00000007-0000-4000-8000-000000003061",
      "00000007-0000-4000-8000-000000003062",
      "00000007-0000-4000-8000-000000003063",
      "00000007-0000-4000-8000-000000003064",
      "00000007-0000-4000-8000-000000003065"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000118",
    chapterCode: "C9",
    topicId: "00000002-0000-4000-8000-000000000014",
    code: "C9.3",
    title: "Exponential function",
    summary: "exponential as inverse of ln; e^x.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000308",
      "00000004-0000-4000-8000-000000000309",
      "00000004-0000-4000-8000-000000000310"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000308",
      "00000005-0000-4000-8000-000000000309",
      "00000005-0000-4000-8000-000000000310"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000003071",
      "00000007-0000-4000-8000-000000003072",
      "00000007-0000-4000-8000-000000003073",
      "00000007-0000-4000-8000-000000003074",
      "00000007-0000-4000-8000-000000003075",
      "00000007-0000-4000-8000-000000003081",
      "00000007-0000-4000-8000-000000003082",
      "00000007-0000-4000-8000-000000003083",
      "00000007-0000-4000-8000-000000003084",
      "00000007-0000-4000-8000-000000003085",
      "00000007-0000-4000-8000-000000003091",
      "00000007-0000-4000-8000-000000003092",
      "00000007-0000-4000-8000-000000003093",
      "00000007-0000-4000-8000-000000003094",
      "00000007-0000-4000-8000-000000003095"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000119",
    chapterCode: "C9",
    topicId: "00000002-0000-4000-8000-000000000014",
    code: "C9.4",
    title: "Other bases",
    summary:
      "exponentials and logarithms with other bases, including irrational powers and log_b(x).",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000311",
      "00000004-0000-4000-8000-000000000312",
      "00000004-0000-4000-8000-000000000313"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000311",
      "00000005-0000-4000-8000-000000000312",
      "00000005-0000-4000-8000-000000000313"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000003101",
      "00000007-0000-4000-8000-000000003102",
      "00000007-0000-4000-8000-000000003103",
      "00000007-0000-4000-8000-000000003104",
      "00000007-0000-4000-8000-000000003105",
      "00000007-0000-4000-8000-000000003111",
      "00000007-0000-4000-8000-000000003112",
      "00000007-0000-4000-8000-000000003113",
      "00000007-0000-4000-8000-000000003114",
      "00000007-0000-4000-8000-000000003115",
      "00000007-0000-4000-8000-000000003121",
      "00000007-0000-4000-8000-000000003122",
      "00000007-0000-4000-8000-000000003123",
      "00000007-0000-4000-8000-000000003124",
      "00000007-0000-4000-8000-000000003125"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000120",
    chapterCode: "C9",
    topicId: "00000002-0000-4000-8000-000000000014",
    code: "C9.5",
    title: "Integration and ln",
    summary: "integrate forms leading to ln|u|.",
    order: 5,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000314"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000314"],
    questionIds: [
      "00000007-0000-4000-8000-000000003131",
      "00000007-0000-4000-8000-000000003132",
      "00000007-0000-4000-8000-000000003133",
      "00000007-0000-4000-8000-000000003134",
      "00000007-0000-4000-8000-000000003135"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000121",
    chapterCode: "C9",
    topicId: "00000002-0000-4000-8000-000000000014",
    code: "C9.6",
    title: "Logarithmic differentiation",
    summary:
      "use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions.",
    order: 6,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000315"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000315"],
    questionIds: [
      "00000007-0000-4000-8000-000000003141",
      "00000007-0000-4000-8000-000000003142",
      "00000007-0000-4000-8000-000000003143",
      "00000007-0000-4000-8000-000000003144",
      "00000007-0000-4000-8000-000000003145"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000122",
    chapterCode: "C9",
    topicId: "00000002-0000-4000-8000-000000000014",
    code: "C9.7",
    title: "Indeterminate powers",
    summary:
      "indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials.",
    order: 7,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000316",
      "00000004-0000-4000-8000-000000000317"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000316",
      "00000005-0000-4000-8000-000000000317"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000003151",
      "00000007-0000-4000-8000-000000003152",
      "00000007-0000-4000-8000-000000003153",
      "00000007-0000-4000-8000-000000003154",
      "00000007-0000-4000-8000-000000003155",
      "00000007-0000-4000-8000-000000003161",
      "00000007-0000-4000-8000-000000003162",
      "00000007-0000-4000-8000-000000003163",
      "00000007-0000-4000-8000-000000003164",
      "00000007-0000-4000-8000-000000003165"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000123",
    chapterCode: "C9",
    topicId: "00000002-0000-4000-8000-000000000014",
    code: "C9.P",
    title: "Problems for Chapter 9",
    summary:
      "log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers.",
    order: 8,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000318"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000318"],
    questionIds: [
      "00000007-0000-4000-8000-000000003171",
      "00000007-0000-4000-8000-000000003172",
      "00000007-0000-4000-8000-000000003173",
      "00000007-0000-4000-8000-000000003174",
      "00000007-0000-4000-8000-000000003175"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000124",
    chapterCode: "C10",
    topicId: "00000002-0000-4000-8000-000000000015",
    code: "C10.1",
    title: "Hyperbolic sine and cosine",
    summary:
      "hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials.",
    order: 1,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000319",
      "00000004-0000-4000-8000-000000000320",
      "00000004-0000-4000-8000-000000000321"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000319",
      "00000005-0000-4000-8000-000000000320",
      "00000005-0000-4000-8000-000000000321"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000003181",
      "00000007-0000-4000-8000-000000003182",
      "00000007-0000-4000-8000-000000003183",
      "00000007-0000-4000-8000-000000003184",
      "00000007-0000-4000-8000-000000003185",
      "00000007-0000-4000-8000-000000003191",
      "00000007-0000-4000-8000-000000003192",
      "00000007-0000-4000-8000-000000003193",
      "00000007-0000-4000-8000-000000003194",
      "00000007-0000-4000-8000-000000003195",
      "00000007-0000-4000-8000-000000003201",
      "00000007-0000-4000-8000-000000003202",
      "00000007-0000-4000-8000-000000003203",
      "00000007-0000-4000-8000-000000003204",
      "00000007-0000-4000-8000-000000003205"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000125",
    chapterCode: "C10",
    topicId: "00000002-0000-4000-8000-000000000015",
    code: "C10.2",
    title: "Other hyperbolic functions",
    summary: "tanh, coth, sech, csch.",
    order: 2,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000322",
      "00000004-0000-4000-8000-000000000323"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000322",
      "00000005-0000-4000-8000-000000000323"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000003211",
      "00000007-0000-4000-8000-000000003212",
      "00000007-0000-4000-8000-000000003213",
      "00000007-0000-4000-8000-000000003214",
      "00000007-0000-4000-8000-000000003215",
      "00000007-0000-4000-8000-000000003221",
      "00000007-0000-4000-8000-000000003222",
      "00000007-0000-4000-8000-000000003223",
      "00000007-0000-4000-8000-000000003224",
      "00000007-0000-4000-8000-000000003225"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000126",
    chapterCode: "C10",
    topicId: "00000002-0000-4000-8000-000000000015",
    code: "C10.3",
    title: "Hyperbolic identities",
    summary: "hyperbolic identities and analogies/differences from trig identities.",
    order: 3,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000324",
      "00000004-0000-4000-8000-000000000325"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000324",
      "00000005-0000-4000-8000-000000000325"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000003231",
      "00000007-0000-4000-8000-000000003232",
      "00000007-0000-4000-8000-000000003233",
      "00000007-0000-4000-8000-000000003234",
      "00000007-0000-4000-8000-000000003235",
      "00000007-0000-4000-8000-000000003241",
      "00000007-0000-4000-8000-000000003242",
      "00000007-0000-4000-8000-000000003243",
      "00000007-0000-4000-8000-000000003244",
      "00000007-0000-4000-8000-000000003245"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000127",
    chapterCode: "C10",
    topicId: "00000002-0000-4000-8000-000000000015",
    code: "C10.4",
    title: "Hyperbolic derivatives and integrals",
    summary: "hyperbolic derivatives and integrals table for hyperbolic functions.",
    order: 4,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000326",
      "00000004-0000-4000-8000-000000000327"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000326",
      "00000005-0000-4000-8000-000000000327"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000003251",
      "00000007-0000-4000-8000-000000003252",
      "00000007-0000-4000-8000-000000003253",
      "00000007-0000-4000-8000-000000003254",
      "00000007-0000-4000-8000-000000003255",
      "00000007-0000-4000-8000-000000003261",
      "00000007-0000-4000-8000-000000003262",
      "00000007-0000-4000-8000-000000003263",
      "00000007-0000-4000-8000-000000003264",
      "00000007-0000-4000-8000-000000003265"
    ],
    quickCheckCount: 10
  },
  {
    id: "00000016-0000-4000-8000-000000000128",
    chapterCode: "C10",
    topicId: "00000002-0000-4000-8000-000000000015",
    code: "C10.5",
    title: "Inverse hyperbolic functions",
    summary: "inverse hyperbolic functions and logarithmic forms.",
    order: 5,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000328",
      "00000004-0000-4000-8000-000000000329",
      "00000004-0000-4000-8000-000000000330"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000328",
      "00000005-0000-4000-8000-000000000329",
      "00000005-0000-4000-8000-000000000330"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000003271",
      "00000007-0000-4000-8000-000000003272",
      "00000007-0000-4000-8000-000000003273",
      "00000007-0000-4000-8000-000000003274",
      "00000007-0000-4000-8000-000000003275",
      "00000007-0000-4000-8000-000000003281",
      "00000007-0000-4000-8000-000000003282",
      "00000007-0000-4000-8000-000000003283",
      "00000007-0000-4000-8000-000000003284",
      "00000007-0000-4000-8000-000000003285",
      "00000007-0000-4000-8000-000000003291",
      "00000007-0000-4000-8000-000000003292",
      "00000007-0000-4000-8000-000000003293",
      "00000007-0000-4000-8000-000000003294",
      "00000007-0000-4000-8000-000000003295"
    ],
    quickCheckCount: 15
  },
  {
    id: "00000016-0000-4000-8000-000000000129",
    chapterCode: "C10",
    topicId: "00000002-0000-4000-8000-000000000015",
    code: "C10.6",
    title: "Integration leading to inverse hyperbolic functions",
    summary: "recognize integrals that produce inverse hyperbolic functions.",
    order: 6,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000331"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000331"],
    questionIds: [
      "00000007-0000-4000-8000-000000003301",
      "00000007-0000-4000-8000-000000003302",
      "00000007-0000-4000-8000-000000003303",
      "00000007-0000-4000-8000-000000003304",
      "00000007-0000-4000-8000-000000003305"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000130",
    chapterCode: "C10",
    topicId: "00000002-0000-4000-8000-000000000015",
    code: "C10.7",
    title: "Hyperbolic formula summary",
    summary:
      "consolidated identity, derivative, integral, and inverse formula reference.",
    order: 7,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000332"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000332"],
    questionIds: [
      "00000007-0000-4000-8000-000000003311",
      "00000007-0000-4000-8000-000000003312",
      "00000007-0000-4000-8000-000000003313",
      "00000007-0000-4000-8000-000000003314",
      "00000007-0000-4000-8000-000000003315"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000131",
    chapterCode: "C10",
    topicId: "00000002-0000-4000-8000-000000000015",
    code: "C10.8",
    title: "Catenary appendix",
    summary: "catenary as a hyperbolic-cosine model.",
    order: 8,
    lessonBlockIds: [
      "00000004-0000-4000-8000-000000000333",
      "00000004-0000-4000-8000-000000000334"
    ],
    workedExampleIds: [
      "00000005-0000-4000-8000-000000000333",
      "00000005-0000-4000-8000-000000000334"
    ],
    questionIds: [
      "00000007-0000-4000-8000-000000003321",
      "00000007-0000-4000-8000-000000003322",
      "00000007-0000-4000-8000-000000003323",
      "00000007-0000-4000-8000-000000003331",
      "00000007-0000-4000-8000-000000003332"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000132",
    chapterCode: "C10",
    topicId: "00000002-0000-4000-8000-000000000015",
    code: "C10.9",
    title: "Maple notes",
    summary: "Maple syntax for hyperbolic functions and inverse hyperbolic functions.",
    order: 9,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000335"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000335"],
    questionIds: [
      "00000007-0000-4000-8000-000000003341",
      "00000007-0000-4000-8000-000000003342",
      "00000007-0000-4000-8000-000000003343"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000133",
    chapterCode: "C10",
    topicId: "00000002-0000-4000-8000-000000000015",
    code: "C10.P",
    title: "Problems for Chapter 10",
    summary:
      "hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple.",
    order: 10,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000336"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000336"],
    questionIds: [
      "00000007-0000-4000-8000-000000003351",
      "00000007-0000-4000-8000-000000003352",
      "00000007-0000-4000-8000-000000003353"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000134",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.1",
    title: "Inequalities and Absolute Values",
    summary: "sketch regions, solve polynomial/rational/absolute inequalities.",
    order: 1,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000337"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000337"],
    questionIds: [
      "00000007-0000-4000-8000-000000003361",
      "00000007-0000-4000-8000-000000003362",
      "00000007-0000-4000-8000-000000003363",
      "00000007-0000-4000-8000-000000003364",
      "00000007-0000-4000-8000-000000003365"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000135",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.2",
    title: "Trigonometry",
    summary:
      "exact values, compound/double-angle formulae, amplitude/period, single-sine form.",
    order: 2,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000338"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000338"],
    questionIds: [
      "00000007-0000-4000-8000-000000003371",
      "00000007-0000-4000-8000-000000003372",
      "00000007-0000-4000-8000-000000003373",
      "00000007-0000-4000-8000-000000003374",
      "00000007-0000-4000-8000-000000003375"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000136",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.3",
    title: "Functions",
    summary: "domain/range, graph sketching, split functions, tangent identity.",
    order: 3,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000339"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000339"],
    questionIds: [
      "00000007-0000-4000-8000-000000003381",
      "00000007-0000-4000-8000-000000003382",
      "00000007-0000-4000-8000-000000003383",
      "00000007-0000-4000-8000-000000003384",
      "00000007-0000-4000-8000-000000003385"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000137",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.4",
    title: "Rational Function Limits",
    summary: "evaluate finite and infinite rational limits.",
    order: 4,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000340"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000340"],
    questionIds: [
      "00000007-0000-4000-8000-000000003391",
      "00000007-0000-4000-8000-000000003392",
      "00000007-0000-4000-8000-000000003393",
      "00000007-0000-4000-8000-000000003394",
      "00000007-0000-4000-8000-000000003395"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000138",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.5",
    title: "Simple Differentiation",
    summary:
      "differentiate algebraic, trigonometric, exponential/logarithmic-style expressions.",
    order: 5,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000341"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000341"],
    questionIds: [
      "00000007-0000-4000-8000-000000003401",
      "00000007-0000-4000-8000-000000003402",
      "00000007-0000-4000-8000-000000003403",
      "00000007-0000-4000-8000-000000003404",
      "00000007-0000-4000-8000-000000003405"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000139",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.6",
    title: "Tangents and Normals",
    summary: "compute tangent/normal equations from derivatives.",
    order: 6,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000342"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000342"],
    questionIds: [
      "00000007-0000-4000-8000-000000003411",
      "00000007-0000-4000-8000-000000003412",
      "00000007-0000-4000-8000-000000003413",
      "00000007-0000-4000-8000-000000003414",
      "00000007-0000-4000-8000-000000003415"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000140",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.7",
    title: "Stationary Points",
    summary: "locate and classify stationary points.",
    order: 7,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000343"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000343"],
    questionIds: [
      "00000007-0000-4000-8000-000000003421",
      "00000007-0000-4000-8000-000000003422",
      "00000007-0000-4000-8000-000000003423",
      "00000007-0000-4000-8000-000000003424",
      "00000007-0000-4000-8000-000000003425"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000141",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.8",
    title: "Integration",
    summary: "basic antiderivatives and definite integrals.",
    order: 8,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000344"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000344"],
    questionIds: [
      "00000007-0000-4000-8000-000000003431",
      "00000007-0000-4000-8000-000000003432",
      "00000007-0000-4000-8000-000000003433",
      "00000007-0000-4000-8000-000000003434",
      "00000007-0000-4000-8000-000000003435"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000142",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.9",
    title: "Integration by Substitution",
    summary: "choose substitutions and evaluate.",
    order: 9,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000345"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000345"],
    questionIds: [
      "00000007-0000-4000-8000-000000003441",
      "00000007-0000-4000-8000-000000003442",
      "00000007-0000-4000-8000-000000003443",
      "00000007-0000-4000-8000-000000003444",
      "00000007-0000-4000-8000-000000003445"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000143",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.10",
    title: "Area and Volume",
    summary: "areas under/between curves and volumes where included.",
    order: 10,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000346"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000346"],
    questionIds: [
      "00000007-0000-4000-8000-000000003451",
      "00000007-0000-4000-8000-000000003452",
      "00000007-0000-4000-8000-000000003453",
      "00000007-0000-4000-8000-000000003454",
      "00000007-0000-4000-8000-000000003455"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000144",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.11",
    title: "Logarithms",
    summary: "simplify and solve logarithmic expressions/equations.",
    order: 11,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000347"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000347"],
    questionIds: [
      "00000007-0000-4000-8000-000000003461",
      "00000007-0000-4000-8000-000000003462",
      "00000007-0000-4000-8000-000000003463",
      "00000007-0000-4000-8000-000000003464",
      "00000007-0000-4000-8000-000000003465"
    ],
    quickCheckCount: 5
  },
  {
    id: "00000016-0000-4000-8000-000000000145",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.12",
    title: "Remainder Theorem and Polynomial Division",
    summary: "use polynomial division/remainders.",
    order: 12,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000348"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000348"],
    questionIds: [
      "00000007-0000-4000-8000-000000003471",
      "00000007-0000-4000-8000-000000003472",
      "00000007-0000-4000-8000-000000003473"
    ],
    quickCheckCount: 3
  },
  {
    id: "00000016-0000-4000-8000-000000000146",
    chapterCode: "R1",
    topicId: "00000002-0000-4000-8000-000000000016",
    code: "R1.13",
    title: "Binomial Theorem",
    summary: "expand and identify binomial coefficients/terms.",
    order: 13,
    lessonBlockIds: ["00000004-0000-4000-8000-000000000349"],
    workedExampleIds: ["00000005-0000-4000-8000-000000000349"],
    questionIds: [
      "00000007-0000-4000-8000-000000003481",
      "00000007-0000-4000-8000-000000003482",
      "00000007-0000-4000-8000-000000003483"
    ],
    quickCheckCount: 3
  }
];

export const fullCourseBossFightIndex: BossFightIndexEntry[] = [
  {
    id: "00000008-0000-4000-8000-000000000001",
    key: "a1-boss",
    topicId: "00000002-0000-4000-8000-000000000001",
    title: "A1 Boss Fight: Introduction to Vectors",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000002",
    key: "a2-boss",
    topicId: "00000002-0000-4000-8000-000000000002",
    title: "A2 Boss Fight: Vector Geometry",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000003",
    key: "a3-boss",
    topicId: "00000002-0000-4000-8000-000000000003",
    title: "A3 Boss Fight: Complex Numbers",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000004",
    key: "a4-boss",
    topicId: "00000002-0000-4000-8000-000000000004",
    title: "A4 Boss Fight: Linear Equations and Matrices",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000005",
    key: "a5-boss",
    topicId: "00000002-0000-4000-8000-000000000005",
    title: "A5 Boss Fight: Matrices",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000006",
    key: "c1-boss",
    topicId: "00000002-0000-4000-8000-000000000006",
    title: "C1 Boss Fight: Sets, Inequalities and Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000007",
    key: "c2-boss",
    topicId: "00000002-0000-4000-8000-000000000007",
    title: "C2 Boss Fight: Limits",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000008",
    key: "c3-boss",
    topicId: "00000002-0000-4000-8000-000000000008",
    title: "C3 Boss Fight: Properties of Continuous Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000009",
    key: "c4-boss",
    topicId: "00000002-0000-4000-8000-000000000009",
    title: "C4 Boss Fight: Differentiable Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000010",
    key: "c5-boss",
    topicId: "00000002-0000-4000-8000-000000000010",
    title: "C5 Boss Fight: Mean Value Theorem and Applications",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000011",
    key: "c6-boss",
    topicId: "00000002-0000-4000-8000-000000000011",
    title: "C6 Boss Fight: Inverse Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000012",
    key: "c7-boss",
    topicId: "00000002-0000-4000-8000-000000000012",
    title: "C7 Boss Fight: Curve Sketching",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000013",
    key: "c8-boss",
    topicId: "00000002-0000-4000-8000-000000000013",
    title: "C8 Boss Fight: Integration",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000014",
    key: "c9-boss",
    topicId: "00000002-0000-4000-8000-000000000014",
    title: "C9 Boss Fight: Logarithmic and Exponential Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000015",
    key: "c10-boss",
    topicId: "00000002-0000-4000-8000-000000000015",
    title: "C10 Boss Fight: Hyperbolic Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000016",
    key: "r1-boss",
    topicId: "00000002-0000-4000-8000-000000000016",
    title: "R1 Boss Fight: Prerequisite Algebra and Calculus Revision",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  }
];
