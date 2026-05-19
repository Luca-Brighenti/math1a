import type { Chapter, Topic } from "./types";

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
    code: "A0",
    strand: "algebra",
    title: "Algebra Source Logistics and Back Matter",
    order: 1,
    topicIds: ["00000002-0000-4000-8000-000000000001"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A0",
        note: "A0"
      }
    ],
    summary: "Full-course study track for Algebra Source Logistics and Back Matter."
  },
  {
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
  {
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
  {
    id: "00000001-0000-4000-8000-000000000004",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A3",
    strand: "algebra",
    title: "Complex Numbers",
    order: 4,
    topicIds: ["00000002-0000-4000-8000-000000000004"],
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
  {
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
  {
    id: "00000001-0000-4000-8000-000000000007",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C0",
    strand: "calculus",
    title: "Calculus Source Logistics and Back Matter",
    order: 7,
    topicIds: ["00000002-0000-4000-8000-000000000007"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C0",
        note: "C0"
      }
    ],
    summary: "Full-course study track for Calculus Source Logistics and Back Matter."
  },
  {
    id: "00000001-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C1",
    strand: "calculus",
    title: "Sets, Inequalities and Functions",
    order: 8,
    topicIds: ["00000002-0000-4000-8000-000000000008"],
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
    id: "00000001-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C2",
    strand: "calculus",
    title: "Limits",
    order: 9,
    topicIds: ["00000002-0000-4000-8000-000000000009"],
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
    id: "00000001-0000-4000-8000-000000000010",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C3",
    strand: "calculus",
    title: "Properties of Continuous Functions",
    order: 10,
    topicIds: ["00000002-0000-4000-8000-000000000010"],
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
  {
    id: "00000001-0000-4000-8000-000000000012",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C5",
    strand: "calculus",
    title: "Mean Value Theorem and Applications",
    order: 12,
    topicIds: ["00000002-0000-4000-8000-000000000012"],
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
    id: "00000001-0000-4000-8000-000000000013",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C6",
    strand: "calculus",
    title: "Inverse Functions",
    order: 13,
    topicIds: ["00000002-0000-4000-8000-000000000013"],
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
  {
    id: "00000001-0000-4000-8000-000000000015",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C8",
    strand: "calculus",
    title: "Integration",
    order: 15,
    topicIds: ["00000002-0000-4000-8000-000000000015"],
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
    id: "00000001-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C9",
    strand: "calculus",
    title: "Logarithmic and Exponential Functions",
    order: 16,
    topicIds: ["00000002-0000-4000-8000-000000000016"],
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
    id: "00000001-0000-4000-8000-000000000017",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C10",
    strand: "calculus",
    title: "Hyperbolic Functions",
    order: 17,
    topicIds: ["00000002-0000-4000-8000-000000000017"],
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
    id: "00000001-0000-4000-8000-000000000018",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "R1",
    strand: "revision",
    title: "Prerequisite algebra and calculus revision",
    order: 18,
    topicIds: ["00000002-0000-4000-8000-000000000018"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ],
    summary: "Full-course study track for Prerequisite algebra and calculus revision."
  }
];

export const fullCourseTopics: Topic[] = [
  {
    id: "00000002-0000-4000-8000-000000000001",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A0",
    strand: "algebra",
    course: "shared",
    title: "Algebra Source Logistics and Back Matter",
    summary:
      "algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. algebra problem sched...",
    order: 1,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000001",
      "00000003-0000-4000-8000-000000000002",
      "00000003-0000-4000-8000-000000000003"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A0",
        note: "A0"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: true
  },
  {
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
  {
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
  {
    id: "00000002-0000-4000-8000-000000000004",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A3",
    strand: "algebra",
    course: "shared",
    title: "Complex Numbers",
    summary:
      "review of number systems N, Z, Q, R, C and the motivation for extending number systems. nested number systems; closure motivation for complex numbers. imaginary unit and standard complex form.",
    order: 4,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000003"],
    subTopicIds: [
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
      "00000003-0000-4000-8000-000000000097",
      "00000003-0000-4000-8000-000000000098",
      "00000003-0000-4000-8000-000000000099",
      "00000003-0000-4000-8000-000000000100"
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
  {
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
  {
    id: "00000002-0000-4000-8000-000000000007",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C0",
    strand: "calculus",
    course: "shared",
    title: "Calculus Source Logistics and Back Matter",
    summary:
      "calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. calculus syllabus and problem-...",
    order: 7,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000148",
      "00000003-0000-4000-8000-000000000149",
      "00000003-0000-4000-8000-000000000150",
      "00000003-0000-4000-8000-000000000151"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C0",
        note: "C0"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: true
  },
  {
    id: "00000002-0000-4000-8000-000000000008",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C1",
    strand: "calculus",
    course: "shared",
    title: "Sets, Inequalities and Functions",
    summary:
      "natural, integer, rational, real intervals and set notation; subset relation. classify numbers; use interval and set-builder notation. algebraic inequalities, sign charts, rational inequalities, and interval solutions.",
    order: 8,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000007"],
    subTopicIds: [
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
      "00000003-0000-4000-8000-000000000165",
      "00000003-0000-4000-8000-000000000166",
      "00000003-0000-4000-8000-000000000167",
      "00000003-0000-4000-8000-000000000168",
      "00000003-0000-4000-8000-000000000169",
      "00000003-0000-4000-8000-000000000170",
      "00000003-0000-4000-8000-000000000171",
      "00000003-0000-4000-8000-000000000172"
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
    id: "00000002-0000-4000-8000-000000000009",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C2",
    strand: "calculus",
    course: "shared",
    title: "Limits",
    summary:
      "limit as x tends to infinity; large-x behaviour. basic rules for limits at infinity. the pinching theorem at infinity.",
    order: 9,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000008"],
    subTopicIds: [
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
      "00000003-0000-4000-8000-000000000187",
      "00000003-0000-4000-8000-000000000188",
      "00000003-0000-4000-8000-000000000189",
      "00000003-0000-4000-8000-000000000190",
      "00000003-0000-4000-8000-000000000191",
      "00000003-0000-4000-8000-000000000192",
      "00000003-0000-4000-8000-000000000193",
      "00000003-0000-4000-8000-000000000194"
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
    id: "00000002-0000-4000-8000-000000000010",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C3",
    strand: "calculus",
    course: "shared",
    title: "Properties of Continuous Functions",
    summary:
      "sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. prove or classify continuity of combined functions. continuity on open, closed, and half-open intervals.",
    order: 10,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000009"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000195",
      "00000003-0000-4000-8000-000000000196",
      "00000003-0000-4000-8000-000000000197",
      "00000003-0000-4000-8000-000000000198",
      "00000003-0000-4000-8000-000000000199",
      "00000003-0000-4000-8000-000000000200",
      "00000003-0000-4000-8000-000000000201",
      "00000003-0000-4000-8000-000000000202",
      "00000003-0000-4000-8000-000000000203"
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
  {
    id: "00000002-0000-4000-8000-000000000012",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C5",
    strand: "calculus",
    course: "shared",
    title: "Mean Value Theorem and Applications",
    summary:
      "mean value theorem with continuity/differentiability hypotheses. verify hypotheses and find/interpret MVT points. Rolle-style auxiliary function proof.",
    order: 12,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000011"],
    subTopicIds: [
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
      "00000003-0000-4000-8000-000000000239",
      "00000003-0000-4000-8000-000000000240",
      "00000003-0000-4000-8000-000000000241",
      "00000003-0000-4000-8000-000000000242",
      "00000003-0000-4000-8000-000000000243",
      "00000003-0000-4000-8000-000000000244",
      "00000003-0000-4000-8000-000000000245",
      "00000003-0000-4000-8000-000000000246"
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
    id: "00000002-0000-4000-8000-000000000013",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C6",
    strand: "calculus",
    course: "shared",
    title: "Inverse Functions",
    summary:
      "undoing functions and graphical intuition for inverses. one-to-one/injective function and horizontal-line test. horizontal line test; monotone increasing or decreasing functions are one-to-one.",
    order: 13,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000012"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000247",
      "00000003-0000-4000-8000-000000000248",
      "00000003-0000-4000-8000-000000000249",
      "00000003-0000-4000-8000-000000000250",
      "00000003-0000-4000-8000-000000000251",
      "00000003-0000-4000-8000-000000000252",
      "00000003-0000-4000-8000-000000000253",
      "00000003-0000-4000-8000-000000000254",
      "00000003-0000-4000-8000-000000000255",
      "00000003-0000-4000-8000-000000000256",
      "00000003-0000-4000-8000-000000000257",
      "00000003-0000-4000-8000-000000000258",
      "00000003-0000-4000-8000-000000000259",
      "00000003-0000-4000-8000-000000000260"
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
  {
    id: "00000002-0000-4000-8000-000000000015",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C8",
    strand: "calculus",
    course: "shared",
    title: "Integration",
    summary:
      "area under a curve; partition; Riemann sum; Riemann integral; integrability. area of regions with curved boundaries. approximations of area using Riemann sums.",
    order: 15,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000014"],
    subTopicIds: [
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
      "00000003-0000-4000-8000-000000000303",
      "00000003-0000-4000-8000-000000000304",
      "00000003-0000-4000-8000-000000000305",
      "00000003-0000-4000-8000-000000000306",
      "00000003-0000-4000-8000-000000000307",
      "00000003-0000-4000-8000-000000000308",
      "00000003-0000-4000-8000-000000000309",
      "00000003-0000-4000-8000-000000000310"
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
    id: "00000002-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C9",
    strand: "calculus",
    course: "shared",
    title: "Logarithmic and Exponential Functions",
    summary:
      "power laws and logarithm laws as calculus prerequisites. natural logarithm via integral/area viewpoint where introduced; domain/range. natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links.",
    order: 16,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000015"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000311",
      "00000003-0000-4000-8000-000000000312",
      "00000003-0000-4000-8000-000000000313",
      "00000003-0000-4000-8000-000000000314",
      "00000003-0000-4000-8000-000000000315",
      "00000003-0000-4000-8000-000000000316",
      "00000003-0000-4000-8000-000000000317",
      "00000003-0000-4000-8000-000000000318",
      "00000003-0000-4000-8000-000000000319",
      "00000003-0000-4000-8000-000000000320",
      "00000003-0000-4000-8000-000000000321",
      "00000003-0000-4000-8000-000000000322",
      "00000003-0000-4000-8000-000000000323",
      "00000003-0000-4000-8000-000000000324",
      "00000003-0000-4000-8000-000000000325"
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
    id: "00000002-0000-4000-8000-000000000017",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C10",
    strand: "calculus",
    course: "shared",
    title: "Hyperbolic Functions",
    summary:
      "hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. basic cosh/sinh properties and graph behaviour. evaluate and graph sinh/cosh.",
    order: 17,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000016"],
    subTopicIds: [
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
      "00000003-0000-4000-8000-000000000336",
      "00000003-0000-4000-8000-000000000337",
      "00000003-0000-4000-8000-000000000338",
      "00000003-0000-4000-8000-000000000339",
      "00000003-0000-4000-8000-000000000340",
      "00000003-0000-4000-8000-000000000341",
      "00000003-0000-4000-8000-000000000342",
      "00000003-0000-4000-8000-000000000343"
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
    id: "00000002-0000-4000-8000-000000000018",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "R1",
    strand: "revision",
    course: "shared",
    title: "Prerequisite algebra and calculus revision",
    summary:
      "sketch regions, solve polynomial/rational/absolute inequalities. exact values, compound/double-angle formulae, amplitude/period, single-sine form. domain/range, graph sketching, split functions, tangent identity.",
    order: 18,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000344",
      "00000003-0000-4000-8000-000000000345",
      "00000003-0000-4000-8000-000000000346",
      "00000003-0000-4000-8000-000000000347",
      "00000003-0000-4000-8000-000000000348",
      "00000003-0000-4000-8000-000000000349",
      "00000003-0000-4000-8000-000000000350",
      "00000003-0000-4000-8000-000000000351",
      "00000003-0000-4000-8000-000000000352",
      "00000003-0000-4000-8000-000000000353",
      "00000003-0000-4000-8000-000000000354",
      "00000003-0000-4000-8000-000000000355",
      "00000003-0000-4000-8000-000000000356",
      "00000003-0000-4000-8000-000000000357"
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

export const fullCourseBossFightIndex: BossFightIndexEntry[] = [
  {
    id: "00000008-0000-4000-8000-000000000002",
    key: "a1-boss",
    topicId: "00000002-0000-4000-8000-000000000002",
    title: "A1 Boss Fight: Introduction to Vectors",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000003",
    key: "a2-boss",
    topicId: "00000002-0000-4000-8000-000000000003",
    title: "A2 Boss Fight: Vector Geometry",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000004",
    key: "a3-boss",
    topicId: "00000002-0000-4000-8000-000000000004",
    title: "A3 Boss Fight: Complex Numbers",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000005",
    key: "a4-boss",
    topicId: "00000002-0000-4000-8000-000000000005",
    title: "A4 Boss Fight: Linear Equations and Matrices",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000006",
    key: "a5-boss",
    topicId: "00000002-0000-4000-8000-000000000006",
    title: "A5 Boss Fight: Matrices",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000008",
    key: "c1-boss",
    topicId: "00000002-0000-4000-8000-000000000008",
    title: "C1 Boss Fight: Sets, Inequalities and Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000009",
    key: "c2-boss",
    topicId: "00000002-0000-4000-8000-000000000009",
    title: "C2 Boss Fight: Limits",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000010",
    key: "c3-boss",
    topicId: "00000002-0000-4000-8000-000000000010",
    title: "C3 Boss Fight: Properties of Continuous Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000011",
    key: "c4-boss",
    topicId: "00000002-0000-4000-8000-000000000011",
    title: "C4 Boss Fight: Differentiable Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000012",
    key: "c5-boss",
    topicId: "00000002-0000-4000-8000-000000000012",
    title: "C5 Boss Fight: Mean Value Theorem and Applications",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000013",
    key: "c6-boss",
    topicId: "00000002-0000-4000-8000-000000000013",
    title: "C6 Boss Fight: Inverse Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000014",
    key: "c7-boss",
    topicId: "00000002-0000-4000-8000-000000000014",
    title: "C7 Boss Fight: Curve Sketching",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000015",
    key: "c8-boss",
    topicId: "00000002-0000-4000-8000-000000000015",
    title: "C8 Boss Fight: Integration",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000016",
    key: "c9-boss",
    topicId: "00000002-0000-4000-8000-000000000016",
    title: "C9 Boss Fight: Logarithmic and Exponential Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000017",
    key: "c10-boss",
    topicId: "00000002-0000-4000-8000-000000000017",
    title: "C10 Boss Fight: Hyperbolic Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  },
  {
    id: "00000008-0000-4000-8000-000000000018",
    key: "r1-boss",
    topicId: "00000002-0000-4000-8000-000000000018",
    title: "R1 Boss Fight: Prerequisite algebra and calculus revision",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    questionCount: 10,
    timeLimitSeconds: 600,
    passingScorePercent: 70
  }
];
