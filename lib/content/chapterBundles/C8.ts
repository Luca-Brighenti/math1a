import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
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
  topic: {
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
  subLessons: [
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
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.1-D",
      title: "Definitions: area under a curve",
      order: 272,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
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
        "What this means:\nA Riemann sum is just digital sampling. The real world is a smooth, continuous analog curve. Your computer cannot read that curve directly. It can only read discrete digital chunks, which are the rectangles.\n\nA partition $P=\\{a_0,a_1,\\ldots,a_n\\}$, with $a_0=a$ and $a_n=b$, is your list of cut points. It chops $[a,b]$ into subintervals, one rectangle per chunk. On each chunk the lower sum reads the smallest height and the upper sum reads the largest height, so the true area is squeezed between a pessimistic and an optimistic estimate.\n\nTake more, narrower samples and the staircase of rectangles converges onto the smooth curve. A bounded function is Riemann integrable when one unique number $I$ stays trapped between every lower and upper sum:\n\n$$s_P(f)\\le I\\le S_P(f).$$\n\nThat trapped number is the definite area, written as the definite integral $\\int_a^b f(x)\\,dx$. In the Maple terminal you will not type the sum by hand for long. You sample once to see the idea, then hand the whole accumulation to the `int` command.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.1-T",
      title: "Subtopic: area of regions with curved boundaries",
      order: 273,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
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
        "What this means:\nFor a non-negative function on $[a,b]$, the definite integral is the area under the graph. The notes build this by approximating the curved region with rectangles, then tightening the approximation until the lower and upper estimates force a single area. In exam work, identify the interval, the height function, and whether the question wants geometric area or signed area.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.1-T",
      title: "Subtopic: approximations of area using Riemann sums",
      order: 274,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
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
        "What this means:\nA Riemann sum approximates area by rectangles. For equal-width rectangles on $[a,b]$, the width is $\\Delta x=(b-a)/n$. The sample point $x_k^*$ can be left, right, midpoint, or any point in the subinterval. Increasing $n$ usually improves the approximation, but the formal integral is defined by what happens as all subinterval widths shrink.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.1-T",
      title:
        "Subtopic: definition of area under the graph of a function and the Riemann integral",
      order: 275,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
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
        "What this means:\nThe upper sum is\n\n$$S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k,$$\n\nwhere $\\overline f_k$ is the supremum of $f$ on the $k$th subinterval. The lower sum uses $\\underline f_k$ instead. Integrability means all possible partitions agree on one trapped value. This definition is more robust than a picture because it works for functions that are not simply increasing or decreasing.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.1-C",
      title: "Worked examples: approximate area with rectangles",
      order: 276,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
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
        "What this means:\nFor $f(x)=x^2$ on $[0,1]$, the notes compute lower and upper sums using the partition $\\{0,1/n,2/n,\\ldots,1\\}$. The lower sum is\n\n$$\\frac13-\\frac{1}{2n}+\\frac{1}{6n^2},$$\n\nand the upper sum is\n\n$$\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}.$$\n\nBoth tend to $1/3$, so the integral equals $1/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.2-H",
      title:
        "Theorem: bounded piecewise continuous functions on a closed interval are Riemann integrable",
      order: 277,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ],
      lessonMarkdown:
        "What this means:\nHere is the permission slip for the whole chapter. The main theorem says every bounded piecewise continuous function on a closed interval is Riemann integrable.\n\nIn sampling terms, that means the digital staircase always converges. A few jumps or corners in the signal do not break the converter, as long as the function never spikes off to infinity on the interval.\n\nThis covers almost every function you meet in MATH1A: polynomials, trig functions, exponentials, and signals with finitely many clean jumps. So when you reach for `int` in the Maple terminal, this theorem is the quiet guarantee that the accumulation actually has a finite answer to find.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.2-C",
      title: "Worked examples: evaluate definite integrals as limits of Riemann sums",
      order: 278,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773",
        "00000007-0000-4000-8000-000000002774",
        "00000007-0000-4000-8000-000000002775"
      ],
      lessonMarkdown:
        "What this means:\nA definite integral can be evaluated as a limit of Riemann sums. The exam move is to identify $\\Delta x$, express the sample point in terms of $k$, substitute into $f$, and use known summation formulae. For $x^2$ on $[0,1]$, the limit recovers $1/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.3-D",
      title: "Definitions: signed area and orientation relative to the x-axis",
      order: 279,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ],
      lessonMarkdown:
        "What this means:\nArea in calculus is not just square footage. It is physical accumulation. If your integrand is a velocity and it dips below the $x$-axis, you are flying backward, eating away at the forward progress you already banked.\n\nSo a definite integral records signed area. A region above the $x$-axis is net forward travel and counts as positive. A region below the axis is net backward travel and counts as negative.\n\nIntegrating a velocity tracks where you end up, not how far you travelled: it records only your net displacement, so backward stretches cancel forward ones.\n\nTotal geometric distance is a different question. For that you ignore direction: integrate $|f(x)|$, or split the interval at every zero crossing and add the regions as positive areas. In the Maple terminal $\\texttt{int}(f(x),x=a..b)$ always returns the signed result, so if you actually want total distance you must wrap the integrand in `abs(...)` yourself.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.3-C",
      title:
        "Worked examples: compute net signed area and separate positive/negative contributions",
      order: 280,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ],
      lessonMarkdown:
        "What this means:\nWhen a graph crosses the $x$-axis, compute total area by splitting at the intercepts. The signed integral can be positive, negative, or zero even when the total area is large. The notes' quadratic example $f(x)=(x-2)(x-4)$ shows this distinction clearly: signed area keeps the below-axis part negative, while total area flips it positive.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.4-H",
      title: "Theorem/proposition family: basic properties of the Riemann integral",
      order: 281,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ],
      lessonMarkdown:
        "What this means:\nBefore you accumulate anything, tidy the wiring. These properties let you reshape an integral so the Maple `int` command has the cleanest possible job.\n\nLinearity is the splitter panel: it pulls constants out front and breaks a sum into separate accumulator channels. Interval additivity is the relay junction. Two legs of a flight that meet at $c$ add up to the whole trip:\n\n$$\\int_a^b f=\\int_a^c f+\\int_c^b f.$$\n\nComparison is the bracketing gauge. If one signal sits below another, $f\\le g$, then its accumulated total sits below too, $\\int_a^b f\\le\\int_a^b g$. And if the signal is boxed between a floor and a ceiling, $m\\le f\\le M$, the accumulated area is boxed between two simple rectangles:\n\n$$m(b-a)\\le\\int_a^b f\\le M(b-a).$$\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.4-C",
      title: "Worked examples: simplify integrals using properties",
      order: 282,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ],
      lessonMarkdown:
        "What this means:\nReversed limits change the sign of a definite integral, and equal limits give zero. These conventions make interval additivity work even when the splitting point lies outside or the limits are written in the reverse order. A common exam trap is losing the minus sign when swapping limits.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.5-H",
      title:
        "Theorem: first fundamental theorem of calculus for accumulation functions",
      order: 283,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ],
      lessonMarkdown:
        "What this means:\nThe Fundamental Theorem of Calculus is the master bridge. It proves the radar speed gun, the derivative, and the total-distance odometer, the integral, are perfect mechanical inverses.\n\nThe first half of that bridge looks at the odometer live. Let $f$ be continuous and run the accumulation function\n\n$$F(x)=\\int_a^x f(t)\\,dt.$$\n\nThis $F$ is the running odometer reading: total area banked from the start point $a$ up to the moving cursor $x$. The theorem says $F$ is differentiable and $F'(x)=f(x)$.\n\nRead that as plain mechanics. The instantaneous rate the odometer ticks over is exactly the speed on the gun right now. The letter $t$ inside the integral is just a dummy crank turning; the real driver of the derivative is the upper limit $x$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.5-C",
      title: "Worked examples: differentiate functions defined by integrals",
      order: 284,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833",
        "00000007-0000-4000-8000-000000002834",
        "00000007-0000-4000-8000-000000002835"
      ],
      lessonMarkdown:
        "What this means:\nWhen the upper limit is $g(x)$ rather than $x$, combine the first fundamental theorem with the chain rule. First view the integral as an accumulation function $F(g(x))$, where $F'(u)=f(u)$. Then differentiate to get $f(g(x))g'(x)$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.6-H",
      title: "Theorem: second fundamental theorem of calculus/evaluation theorem",
      order: 285,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ],
      lessonMarkdown:
        "What this means:\nThe second half of the bridge is the shortcut you will use constantly. It says you do not have to watch the odometer tick the whole way. You just read it at the start and at the end.\n\nThe second fundamental theorem, the evaluation theorem, says a definite integral of a continuous function is found with any antiderivative $F$:\n\n$$\\int_a^b f(t)\\,dt=F(b)-F(a).$$\n\nFind the master odometer formula $F$, photograph the dial at $b$, photograph it at $a$, subtract. Total distance, no live tracking needed.\n\nFor example, the total change of any quantity over an interval collapses to a single endpoint subtraction. In the Maple terminal the bounded form $\\texttt{int}(f(x),x=a..b)$ runs this whole evaluation for you and hands back a single number.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.6-H",
      title:
        "Corollary: integrating a derivative recovers f(x)-f(a), linking differentiation, integration...",
      order: 286,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ],
      lessonMarkdown:
        "What this means:\nA direct corollary of the second fundamental theorem is\n\n$$\\int_a^x f'(t)\\,dt=f(x)-f(a).$$\n\nIt says integration recovers net change. The constant $f(a)$ matters; antiderivatives are only determined up to a constant, while a definite integral fixes the constant through the lower limit.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.6-C",
      title: "Worked examples: evaluate definite integrals using antiderivatives",
      order: 287,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ],
      lessonMarkdown:
        "What this means:\nWhen evaluating a definite integral, write an antiderivative, substitute the upper limit, then subtract the lower-limit value. For signed area problems, do not automatically take absolute values. In the notes' quadratic example, $\\int_0^4(x-2)(x-4)\\,dx=16/3$, while total area requires splitting at $x=2$ and $x=4$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.7-D",
      title: "Definitions: indefinite integral and constant of integration",
      order: 288,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ],
      lessonMarkdown:
        "What this means:\nAn indefinite integral gives you the master blueprint for your displacement, but without a starting line you have no idea which launchpad you actually took off from.\n\nThat is what the $+C$ is. If $F'(x)=f(x)$, the indefinite integral is the whole family of antiderivatives:\n\n$$\\int f(x)\\,dx=F(x)+C.$$\n\nEvery member of that family has the identical velocity blueprint $f$. They differ only by a constant vertical shift, the launchpad altitude. The $+C$ is not decoration; it is the missing initial coordinate, and you only pin it down once a problem hands you an initial value.\n\nThe Maple command is $\\texttt{int}(f(x),x)$ with no range. Crucial terminal warning: Maple returns just $F(x)$ and silently drops the $+C$. The engine does not know your launchpad, so in any initial-value problem you must write the $+C$ back in by hand and solve for it.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.7-H",
      title: "Theorem/proposition family: linearity rules for indefinite integrals",
      order: 289,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ],
      lessonMarkdown:
        "What this means:\nIndefinite integrals are linear: constants can be pulled out and sums can be integrated term by term. After using linearity, apply the basic antiderivative table. The course table includes powers $x^r$ for $r\\ne-1$, $\\sin x$, $\\cos x$, exponentials, and the logarithmic form $\\int f'(x)/f(x)\\,dx=\\ln|f(x)|+C$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.7-C",
      title: "Worked examples: use basic antiderivative rules",
      order: 290,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
      ],
      lessonMarkdown:
        "What this means:\nThe notes' model computation is\n\n$$\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C.$$\n\nDifferentiate your answer to check it. This is especially useful for signs: the antiderivative of $\\sin x$ is $-\\cos x$, while the antiderivative of $\\cos x$ is $\\sin x$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.8-H",
      title: "Theorem/proposition family: substitution rule for indefinite integrals",
      order: 291,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ],
      lessonMarkdown:
        "What this means:\nSubstitution is the Chain Rule running in reverse. You are mathematically un-nesting a complex transmission gear system back into independent parts so you can read the load off easily.\n\nThe inner gear is $u=g(x)$. Its meshing teeth are $du=g'(x)\\,dx$. When you spot that exact $du$ already sitting in the integrand, you swap the whole nested mechanism out for a single clean `u` block:\n\n$$\\int f(g(x))g'(x)\\,dx\\;\\longrightarrow\\;\\int f(u)\\,du.$$\n\nFor a definite integral you must also re-gauge the dials. The old limits were $x$-readings, so convert them: the bounds become $g(a)$ and $g(b)$.\n\n$$\\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)}f(u)\\,du.$$\n\nWhen you type this into the Maple terminal, parenthesise the inner expression tightly, like `int(cos(x^2-3*x+4)*(2*x-3), x)`, so the engine groups the coupled terms before it integrates.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.8-C",
      title: "Worked examples: choose substitutions",
      order: 292,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
      ],
      lessonMarkdown:
        "What this means:\nFor a definite substitution, change limits immediately. In the notes' example\n\n$$\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx,$$\n\nuse $u=1+x^3$. The limits become $u=1$ and $u=9$, so the integral is $\\int_1^9u^{1/2}\\,du=52/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.9-H",
      title: "Theorem/formula family: integration by parts formula",
      order: 293,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923"
      ],
      lessonMarkdown:
        "What this means:\nIntegration by parts is for a product of two unrelated functions, like $xe^{2x}$. There is no inner function whose derivative also appears, so substitution does not help here.\n\nParts lets you untangle the coupled pair piece by piece. It comes straight from the product rule, written in differential notation:\n\n$$\\int u\\,dv=uv-\\int v\\,du.$$\n\nFor definite integrals you carry the endpoint term as well:\n\n$$\\int_a^b u(x)v'(x)\\,dx=[u(x)v(x)]_a^b-\\int_a^b v(x)u'(x)\\,dx.$$\n\nThe whole trick is the casting call. Pick $u$ to be the factor that gets simpler when differentiated, usually the polynomial, since repeated differentiation grinds it down toward a constant. Pick $dv$ to be the factor you can still integrate, usually the exponential or trig part. In the Maple terminal keep every coupled factor in its own parentheses, like `int(x*exp(2*x), x)`, so the engine never misreads the product.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.9-C",
      title: "Worked examples: choose u and dv",
      order: 294,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ],
      lessonMarkdown:
        "What this means:\nThe notes' first by-parts example is\n\n$$\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C.$$\n\nThe check is quick: differentiate the answer. The derivative of the first term creates both $e^{2x}/2$ and $xe^{2x}$; the derivative of the second term cancels the extra $e^{2x}/2$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.10-D",
      title:
        "Definitions: improper integral over infinite intervals and with infinite discontinuities",
      order: 295,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ],
      lessonMarkdown:
        "What this means:\nAn improper integral tests physical stability across an infinite time horizon. If a thruster fires forever but its output decays, does it burn an infinite amount of fuel, or does it permanently cap out at a safe, finite limit?\n\nYou cannot integrate all the way to infinity in one step, so you do it with a moving boundary. Put a finite wall at $R$, accumulate up to the wall, then push the wall outward and watch the total:\n\n$$\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx.$$\n\nA vertical blow-up inside the interval gets the same treatment: replace the bad point with a creeping one-sided limit instead.\n\nThe verdict is binary. If that limit settles on a finite real number, the integral converges and the system is stable. If it runs away to infinity, it diverges and the tank overflows. In the Maple terminal you do not move the wall yourself; you write the boundary literally as `int(f(x), x = a..infinity)`, using the exact strings `infinity` or `-infinity`.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.10-H",
      title: "Theorem/proposition family: convergence and divergence of p-integrals",
      order: 296,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ],
      lessonMarkdown:
        "What this means:\nThe standard comparison family is\n\n$$\\int_1^\\infty \\frac{1}{x^p}\\,dx.$$\n\nIt converges exactly when $p>1$ and diverges when $p\\le1$. This is a high-use result for comparison tests: match the long-run behaviour of the integrand to a power of $x$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.10-C",
      title: "Worked examples: determine convergence/divergence by limits",
      order: 297,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ],
      lessonMarkdown:
        "What this means:\nTo compute an improper integral directly, first integrate on a finite interval, then take the limiting endpoint. The notes use\n\n$$\\int_0^\\infty \\frac{1}{1+x^2}\\,dx=\\lim_{R\\to\\infty}\\tan^{-1}R=\\frac{\\pi}{2}.$$\n\nIf the limit is infinite or does not exist, the improper integral diverges.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.11-H",
      title: "Theorems: comparison and limit-comparison tests for improper integrals",
      order: 298,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973"
      ],
      lessonMarkdown:
        "What this means:\nSometimes you cannot compute the infinite-horizon integral directly, but you can still rule on stability by comparing it to a thruster you already understand.\n\nThe comparison test works on non-negative signals. If your signal sits underneath a known-stable one, $0\\le f(x)\\le g(x)$ and $\\int_a^\\infty g$ converges, then $f$ is trapped under a finite ceiling and must converge too. Flip it: if your signal sits above a known runaway one and $\\int_a^\\infty f$ diverges, then the bigger $g$ overflows as well.\n\nLimit comparison is the cleaner tool when the inequality is fiddly. If the ratio $f/g$ tends to a finite non-zero number $L$, the two thrusters decay at the same rate, so they share the same fate: both converge or both diverge.\n\nIn short: match an awkward integrand against a simple reference whose convergence you already know, and let the reference settle the question.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.11-C",
      title: "Worked examples: prove convergence/divergence using comparison",
      order: 299,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
      ],
      lessonMarkdown:
        "What this means:\nFor rational functions or roots of polynomials, limit comparison often avoids awkward inequality work. Choose $g$ from the dominant term. If\n\n$$\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L$$\n\nwith $0<L<\\infty$, then $f$ and $g$ have the same convergence behaviour. This is why $1/\\sqrt{1+x+x^2}$ behaves like $1/x$ and diverges.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.12-A",
      title:
        "Application: functions defined by variable-limit integrals and their derivatives/properties",
      order: 300,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ],
      lessonMarkdown:
        "What this means:\nSome functions have no tidy formula at all. They are defined purely as accumulators: the function value is whatever the odometer reads after integrating something up to $x$.\n\nIf $f$ is continuous, then $F(x)=\\int_a^x f(t)\\,dt$ is a perfectly legitimate function even when you cannot write $F$ in closed form. You still have full diagnostic access. FTC I gives you its derivative on demand, Riemann sums give you numeric values, symmetry tells you its shape, and improper integrals tell you what it does at infinity.\n\nThe headline example is the sine integral, built from $f(t)=\\sin t/t$ for $t\\ne0$, patched with $f(0)=1$ to keep the signal continuous. In the Maple terminal you study this kind of accumulator by handing the whole defining integral straight to `int`, then probing it with `evalf` for decimal readouts.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.12-C",
      title: "Worked examples: analyze accumulation functions",
      order: 301,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ],
      lessonMarkdown:
        "What this means:\nFor an integral-defined function with a non-linear upper limit, use FTC I and the chain rule. In the notes, if $G(x)=\\int_0^{x^2}f(t)\\,dt$, then\n\n$$G'(x)=2xf(x^2).$$\n\nFor the sine-integral integrand, this becomes $2\\sin(x^2)/x$ when $x\\ne0$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.13-A",
      title:
        "Application: Maple definite/indefinite integration and plotting integral functions",
      order: 302,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013"
      ],
      lessonMarkdown:
        "What this means:\nReal accumulation systems are too complex for pen and paper. You command the terminal instead. This is your master accumulation console, and three syntax habits make it run cleanly.\n\nFirst, an indefinite integral, the blueprint with no launchpad: $\\texttt{int}(f(x),x)$. Remember Maple drops the $+C$, so add it back yourself for initial-value work. Second, a definite integral, an exact bounded accumulation: include the range as $\\texttt{int}(f(x),x=a..b)$. Third, an infinite time-horizon: write the boundary with the literal string `infinity`, as in $\\texttt{int}(f(x),x=a..infinity)$.\n\nIf the engine returns an integral unevaluated, wrap it in $\\texttt{evalf}$ to force a decimal readout. In this app the Maple-style sandbox is local and math.js-backed, so the syntax is taught as course notation, not as an external program you must install.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      code: "C8.P-Q",
      title:
        "Practice categories: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substi...",
      order: 303,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023"
      ],
      lessonMarkdown:
        "What this means:\nThis is the full accumulation terminal, every C8 system wired into one console. The problem set mixes Riemann sums, signed area, integral properties, FTC I and II, indefinite integrals, substitution, integration by parts, improper integrals, comparison tests, integral-defined functions, and Maple notation.\n\nThe exam habit is to classify before you calculate. Ask first what the problem wants: an area, an exact value, a derivative of an accumulator, an antiderivative blueprint, or a convergence verdict. That single question tells you which instrument to reach for.\n\nThen run the console cleanly: evaluate definite bounds with $\\texttt{int}(f(x),x=a..b)$, test infinite time-horizons with the `infinity` string instead of crashing, and manually restore your $+C$ launch condition on every indefinite-integral and initial-value problem.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      inventoryCode: "C8.1-D",
      kind: "definition",
      title: "C8.1 Riemann Integral Definitions",
      bodyMarkdown:
        "What this means:\nA Riemann sum is just digital sampling. The real world is a smooth, continuous analog curve. Your computer cannot read that curve directly. It can only read discrete digital chunks, which are the rectangles.\n\nA partition $P=\\{a_0,a_1,\\ldots,a_n\\}$, with $a_0=a$ and $a_n=b$, is your list of cut points. It chops $[a,b]$ into subintervals, one rectangle per chunk. On each chunk the lower sum reads the smallest height and the upper sum reads the largest height, so the true area is squeezed between a pessimistic and an optimistic estimate.\n\nTake more, narrower samples and the staircase of rectangles converges onto the smooth curve. A bounded function is Riemann integrable when one unique number $I$ stays trapped between every lower and upper sum:\n\n$$s_P(f)\\le I\\le S_P(f).$$\n\nThat trapped number is the definite area, written as the definite integral $\\int_a^b f(x)\\,dx$. In the Maple terminal you will not type the sum by hand for long. You sample once to see the idea, then hand the whole accumulation to the `int` command.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine measuring the area under a smooth curve by tiling it with thin rectangles, like turning a smooth hill into a staircase. On each strip you can pick the shortest height (an underestimate, the lower sum) or the tallest height (an overestimate, the upper sum), so the true area is trapped in between: $$s_P(f)\\le I\\le S_P(f).$$ As you use thinner and thinner rectangles, the under- and over-estimates close in on one single number — and if exactly one number gets squeezed by every choice, that number $I$ is the integral $\\int_a^b f(x)\\,dx$. For example, under $y=x^2$ from $0$ to $1$, the two estimates squeeze toward $\\tfrac{1}{3}$.\n\nWhy this matters:\nThis is the rigorous meaning of 'area under a curve,' and it's the foundation that makes the definite integral a precise, trustworthy number rather than a rough guess.",
      bodyLatex: "s_P(f)\\le I\\le S_P(f),\\qquad \\int_a^b f(x)\\,dx=I",
      visualDirective:
        "Slide the sampling-resolution throttle forward. Watch the jagged, low-resolution block estimation physically subdivide and smooth out until it perfectly matches the aerodynamic hull profile of the exact curve. Note the upper-sum and lower-sum readouts closing in on a single trapped value.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-riemann",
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
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      inventoryCode: "C8.1-T",
      kind: "application",
      title: "C8.1 Area With Curved Boundaries",
      bodyMarkdown:
        "What this means:\nFor a non-negative function on $[a,b]$, the definite integral is the area under the graph. The notes build this by approximating the curved region with rectangles, then tightening the approximation until the lower and upper estimates force a single area. In exam work, identify the interval, the height function, and whether the question wants geometric area or signed area.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine measuring the area under a smooth curve by tiling it with thin rectangles, like turning a smooth hill into a staircase. On each strip you can pick the shortest height (an underestimate, the lower sum) or the tallest height (an overestimate, the upper sum), so the true area is trapped in between: $$s_P(f)\\le I\\le S_P(f).$$ As you use thinner and thinner rectangles, the under- and over-estimates close in on one single number — and if exactly one number gets squeezed by every choice, that number $I$ is the integral $\\int_a^b f(x)\\,dx$. For example, under $y=x^2$ from $0$ to $1$, the two estimates squeeze toward $\\tfrac{1}{3}$.\n\nWhy this matters:\nThis is the rigorous meaning of 'area under a curve,' and it's the foundation that makes the definite integral a precise, trustworthy number rather than a rough guess.",
      bodyLatex: "A=\\int_a^b f(x)\\,dx",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-riemann",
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
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      inventoryCode: "C8.1-T",
      kind: "computation",
      title: "C8.1 Riemann Sum Approximation",
      bodyMarkdown:
        "What this means:\nA Riemann sum approximates area by rectangles. For equal-width rectangles on $[a,b]$, the width is $\\Delta x=(b-a)/n$. The sample point $x_k^*$ can be left, right, midpoint, or any point in the subinterval. Increasing $n$ usually improves the approximation, but the formal integral is defined by what happens as all subinterval widths shrink.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine measuring the area under a smooth curve by tiling it with thin rectangles, like turning a smooth hill into a staircase. On each strip you can pick the shortest height (an underestimate, the lower sum) or the tallest height (an overestimate, the upper sum), so the true area is trapped in between: $$s_P(f)\\le I\\le S_P(f).$$ As you use thinner and thinner rectangles, the under- and over-estimates close in on one single number — and if exactly one number gets squeezed by every choice, that number $I$ is the integral $\\int_a^b f(x)\\,dx$. For example, under $y=x^2$ from $0$ to $1$, the two estimates squeeze toward $\\tfrac{1}{3}$.\n\nWhy this matters:\nThis is the rigorous meaning of 'area under a curve,' and it's the foundation that makes the definite integral a precise, trustworthy number rather than a rough guess.",
      bodyLatex: "\\Delta x=\\frac{b-a}{n},\\qquad \\sum_{k=1}^n f(x_k^*)\\Delta x",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-riemann",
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
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      inventoryCode: "C8.1-T",
      kind: "definition",
      title: "C8.1 Integral Definition From Upper and Lower Sums",
      bodyMarkdown:
        "What this means:\nThe upper sum is\n\n$$S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k,$$\n\nwhere $\\overline f_k$ is the supremum of $f$ on the $k$th subinterval. The lower sum uses $\\underline f_k$ instead. Integrability means all possible partitions agree on one trapped value. This definition is more robust than a picture because it works for functions that are not simply increasing or decreasing.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine measuring the area under a smooth curve by tiling it with thin rectangles, like turning a smooth hill into a staircase. On each strip you can pick the shortest height (an underestimate, the lower sum) or the tallest height (an overestimate, the upper sum), so the true area is trapped in between: $$s_P(f)\\le I\\le S_P(f).$$ As you use thinner and thinner rectangles, the under- and over-estimates close in on one single number — and if exactly one number gets squeezed by every choice, that number $I$ is the integral $\\int_a^b f(x)\\,dx$. For example, under $y=x^2$ from $0$ to $1$, the two estimates squeeze toward $\\tfrac{1}{3}$.\n\nWhy this matters:\nThis is the rigorous meaning of 'area under a curve,' and it's the foundation that makes the definite integral a precise, trustworthy number rather than a rough guess.",
      bodyLatex: "S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-riemann",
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
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      inventoryCode: "C8.1-C",
      kind: "computation",
      title: "C8.1 Worked Rectangle Estimates",
      bodyMarkdown:
        "What this means:\nFor $f(x)=x^2$ on $[0,1]$, the notes compute lower and upper sums using the partition $\\{0,1/n,2/n,\\ldots,1\\}$. The lower sum is\n\n$$\\frac13-\\frac{1}{2n}+\\frac{1}{6n^2},$$\n\nand the upper sum is\n\n$$\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}.$$\n\nBoth tend to $1/3$, so the integral equals $1/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine measuring the area under a smooth curve by tiling it with thin rectangles, like turning a smooth hill into a staircase. On each strip you can pick the shortest height (an underestimate, the lower sum) or the tallest height (an overestimate, the upper sum), so the true area is trapped in between: $$s_P(f)\\le I\\le S_P(f).$$ As you use thinner and thinner rectangles, the under- and over-estimates close in on one single number — and if exactly one number gets squeezed by every choice, that number $I$ is the integral $\\int_a^b f(x)\\,dx$. For example, under $y=x^2$ from $0$ to $1$, the two estimates squeeze toward $\\tfrac{1}{3}$.\n\nWhy this matters:\nThis is the rigorous meaning of 'area under a curve,' and it's the foundation that makes the definite integral a precise, trustworthy number rather than a rough guess.",
      bodyLatex:
        "\\frac13-\\frac{1}{2n}+\\frac{1}{6n^2}\\le A\\le \\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-riemann",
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
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      inventoryCode: "C8.2-H",
      kind: "theorem",
      title: "C8.2 Piecewise Continuous Functions Are Integrable",
      bodyMarkdown:
        "What this means:\nHere is the permission slip for the whole chapter. The main theorem says every bounded piecewise continuous function on a closed interval is Riemann integrable.\n\nIn sampling terms, that means the digital staircase always converges. A few jumps or corners in the signal do not break the converter, as long as the function never spikes off to infinity on the interval.\n\nThis covers almost every function you meet in MATH1A: polynomials, trig functions, exponentials, and signals with finitely many clean jumps. So when you reach for `int` in the Maple terminal, this theorem is the quiet guarantee that the accumulation actually has a finite answer to find.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is the green light that says your area-by-rectangles trick is actually allowed to work. Picture a sound recorder turning a song into tiny digital samples: as long as the song doesn't suddenly scream to infinite loudness, more samples always lock onto the true sound. The rule here says any function that stays bounded (no infinite spikes) and is smooth except for a few clean jumps or corners on a closed interval $[a,b]$ is integrable. So the rectangle estimates are guaranteed to settle on one exact number.\n\nWhy this matters:\nIt means almost every function you meet — polynomials, sines, exponentials, signals with a few jumps — definitely has a well-defined area, so you can integrate them without worrying.",
      bodyLatex:
        "f\\text{ bounded and piecewise continuous on }[a,b]\\Rightarrow f\\text{ is integrable}",
      visualDirective:
        "Toggle a jump discontinuity into the otherwise smooth curve. Slide the sampling-resolution throttle forward and confirm the block estimation still converges to a single finite area despite the break in the signal.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-darboux",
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
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      inventoryCode: "C8.2-C",
      kind: "computation",
      title: "C8.2 Integrals From Riemann Sum Limits",
      bodyMarkdown:
        "What this means:\nA definite integral can be evaluated as a limit of Riemann sums. The exam move is to identify $\\Delta x$, express the sample point in terms of $k$, substitute into $f$, and use known summation formulae. For $x^2$ on $[0,1]$, the limit recovers $1/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is the green light that says your area-by-rectangles trick is actually allowed to work. Picture a sound recorder turning a song into tiny digital samples: as long as the song doesn't suddenly scream to infinite loudness, more samples always lock onto the true sound. The rule here says any function that stays bounded (no infinite spikes) and is smooth except for a few clean jumps or corners on a closed interval $[a,b]$ is integrable. So the rectangle estimates are guaranteed to settle on one exact number.\n\nWhy this matters:\nIt means almost every function you meet — polynomials, sines, exponentials, signals with a few jumps — definitely has a well-defined area, so you can integrate them without worrying.",
      bodyLatex:
        "\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{k=1}^n f(x_k^*)\\Delta x",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-darboux",
      questionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773",
        "00000007-0000-4000-8000-000000002774",
        "00000007-0000-4000-8000-000000002775"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      inventoryCode: "C8.3-D",
      kind: "definition",
      title: "C8.3 Signed Area",
      bodyMarkdown:
        "What this means:\nArea in calculus is not just square footage. It is physical accumulation. If your integrand is a velocity and it dips below the $x$-axis, you are flying backward, eating away at the forward progress you already banked.\n\nSo a definite integral records signed area. A region above the $x$-axis is net forward travel and counts as positive. A region below the axis is net backward travel and counts as negative.\n\nIntegrating a velocity tracks where you end up, not how far you travelled: it records only your net displacement, so backward stretches cancel forward ones.\n\nTotal geometric distance is a different question. For that you ignore direction: integrate $|f(x)|$, or split the interval at every zero crossing and add the regions as positive areas. In the Maple terminal $\\texttt{int}(f(x),x=a..b)$ always returns the signed result, so if you actually want total distance you must wrap the integrand in `abs(...)` yourself.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a car's speed, but where going in reverse counts as a negative speed. A definite integral doesn't just measure 'square footage' under the curve; it adds area above the $x$-axis as positive and subtracts area below it. So $\\int_a^b f(x)\\,dx$ is net travel, not total distance. For example $\\int_{-1}^{1} x\\,dx = 0$: the backward part exactly cancels the forward part. If you truly want the total distance covered, integrate $|f(x)|$ instead, or split at each axis crossing and add every piece as positive.\n\nWhy this matters:\nSigned area is exactly what you need to track net displacement, net charge, or net profit, where overshoots and undershoots should cancel.",
      bodyLatex:
        "\\int_a^b f(x)\\,dx=\\text{area above the axis}-\\text{area below the axis}",
      visualDirective:
        "Watch the net-accumulator gauge on the HUD. Notice how it climbs steadily while the curve is positive, but instantly starts draining the moment the trajectory drops below the zero-line. Toggle the absolute-value switch to see the gauge stop draining and only ever climb.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-signed-area",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      inventoryCode: "C8.3-C",
      kind: "computation",
      title: "C8.3 Net Versus Total Area",
      bodyMarkdown:
        "What this means:\nWhen a graph crosses the $x$-axis, compute total area by splitting at the intercepts. The signed integral can be positive, negative, or zero even when the total area is large. The notes' quadratic example $f(x)=(x-2)(x-4)$ shows this distinction clearly: signed area keeps the below-axis part negative, while total area flips it positive.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a car's speed, but where going in reverse counts as a negative speed. A definite integral doesn't just measure 'square footage' under the curve; it adds area above the $x$-axis as positive and subtracts area below it. So $\\int_a^b f(x)\\,dx$ is net travel, not total distance. For example $\\int_{-1}^{1} x\\,dx = 0$: the backward part exactly cancels the forward part. If you truly want the total distance covered, integrate $|f(x)|$ instead, or split at each axis crossing and add every piece as positive.\n\nWhy this matters:\nSigned area is exactly what you need to track net displacement, net charge, or net profit, where overshoots and undershoots should cancel.",
      bodyLatex: "\\text{total area}=\\int_a^b |f(x)|\\,dx",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-signed-area",
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      inventoryCode: "C8.4-H",
      kind: "theorem",
      title: "C8.4 Basic Properties Of The Definite Integral",
      bodyMarkdown:
        "What this means:\nBefore you accumulate anything, tidy the wiring. These properties let you reshape an integral so the Maple `int` command has the cleanest possible job.\n\nLinearity is the splitter panel: it pulls constants out front and breaks a sum into separate accumulator channels. Interval additivity is the relay junction. Two legs of a flight that meet at $c$ add up to the whole trip:\n\n$$\\int_a^b f=\\int_a^c f+\\int_c^b f.$$\n\nComparison is the bracketing gauge. If one signal sits below another, $f\\le g$, then its accumulated total sits below too, $\\int_a^b f\\le\\int_a^b g$. And if the signal is boxed between a floor and a ceiling, $m\\le f\\le M$, the accumulated area is boxed between two simple rectangles:\n\n$$m(b-a)\\le\\int_a^b f\\le M(b-a).$$\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThese are the plumbing rules that let you tidy an integral before computing it, like rearranging a circuit so it's easier to read. Linearity lets you pull constants out front and split a sum into separate pieces: $\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g$. Interval additivity says two back-to-back trips join into one: $\\int_a^b f=\\int_a^c f+\\int_c^b f$. And comparison says a smaller curve has a smaller total area.\n\nWhy this matters:\nThese rules let you break a scary integral into bite-sized known pieces and quickly bound an answer without computing it exactly.",
      bodyLatex: "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g",
      visualDirective:
        "Drag the split-point marker $c$ along the interval. Watch the single area panel cleave into two sub-panels whose accumulator readouts always sum back to the original total, no matter where $c$ lands.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-additivity",
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      inventoryCode: "C8.4-C",
      kind: "computation",
      title: "C8.4 Simplifying With Integral Properties",
      bodyMarkdown:
        "What this means:\nReversed limits change the sign of a definite integral, and equal limits give zero. These conventions make interval additivity work even when the splitting point lies outside or the limits are written in the reverse order. A common exam trap is losing the minus sign when swapping limits.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThese are the plumbing rules that let you tidy an integral before computing it, like rearranging a circuit so it's easier to read. Linearity lets you pull constants out front and split a sum into separate pieces: $\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g$. Interval additivity says two back-to-back trips join into one: $\\int_a^b f=\\int_a^c f+\\int_c^b f$. And comparison says a smaller curve has a smaller total area.\n\nWhy this matters:\nThese rules let you break a scary integral into bite-sized known pieces and quickly bound an answer without computing it exactly.",
      bodyLatex: "\\int_b^a f(x)\\,dx=-\\int_a^b f(x)\\,dx",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-additivity",
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      inventoryCode: "C8.5-H",
      kind: "theorem",
      title: "C8.5 First Fundamental Theorem Of Calculus",
      bodyMarkdown:
        "What this means:\nThe Fundamental Theorem of Calculus is the master bridge. It proves the radar speed gun, the derivative, and the total-distance odometer, the integral, are perfect mechanical inverses.\n\nThe first half of that bridge looks at the odometer live. Let $f$ be continuous and run the accumulation function\n\n$$F(x)=\\int_a^x f(t)\\,dt.$$\n\nThis $F$ is the running odometer reading: total area banked from the start point $a$ up to the moving cursor $x$. The theorem says $F$ is differentiable and $F'(x)=f(x)$.\n\nRead that as plain mechanics. The instantaneous rate the odometer ticks over is exactly the speed on the gun right now. The letter $t$ inside the integral is just a dummy crank turning; the real driver of the derivative is the upper limit $x$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a car odometer that adds up distance live as you drive. Define $F(x)=\\int_a^x f(t)\\,dt$ — the area piled up from the start $a$ to a moving point $x$. The theorem says the rate this running total grows at any instant is just the height of the curve right there: $F'(x)=f(x)$. In other words, differentiating undoes integrating. The $t$ inside is only a placeholder; the upper limit $x$ is what's really moving.\n\nWhy this matters:\nThis is the bridge proving derivatives and integrals are opposite operations, which is what makes the shortcut for computing integrals possible.",
      bodyLatex: "F(x)=\\int_a^x f(t)\\,dt\\quad\\Rightarrow\\quad F'(x)=f(x)",
      visualDirective:
        "Toggle the FTC switch to link the upper derivative radar to the lower integral odometer. Watch how accelerating the speed on the top graph instantly fills the total-distance tank on the bottom graph in real-time. Drag the cursor $x$ and confirm the odometer's slope matches the radar reading exactly.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-ftc1",
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      inventoryCode: "C8.5-C",
      kind: "computation",
      title: "C8.5 Differentiating Integral Functions",
      bodyMarkdown:
        "What this means:\nWhen the upper limit is $g(x)$ rather than $x$, combine the first fundamental theorem with the chain rule. First view the integral as an accumulation function $F(g(x))$, where $F'(u)=f(u)$. Then differentiate to get $f(g(x))g'(x)$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a car odometer that adds up distance live as you drive. Define $F(x)=\\int_a^x f(t)\\,dt$ — the area piled up from the start $a$ to a moving point $x$. The theorem says the rate this running total grows at any instant is just the height of the curve right there: $F'(x)=f(x)$. In other words, differentiating undoes integrating. The $t$ inside is only a placeholder; the upper limit $x$ is what's really moving.\n\nWhy this matters:\nThis is the bridge proving derivatives and integrals are opposite operations, which is what makes the shortcut for computing integrals possible.",
      bodyLatex: "\\frac{d}{dx}\\int_a^{g(x)} f(t)\\,dt=f(g(x))g'(x)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-ftc1",
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833",
        "00000007-0000-4000-8000-000000002834",
        "00000007-0000-4000-8000-000000002835"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      inventoryCode: "C8.6-H",
      kind: "theorem",
      title: "C8.6 Second Fundamental Theorem Of Calculus",
      bodyMarkdown:
        "What this means:\nThe second half of the bridge is the shortcut you will use constantly. It says you do not have to watch the odometer tick the whole way. You just read it at the start and at the end.\n\nThe second fundamental theorem, the evaluation theorem, says a definite integral of a continuous function is found with any antiderivative $F$:\n\n$$\\int_a^b f(t)\\,dt=F(b)-F(a).$$\n\nFind the master odometer formula $F$, photograph the dial at $b$, photograph it at $a$, subtract. Total distance, no live tracking needed.\n\nFor example, the total change of any quantity over an interval collapses to a single endpoint subtraction. In the Maple terminal the bounded form $\\texttt{int}(f(x),x=a..b)$ runs this whole evaluation for you and hands back a single number.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nInstead of watching an odometer tick the whole journey, you just read the dial at the end and subtract the dial at the start. This is the practical shortcut: to compute a definite integral, find any antiderivative $F$ (a function with $F'=f$), then $$\\int_a^b f(t)\\,dt=F(b)-F(a).$$ For instance $\\int_1^3 2x\\,dx = 3^2-1^2 = 8$, since $x^2$ is an antiderivative of $2x$. No rectangles, no limits — one subtraction.\n\nWhy this matters:\nThis turns integration from a painful summation into a quick lookup, and it's the method you'll actually use for nearly every integral from here on.",
      bodyLatex: "\\int_a^b f(t)\\,dt=F(b)-F(a)\\quad\\text{where }F'=f",
      visualDirective:
        "Place the two endpoint markers $a$ and $b$ on the curve. Watch the system snapshot the odometer value at each marker and display $F(b)-F(a)$ as the shaded accumulated area, with no intermediate sampling drawn.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-ftc2",
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      inventoryCode: "C8.6-H",
      kind: "theorem",
      title: "C8.6 Integrating A Derivative",
      bodyMarkdown:
        "What this means:\nA direct corollary of the second fundamental theorem is\n\n$$\\int_a^x f'(t)\\,dt=f(x)-f(a).$$\n\nIt says integration recovers net change. The constant $f(a)$ matters; antiderivatives are only determined up to a constant, while a definite integral fixes the constant through the lower limit.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nInstead of watching an odometer tick the whole journey, you just read the dial at the end and subtract the dial at the start. This is the practical shortcut: to compute a definite integral, find any antiderivative $F$ (a function with $F'=f$), then $$\\int_a^b f(t)\\,dt=F(b)-F(a).$$ For instance $\\int_1^3 2x\\,dx = 3^2-1^2 = 8$, since $x^2$ is an antiderivative of $2x$. No rectangles, no limits — one subtraction.\n\nWhy this matters:\nThis turns integration from a painful summation into a quick lookup, and it's the method you'll actually use for nearly every integral from here on.",
      bodyLatex: "\\int_a^x f'(t)\\,dt=f(x)-f(a)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-ftc2",
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      inventoryCode: "C8.6-C",
      kind: "computation",
      title: "C8.6 Definite Integral Worked Examples",
      bodyMarkdown:
        "What this means:\nWhen evaluating a definite integral, write an antiderivative, substitute the upper limit, then subtract the lower-limit value. For signed area problems, do not automatically take absolute values. In the notes' quadratic example, $\\int_0^4(x-2)(x-4)\\,dx=16/3$, while total area requires splitting at $x=2$ and $x=4$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nInstead of watching an odometer tick the whole journey, you just read the dial at the end and subtract the dial at the start. This is the practical shortcut: to compute a definite integral, find any antiderivative $F$ (a function with $F'=f$), then $$\\int_a^b f(t)\\,dt=F(b)-F(a).$$ For instance $\\int_1^3 2x\\,dx = 3^2-1^2 = 8$, since $x^2$ is an antiderivative of $2x$. No rectangles, no limits — one subtraction.\n\nWhy this matters:\nThis turns integration from a painful summation into a quick lookup, and it's the method you'll actually use for nearly every integral from here on.",
      bodyLatex: "\\int_0^4 (x-2)(x-4)\\,dx=\\frac{16}{3}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-ftc2",
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      inventoryCode: "C8.7-D",
      kind: "definition",
      title: "C8.7 Indefinite Integrals",
      bodyMarkdown:
        "What this means:\nAn indefinite integral gives you the master blueprint for your displacement, but without a starting line you have no idea which launchpad you actually took off from.\n\nThat is what the $+C$ is. If $F'(x)=f(x)$, the indefinite integral is the whole family of antiderivatives:\n\n$$\\int f(x)\\,dx=F(x)+C.$$\n\nEvery member of that family has the identical velocity blueprint $f$. They differ only by a constant vertical shift, the launchpad altitude. The $+C$ is not decoration; it is the missing initial coordinate, and you only pin it down once a problem hands you an initial value.\n\nThe Maple command is $\\texttt{int}(f(x),x)$ with no range. Crucial terminal warning: Maple returns just $F(x)$ and silently drops the $+C$. The engine does not know your launchpad, so in any initial-value problem you must write the $+C$ back in by hand and solve for it.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nAn indefinite integral gives the shape of the answer but not its exact height off the ground. If $F'(x)=f(x)$, then $$\\int f(x)\\,dx=F(x)+C.$$ Every function in this family has the identical slope everywhere; they're just the same curve slid up or down by the constant $C$. Think of a stack of identical hills at different altitudes — same shape, different starting height. You can only pin down $C$ once a problem tells you one known point.\n\nWhy this matters:\nThe $+C$ is the missing starting value, so remembering it is essential whenever a problem gives an initial condition (like a starting position or temperature).",
      bodyLatex: "\\int f(x)\\,dx=F(x)+C",
      visualDirective:
        "Drag the constant-$C$ slider. Watch the entire stack of antiderivative curves glide vertically as one rigid family, every curve keeping the exact same slope profile at every $x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-indefinite",
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      inventoryCode: "C8.7-H",
      kind: "theorem",
      title: "C8.7 Linearity Of Indefinite Integrals",
      bodyMarkdown:
        "What this means:\nIndefinite integrals are linear: constants can be pulled out and sums can be integrated term by term. After using linearity, apply the basic antiderivative table. The course table includes powers $x^r$ for $r\\ne-1$, $\\sin x$, $\\cos x$, exponentials, and the logarithmic form $\\int f'(x)/f(x)\\,dx=\\ln|f(x)|+C$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nAn indefinite integral gives the shape of the answer but not its exact height off the ground. If $F'(x)=f(x)$, then $$\\int f(x)\\,dx=F(x)+C.$$ Every function in this family has the identical slope everywhere; they're just the same curve slid up or down by the constant $C$. Think of a stack of identical hills at different altitudes — same shape, different starting height. You can only pin down $C$ once a problem tells you one known point.\n\nWhy this matters:\nThe $+C$ is the missing starting value, so remembering it is essential whenever a problem gives an initial condition (like a starting position or temperature).",
      bodyLatex:
        "\\int(\\alpha f+\\beta g)\\,dx=\\alpha\\int f\\,dx+\\beta\\int g\\,dx",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-indefinite",
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      inventoryCode: "C8.7-C",
      kind: "computation",
      title: "C8.7 Basic Antiderivative Rules",
      bodyMarkdown:
        "What this means:\nThe notes' model computation is\n\n$$\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C.$$\n\nDifferentiate your answer to check it. This is especially useful for signs: the antiderivative of $\\sin x$ is $-\\cos x$, while the antiderivative of $\\cos x$ is $\\sin x$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nAn indefinite integral gives the shape of the answer but not its exact height off the ground. If $F'(x)=f(x)$, then $$\\int f(x)\\,dx=F(x)+C.$$ Every function in this family has the identical slope everywhere; they're just the same curve slid up or down by the constant $C$. Think of a stack of identical hills at different altitudes — same shape, different starting height. You can only pin down $C$ once a problem tells you one known point.\n\nWhy this matters:\nThe $+C$ is the missing starting value, so remembering it is essential whenever a problem gives an initial condition (like a starting position or temperature).",
      bodyLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-indefinite",
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      inventoryCode: "C8.8-H",
      kind: "theorem",
      title: "C8.8 Substitution And Change Of Variables",
      bodyMarkdown:
        "What this means:\nSubstitution is the Chain Rule running in reverse. You are mathematically un-nesting a complex transmission gear system back into independent parts so you can read the load off easily.\n\nThe inner gear is $u=g(x)$. Its meshing teeth are $du=g'(x)\\,dx$. When you spot that exact $du$ already sitting in the integrand, you swap the whole nested mechanism out for a single clean `u` block:\n\n$$\\int f(g(x))g'(x)\\,dx\\;\\longrightarrow\\;\\int f(u)\\,du.$$\n\nFor a definite integral you must also re-gauge the dials. The old limits were $x$-readings, so convert them: the bounds become $g(a)$ and $g(b)$.\n\n$$\\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)}f(u)\\,du.$$\n\nWhen you type this into the Maple terminal, parenthesise the inner expression tightly, like `int(cos(x^2-3*x+4)*(2*x-3), x)`, so the engine groups the coupled terms before it integrates.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nSubstitution is the chain rule run backwards: it un-nests a complicated function into a simpler one. You rename the inner part $u=g(x)$, and since $du=g'(x)\\,dx$, you swap the whole messy chunk for a clean $u$: $$\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.$$ The trick is spotting that the derivative of the inner part is already sitting in the integrand. For a definite integral, re-label the limits too — they become $g(a)$ and $g(b)$. For example $\\int \\cos(x^2-3x+4)(2x-3)\\,dx=\\sin(x^2-3x+4)+C$, because $2x-3$ is exactly the derivative of $x^2-3x+4$.\n\nWhy this matters:\nIt unlocks integrals of nested functions that you can't do by sight, which is most realistic integrals beyond the basics.",
      bodyLatex: "\\int f(g(x))g'(x)\\,dx=F(g(x))+C",
      visualDirective:
        "Engage the u-substitution lock. Watch the messy, nested sub-system highlight and cleanly collapse into a single 'u' block, instantly simplifying the visual architecture of the equation. Drag the limit markers to see them re-gauge from $x$-values to $u$-values.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-substitution",
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      inventoryCode: "C8.8-C",
      kind: "computation",
      title: "C8.8 Substitution Worked Examples",
      bodyMarkdown:
        "What this means:\nFor a definite substitution, change limits immediately. In the notes' example\n\n$$\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx,$$\n\nuse $u=1+x^3$. The limits become $u=1$ and $u=9$, so the integral is $\\int_1^9u^{1/2}\\,du=52/3$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nSubstitution is the chain rule run backwards: it un-nests a complicated function into a simpler one. You rename the inner part $u=g(x)$, and since $du=g'(x)\\,dx$, you swap the whole messy chunk for a clean $u$: $$\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.$$ The trick is spotting that the derivative of the inner part is already sitting in the integrand. For a definite integral, re-label the limits too — they become $g(a)$ and $g(b)$. For example $\\int \\cos(x^2-3x+4)(2x-3)\\,dx=\\sin(x^2-3x+4)+C$, because $2x-3$ is exactly the derivative of $x^2-3x+4$.\n\nWhy this matters:\nIt unlocks integrals of nested functions that you can't do by sight, which is most realistic integrals beyond the basics.",
      bodyLatex: "\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx=\\frac{52}{3}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-substitution",
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      inventoryCode: "C8.9-H",
      kind: "theorem",
      title: "C8.9 Integration By Parts Formula",
      bodyMarkdown:
        "What this means:\nIntegration by parts is for a product of two unrelated functions, like $xe^{2x}$. There is no inner function whose derivative also appears, so substitution does not help here.\n\nParts lets you untangle the coupled pair piece by piece. It comes straight from the product rule, written in differential notation:\n\n$$\\int u\\,dv=uv-\\int v\\,du.$$\n\nFor definite integrals you carry the endpoint term as well:\n\n$$\\int_a^b u(x)v'(x)\\,dx=[u(x)v(x)]_a^b-\\int_a^b v(x)u'(x)\\,dx.$$\n\nThe whole trick is the casting call. Pick $u$ to be the factor that gets simpler when differentiated, usually the polynomial, since repeated differentiation grinds it down toward a constant. Pick $dv$ to be the factor you can still integrate, usually the exponential or trig part. In the Maple terminal keep every coupled factor in its own parentheses, like `int(x*exp(2*x), x)`, so the engine never misreads the product.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nIntegration by parts handles a product of two unrelated functions glued together, like $x e^{2x}$, where there's no inner function to substitute. It comes from the product rule reversed: $$\\int u\\,dv=uv-\\int v\\,du.$$ The skill is casting the roles: pick $u$ to be the part that gets simpler when differentiated (usually the polynomial, which shrinks toward a constant), and let $dv$ be the part you can still integrate (usually the exponential or trig). For example $\\int x e^{2x}\\,dx=\\tfrac{e^{2x}(2x-1)}{4}+C$.\n\nWhy this matters:\nIt tackles products like $x\\sin x$, $x e^x$, and $x\\ln x$ that substitution can't touch, covering a whole class of otherwise-stuck integrals.",
      bodyLatex: "\\int u\\,dv=uv-\\int v\\,du",
      visualDirective:
        "Engage the by-parts untangler. Watch the two coupled force-curves separate into a $u$ channel and a $dv$ channel, with the $uv$ boundary term peeling off and the leftover $\\int v\\,du$ shown visibly simpler than the original tangle.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-by-parts",
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      inventoryCode: "C8.9-C",
      kind: "computation",
      title: "C8.9 Parts Worked Examples",
      bodyMarkdown:
        "What this means:\nThe notes' first by-parts example is\n\n$$\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C.$$\n\nThe check is quick: differentiate the answer. The derivative of the first term creates both $e^{2x}/2$ and $xe^{2x}$; the derivative of the second term cancels the extra $e^{2x}/2$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nIntegration by parts handles a product of two unrelated functions glued together, like $x e^{2x}$, where there's no inner function to substitute. It comes from the product rule reversed: $$\\int u\\,dv=uv-\\int v\\,du.$$ The skill is casting the roles: pick $u$ to be the part that gets simpler when differentiated (usually the polynomial, which shrinks toward a constant), and let $dv$ be the part you can still integrate (usually the exponential or trig). For example $\\int x e^{2x}\\,dx=\\tfrac{e^{2x}(2x-1)}{4}+C$.\n\nWhy this matters:\nIt tackles products like $x\\sin x$, $x e^x$, and $x\\ln x$ that substitution can't touch, covering a whole class of otherwise-stuck integrals.",
      bodyLatex: "\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-by-parts",
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      inventoryCode: "C8.10-D",
      kind: "definition",
      title: "C8.10 Improper Integral Definitions",
      bodyMarkdown:
        "What this means:\nAn improper integral tests physical stability across an infinite time horizon. If a thruster fires forever but its output decays, does it burn an infinite amount of fuel, or does it permanently cap out at a safe, finite limit?\n\nYou cannot integrate all the way to infinity in one step, so you do it with a moving boundary. Put a finite wall at $R$, accumulate up to the wall, then push the wall outward and watch the total:\n\n$$\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx.$$\n\nA vertical blow-up inside the interval gets the same treatment: replace the bad point with a creeping one-sided limit instead.\n\nThe verdict is binary. If that limit settles on a finite real number, the integral converges and the system is stable. If it runs away to infinity, it diverges and the tank overflows. In the Maple terminal you do not move the wall yourself; you write the boundary literally as `int(f(x), x = a..infinity)`, using the exact strings `infinity` or `-infinity`.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a slow drip filling a bucket forever, but each drip is smaller than the last. Will the bucket overflow, or does the water level quietly settle just below the rim? An improper integral runs the area out to infinity (or up to a point where the curve blows up) by putting a wall at a finite $R$, summing up to the wall, then sliding the wall outward: $$\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx.$$ If that running total settles on a finite number, it converges; if it grows without bound, it diverges. For example $\\int_1^\\infty \\frac{1}{x^2}\\,dx=1$ (settles), but $\\int_1^\\infty \\frac{1}{x}\\,dx$ runs away.\n\nWhy this matters:\nIt lets you decide whether an endless process stores a finite total or blows up, which is the difference between a stable system and one that overflows.",
      bodyLatex: "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx",
      visualDirective:
        "Push the evaluation boundary all the way to the infinity edge of the timeline. Watch the total-accumulation gauge: see if it blows past the redline into structural failure, or if it smoothly decelerates and locks onto a safe, permanent capacity.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-improper",
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      inventoryCode: "C8.10-H",
      kind: "theorem",
      title: "C8.10 p-Integrals",
      bodyMarkdown:
        "What this means:\nThe standard comparison family is\n\n$$\\int_1^\\infty \\frac{1}{x^p}\\,dx.$$\n\nIt converges exactly when $p>1$ and diverges when $p\\le1$. This is a high-use result for comparison tests: match the long-run behaviour of the integrand to a power of $x$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a slow drip filling a bucket forever, but each drip is smaller than the last. Will the bucket overflow, or does the water level quietly settle just below the rim? An improper integral runs the area out to infinity (or up to a point where the curve blows up) by putting a wall at a finite $R$, summing up to the wall, then sliding the wall outward: $$\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx.$$ If that running total settles on a finite number, it converges; if it grows without bound, it diverges. For example $\\int_1^\\infty \\frac{1}{x^2}\\,dx=1$ (settles), but $\\int_1^\\infty \\frac{1}{x}\\,dx$ runs away.\n\nWhy this matters:\nIt lets you decide whether an endless process stores a finite total or blows up, which is the difference between a stable system and one that overflows.",
      bodyLatex: "\\int_1^\\infty \\frac{1}{x^p}\\,dx\\text{ converges iff }p>1",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-improper",
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      inventoryCode: "C8.10-C",
      kind: "computation",
      title: "C8.10 Improper Integral Limit Calculations",
      bodyMarkdown:
        "What this means:\nTo compute an improper integral directly, first integrate on a finite interval, then take the limiting endpoint. The notes use\n\n$$\\int_0^\\infty \\frac{1}{1+x^2}\\,dx=\\lim_{R\\to\\infty}\\tan^{-1}R=\\frac{\\pi}{2}.$$\n\nIf the limit is infinite or does not exist, the improper integral diverges.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine a slow drip filling a bucket forever, but each drip is smaller than the last. Will the bucket overflow, or does the water level quietly settle just below the rim? An improper integral runs the area out to infinity (or up to a point where the curve blows up) by putting a wall at a finite $R$, summing up to the wall, then sliding the wall outward: $$\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx.$$ If that running total settles on a finite number, it converges; if it grows without bound, it diverges. For example $\\int_1^\\infty \\frac{1}{x^2}\\,dx=1$ (settles), but $\\int_1^\\infty \\frac{1}{x}\\,dx$ runs away.\n\nWhy this matters:\nIt lets you decide whether an endless process stores a finite total or blows up, which is the difference between a stable system and one that overflows.",
      bodyLatex: "\\int_0^\\infty \\frac{1}{1+x^2}\\,dx=\\frac{\\pi}{2}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-improper",
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      inventoryCode: "C8.11-H",
      kind: "theorem",
      title: "C8.11 Comparison Tests",
      bodyMarkdown:
        "What this means:\nSometimes you cannot compute the infinite-horizon integral directly, but you can still rule on stability by comparing it to a thruster you already understand.\n\nThe comparison test works on non-negative signals. If your signal sits underneath a known-stable one, $0\\le f(x)\\le g(x)$ and $\\int_a^\\infty g$ converges, then $f$ is trapped under a finite ceiling and must converge too. Flip it: if your signal sits above a known runaway one and $\\int_a^\\infty f$ diverges, then the bigger $g$ overflows as well.\n\nLimit comparison is the cleaner tool when the inequality is fiddly. If the ratio $f/g$ tends to a finite non-zero number $L$, the two thrusters decay at the same rate, so they share the same fate: both converge or both diverge.\n\nIn short: match an awkward integrand against a simple reference whose convergence you already know, and let the reference settle the question.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nSometimes you can't measure a building's height directly, but you can see it's shorter than the one next door. Comparison tests judge an infinite-area integral by sandwiching it against one you already understand. If $0\\le f\\le g$ and the bigger $\\int_a^\\infty g$ converges, then $f$ is trapped under a finite ceiling and converges too; if the smaller one diverges, the bigger one does as well. When the inequality is awkward, use limit comparison: if $f/g$ tends to a finite nonzero number, the two shrink at the same rate and share the same fate.\n\nWhy this matters:\nYou can rule on convergence for messy functions you could never integrate by hand, just by matching them to a clean reference.",
      bodyLatex:
        "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}",
      visualDirective:
        "Overlay the unknown signal $f$ against a known reference $g$. Push the boundary toward infinity and watch $f$ stay pinned beneath the converging ceiling, its accumulation gauge locking onto a finite cap alongside the reference.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-comparison",
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      inventoryCode: "C8.11-C",
      kind: "computation",
      title: "C8.11 Comparison Worked Examples",
      bodyMarkdown:
        "What this means:\nFor rational functions or roots of polynomials, limit comparison often avoids awkward inequality work. Choose $g$ from the dominant term. If\n\n$$\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L$$\n\nwith $0<L<\\infty$, then $f$ and $g$ have the same convergence behaviour. This is why $1/\\sqrt{1+x+x^2}$ behaves like $1/x$ and diverges.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nSometimes you can't measure a building's height directly, but you can see it's shorter than the one next door. Comparison tests judge an infinite-area integral by sandwiching it against one you already understand. If $0\\le f\\le g$ and the bigger $\\int_a^\\infty g$ converges, then $f$ is trapped under a finite ceiling and converges too; if the smaller one diverges, the bigger one does as well. When the inequality is awkward, use limit comparison: if $f/g$ tends to a finite nonzero number, the two shrink at the same rate and share the same fate.\n\nWhy this matters:\nYou can rule on convergence for messy functions you could never integrate by hand, just by matching them to a clean reference.",
      bodyLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L,\\quad 0<L<\\infty",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-comparison",
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      inventoryCode: "C8.12-A",
      kind: "application",
      title: "C8.12 Functions Defined By Integrals",
      bodyMarkdown:
        "What this means:\nSome functions have no tidy formula at all. They are defined purely as accumulators: the function value is whatever the odometer reads after integrating something up to $x$.\n\nIf $f$ is continuous, then $F(x)=\\int_a^x f(t)\\,dt$ is a perfectly legitimate function even when you cannot write $F$ in closed form. You still have full diagnostic access. FTC I gives you its derivative on demand, Riemann sums give you numeric values, symmetry tells you its shape, and improper integrals tell you what it does at infinity.\n\nThe headline example is the sine integral, built from $f(t)=\\sin t/t$ for $t\\ne0$, patched with $f(0)=1$ to keep the signal continuous. In the Maple terminal you study this kind of accumulator by handing the whole defining integral straight to `int`, then probing it with `evalf` for decimal readouts.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a car odometer: there's no simple formula for the reading, it's just whatever distance has piled up so far. Some functions work the same way, defined purely as a running total: $$F(x)=\\int_a^x f(t)\\,dt.$$ As long as $f$ is continuous, this $F$ is a genuine function even when no neat formula for it exists. The classic case is the sine integral, built from $f(t)=\\frac{\\sin t}{t}$ (patched with $f(0)=1$ so it stays continuous).\n\nWhy this matters:\nIt frees you from needing a tidy formula, so even 'unwritable' functions get a derivative, numeric values, and a known behaviour at infinity.",
      bodyLatex: "F(x)=\\int_a^x f(t)\\,dt",
      visualDirective:
        "Drag the cursor $x$ along the timeline. Watch the accumulation function $F(x)$ trace itself out point by point as the running odometer total of the integrand to the left of the cursor.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-integral-function",
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      inventoryCode: "C8.12-C",
      kind: "computation",
      title: "C8.12 Accumulation Function Analysis",
      bodyMarkdown:
        "What this means:\nFor an integral-defined function with a non-linear upper limit, use FTC I and the chain rule. In the notes, if $G(x)=\\int_0^{x^2}f(t)\\,dt$, then\n\n$$G'(x)=2xf(x^2).$$\n\nFor the sine-integral integrand, this becomes $2\\sin(x^2)/x$ when $x\\ne0$.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a car odometer: there's no simple formula for the reading, it's just whatever distance has piled up so far. Some functions work the same way, defined purely as a running total: $$F(x)=\\int_a^x f(t)\\,dt.$$ As long as $f$ is continuous, this $F$ is a genuine function even when no neat formula for it exists. The classic case is the sine integral, built from $f(t)=\\frac{\\sin t}{t}$ (patched with $f(0)=1$ so it stays continuous).\n\nWhy this matters:\nIt frees you from needing a tidy formula, so even 'unwritable' functions get a derivative, numeric values, and a known behaviour at infinity.",
      bodyLatex: "G(x)=\\int_0^{x^2} f(t)\\,dt\\quad\\Rightarrow\\quad G'(x)=2x f(x^2)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c8-integral-function",
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      inventoryCode: "C8.13-A",
      kind: "application",
      title: "C8.13 Maple Integration Commands",
      bodyMarkdown:
        "What this means:\nReal accumulation systems are too complex for pen and paper. You command the terminal instead. This is your master accumulation console, and three syntax habits make it run cleanly.\n\nFirst, an indefinite integral, the blueprint with no launchpad: $\\texttt{int}(f(x),x)$. Remember Maple drops the $+C$, so add it back yourself for initial-value work. Second, a definite integral, an exact bounded accumulation: include the range as $\\texttt{int}(f(x),x=a..b)$. Third, an infinite time-horizon: write the boundary with the literal string `infinity`, as in $\\texttt{int}(f(x),x=a..infinity)$.\n\nIf the engine returns an integral unevaluated, wrap it in $\\texttt{evalf}$ to force a decimal readout. In this app the Maple-style sandbox is local and math.js-backed, so the syntax is taught as course notation, not as an external program you must install.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is the cheat sheet for asking a computer to do the integrals from this chapter instead of grinding them by hand. In the Maple-style sandbox you type $\\texttt{int}(f(x),x)$ for an indefinite integral (it drops the $+C$, so add it back yourself), $\\texttt{int}(f(x),x=a..b)$ for an exact value between two bounds, and use the literal word $\\texttt{infinity}$ for an endless one, like $\\texttt{int}(f(x),x=a..infinity)$. If it hands back an unevaluated integral, wrap it in $\\texttt{evalf}$ to force a decimal answer.\n\nWhy this matters:\nIt automates the heavy arithmetic so you can check your hand work and tackle integrals too messy to do on paper.",
      bodyLatex: "\\texttt{int}(f(x),x),\\qquad \\texttt{int}(f(x),x=a..b)",
      visualDirective:
        "Use the interactive console macro chart below to build your definite integral bounds and test your `infinity` syntax before executing the final trajectory accumulation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      inventoryCode: "C8.P-Q",
      kind: "computation",
      title: "C8 Problems Integration Review",
      bodyMarkdown:
        "What this means:\nThis is the full accumulation terminal, every C8 system wired into one console. The problem set mixes Riemann sums, signed area, integral properties, FTC I and II, indefinite integrals, substitution, integration by parts, improper integrals, comparison tests, integral-defined functions, and Maple notation.\n\nThe exam habit is to classify before you calculate. Ask first what the problem wants: an area, an exact value, a derivative of an accumulator, an antiderivative blueprint, or a convergence verdict. That single question tells you which instrument to reach for.\n\nThen run the console cleanly: evaluate definite bounds with $\\texttt{int}(f(x),x=a..b)$, test infinite time-horizons with the `infinity` string instead of crashing, and manually restore your $+C$ launch condition on every indefinite-integral and initial-value problem.\n\nWhy this matters:\nIntegration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose FTC, substitution, parts, or comparison before integrating.\n\nSmall example to anchor it:\nThe definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.\n\nCommon trap:\nForgetting constants, limits, or convergence checks.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\int_a^b f(x)\\,dx$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is the mixed practice set for all of Chapter 8, like a sampler platter with no labels on the dishes. Problems jump between Riemann sums, the Fundamental Theorem, substitution, integration by parts, improper integrals, and comparison tests. The trick is to classify before you calculate: first ask what the question actually wants, an area, an exact value, the derivative of an accumulator, an antiderivative, or just a convergence verdict. That one question points you straight at the right tool.\n\nWhy this matters:\nIt trains you to pick the correct method on sight, which is exactly the snap judgement an exam demands.",
      bodyLatex:
        "\\text{Riemann sums}\\to\\text{FTC}\\to\\text{technique}\\to\\text{improper/comparison}",
      visualDirective:
        "Use the interactive console macro chart below to classify each mixed problem, then build the matching `int` command, switching between bounded ranges and `infinity` boundaries before executing the final accumulation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      inventoryCode: "C8.1-D",
      title: "Recognise the Riemann integral",
      promptMarkdown:
        "Explain what it means for $I$ to be the Riemann integral of $f$ on $[a,b]$.",
      stepsMarkdown: [
        "Choose any partition $P$ of $[a,b]$.",
        "Compute or estimate the lower sum $s_P(f)$ and upper sum $S_P(f)$.",
        "The same number $I$ must lie between those sums for every partition."
      ],
      conclusionMarkdown:
        "The integral is the unique value forced by all possible lower and upper sums.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      inventoryCode: "C8.1-T",
      title: "Area under $x^2$ on $[0,1]$",
      promptMarkdown:
        "Use the course result for $f(x)=x^2$ on $[0,1]$ to state the area.",
      stepsMarkdown: [
        "The lower sums tend to $1/3$.",
        "The upper sums also tend to $1/3$.",
        "The area is the only number trapped between them."
      ],
      conclusionMarkdown: "The area is $\\int_0^1 x^2\\,dx=1/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      inventoryCode: "C8.1-T",
      title: "Right-endpoint sum for $x^2$",
      promptMarkdown:
        "For $f(x)=x^2$ on $[0,1]$ with $n$ equal subintervals, write the right-endpoint sum.",
      stepsMarkdown: [
        "The width is $\\Delta x=1/n$.",
        "The right endpoint in the $k$th subinterval is $k/n$.",
        "Sum height times width over $k=1,\\ldots,n$."
      ],
      conclusionMarkdown: "The right sum is $\\sum_{k=1}^n (k/n)^2(1/n)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      inventoryCode: "C8.1-T",
      title: "Write an upper sum",
      promptMarkdown: "State the upper sum for a partition $P=\\{a_0,\\ldots,a_n\\}$.",
      stepsMarkdown: [
        "Use each subinterval width $a_k-a_{k-1}$.",
        "Multiply by the largest value $\\overline f_k$ on that subinterval.",
        "Add the products over all subintervals."
      ],
      conclusionMarkdown: "$S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      inventoryCode: "C8.1-C",
      title: "Squeeze the area of $x^2$",
      promptMarkdown:
        "Use the lower and upper sums for $x^2$ on $[0,1]$ to find the integral.",
      stepsMarkdown: [
        "Record the lower sum $1/3-1/(2n)+1/(6n^2)$.",
        "Record the upper sum $1/3+1/(2n)+1/(6n^2)$.",
        "Let $n\\to\\infty$."
      ],
      conclusionMarkdown: "Both estimates tend to $1/3$, so $\\int_0^1x^2\\,dx=1/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      inventoryCode: "C8.2-H",
      title: "Apply the integrability theorem",
      promptMarkdown:
        "Decide whether a bounded function with one jump discontinuity on $[0,1]$ is Riemann integrable.",
      stepsMarkdown: [
        "It is bounded on the closed interval.",
        "It is continuous except at finitely many points.",
        "Therefore it is piecewise continuous."
      ],
      conclusionMarkdown: "The theorem applies, so the function is Riemann integrable.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      inventoryCode: "C8.2-C",
      title: "Evaluate a Riemann sum limit",
      promptMarkdown: "Evaluate $\\lim_{n\\to\\infty}\\sum_{k=1}^n (k/n)^2(1/n)$.",
      stepsMarkdown: [
        "Rewrite the sum as $n^{-3}\\sum_{k=1}^n k^2$.",
        "Use $\\sum k^2=n(n+1)(2n+1)/6$.",
        "Take the limit as $n\\to\\infty$."
      ],
      conclusionMarkdown: "The limit is $1/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      inventoryCode: "C8.3-D",
      title: "Net area for an odd function",
      promptMarkdown: "Find the signed area $\\int_{-1}^1 x\\,dx$.",
      stepsMarkdown: [
        "$x$ is positive on $(0,1)$ and negative on $(-1,0)$.",
        "The two triangular regions have equal geometric area.",
        "Signed contributions cancel."
      ],
      conclusionMarkdown: "$\\int_{-1}^1x\\,dx=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      inventoryCode: "C8.3-C",
      title: "Split at a zero",
      promptMarkdown:
        "Describe how to compute total area if $f$ changes sign at $c$ in $[a,b]$.",
      stepsMarkdown: [
        "Integrate on $[a,c]$ and $[c,b]$ separately.",
        "Decide the sign of $f$ on each interval.",
        "Add geometric areas, not signed contributions."
      ],
      conclusionMarkdown:
        "Use $\\int_a^b |f(x)|\\,dx$, or split and make each region positive.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      inventoryCode: "C8.4-H",
      title: "Use interval additivity",
      promptMarkdown: "Rewrite $\\int_0^4 f(x)\\,dx$ by splitting at $2$.",
      stepsMarkdown: [
        "Use the additivity property with $a=0$, $c=2$, $b=4$.",
        "Keep the same integrand on both intervals.",
        "Add the two definite integrals."
      ],
      conclusionMarkdown:
        "$\\int_0^4 f(x)\\,dx=\\int_0^2 f(x)\\,dx+\\int_2^4 f(x)\\,dx$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      inventoryCode: "C8.4-C",
      title: "Reverse limits",
      promptMarkdown: "Evaluate $\\int_2^0 3\\,dx$.",
      stepsMarkdown: [
        "Reverse the limits to compare with $\\int_0^2 3\\,dx$.",
        "Insert a minus sign.",
        "Compute the rectangle area $3\\cdot2$."
      ],
      conclusionMarkdown: "$\\int_2^0 3\\,dx=-6$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      inventoryCode: "C8.5-H",
      title: "Differentiate an accumulation function",
      promptMarkdown: "Find $\\frac{d}{dx}\\int_0^x (t^2+1)\\,dt$.",
      stepsMarkdown: [
        "The integrand is continuous.",
        "The upper limit is exactly $x$.",
        "Apply the first fundamental theorem."
      ],
      conclusionMarkdown: "$\\frac{d}{dx}\\int_0^x(t^2+1)\\,dt=x^2+1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      inventoryCode: "C8.5-C",
      title: "Use FTC I with the chain rule",
      promptMarkdown: "Differentiate $G(x)=\\int_1^{x^2}\\cos t\\,dt$.",
      stepsMarkdown: [
        "Let $F(u)=\\int_1^u\\cos t\\,dt$.",
        "Then $F'(u)=\\cos u$.",
        "Apply the chain rule to $F(x^2)$."
      ],
      conclusionMarkdown: "$G'(x)=2x\\cos(x^2)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      inventoryCode: "C8.6-H",
      title: "Evaluate with an antiderivative",
      promptMarkdown: "Evaluate $\\int_0^1 t^2\\,dt$.",
      stepsMarkdown: [
        "Choose the antiderivative $F(t)=t^3/3$.",
        "Compute $F(1)-F(0)$.",
        "Simplify."
      ],
      conclusionMarkdown: "$\\int_0^1t^2\\,dt=1/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      inventoryCode: "C8.6-H",
      title: "Recover net change",
      promptMarkdown: "Simplify $\\int_2^x f'(t)\\,dt$ using the FTC corollary.",
      stepsMarkdown: [
        "The integrand is a derivative.",
        "The lower limit is $2$ and the upper limit is $x$.",
        "Use net change."
      ],
      conclusionMarkdown: "$\\int_2^x f'(t)\\,dt=f(x)-f(2)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      inventoryCode: "C8.6-C",
      title: "Evaluate a signed quadratic integral",
      promptMarkdown: "Evaluate the signed integral $\\int_0^4 (x-2)(x-4)\\,dx$.",
      stepsMarkdown: [
        "Expand to $x^2-6x+8$.",
        "Use antiderivative $x^3/3-3x^2+8x$.",
        "Compute upper minus lower."
      ],
      conclusionMarkdown: "The signed integral is $16/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      inventoryCode: "C8.7-D",
      title: "State an antiderivative family",
      promptMarkdown: "Find $\\int x^2\\,dx$.",
      stepsMarkdown: [
        "Increase the power by $1$.",
        "Divide by the new power.",
        "Add the constant of integration."
      ],
      conclusionMarkdown: "$\\int x^2\\,dx=x^3/3+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      inventoryCode: "C8.7-H",
      title: "Separate an indefinite integral",
      promptMarkdown: "Explain how to begin $\\int(10x^4+8\\sin x-9e^x)\\,dx$.",
      stepsMarkdown: [
        "Split the sum into three integrals.",
        "Pull out the constants $10$, $8$, and $-9$.",
        "Apply the basic antiderivative table."
      ],
      conclusionMarkdown:
        "Linearity reduces the expression to three standard antiderivatives.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      inventoryCode: "C8.7-C",
      title: "Integrate term by term",
      promptMarkdown: "Find $\\int(10x^4+8\\sin x-9e^x)\\,dx$.",
      stepsMarkdown: [
        "$\\int10x^4\\,dx=2x^5$.",
        "$\\int8\\sin x\\,dx=-8\\cos x$.",
        "$\\int-9e^x\\,dx=-9e^x$."
      ],
      conclusionMarkdown: "$\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      inventoryCode: "C8.8-H",
      title: "Use a direct substitution",
      promptMarkdown: "Evaluate $\\int(2x-3)\\cos(x^2-3x+4)\\,dx$.",
      stepsMarkdown: [
        "Let $u=x^2-3x+4$.",
        "Then $du=(2x-3)\\,dx$.",
        "Integrate $\\cos u$."
      ],
      conclusionMarkdown: "$\\int(2x-3)\\cos(x^2-3x+4)\\,dx=\\sin(x^2-3x+4)+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      inventoryCode: "C8.8-C",
      title: "Change the limits",
      promptMarkdown: "Evaluate $\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx$ using $u=1+x^3$.",
      stepsMarkdown: [
        "Compute $du=3x^2\\,dx$.",
        "Change limits: $x=0$ gives $u=1$, and $x=2$ gives $u=9$.",
        "Integrate $u^{1/2}$ from $1$ to $9$."
      ],
      conclusionMarkdown: "The value is $52/3$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      inventoryCode: "C8.9-H",
      title: "Set up integration by parts",
      promptMarkdown: "For $\\int xe^{2x}\\,dx$, choose $u$ and $dv$.",
      stepsMarkdown: [
        "Choose $u=x$ so $du=dx$.",
        "Choose $dv=e^{2x}\\,dx$ so $v=e^{2x}/2$.",
        "Substitute into $\\int u\\,dv=uv-\\int v\\,du$."
      ],
      conclusionMarkdown:
        "This gives $\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac12\\int e^{2x}\\,dx$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      inventoryCode: "C8.9-C",
      title: "Complete a by-parts integral",
      promptMarkdown: "Evaluate $\\int xe^{2x}\\,dx$.",
      stepsMarkdown: [
        "Let $u=x$ and $dv=e^{2x}\\,dx$.",
        "Then $du=dx$ and $v=e^{2x}/2$.",
        "Apply $uv-\\int v\\,du$."
      ],
      conclusionMarkdown: "$\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      inventoryCode: "C8.10-D",
      title: "Write the defining limit",
      promptMarkdown:
        "Rewrite $\\int_1^\\infty f(x)\\,dx$ as a limit over finite intervals.",
      stepsMarkdown: [
        "Replace the upper infinite endpoint by $R$.",
        "Integrate from $1$ to $R$.",
        "Let $R\\to\\infty$."
      ],
      conclusionMarkdown:
        "$\\int_1^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_1^R f(x)\\,dx$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      inventoryCode: "C8.10-H",
      title: "Classify a p-integral",
      promptMarkdown: "Decide whether $\\int_1^\\infty x^{-3/2}\\,dx$ converges.",
      stepsMarkdown: [
        "Rewrite the integrand as $1/x^{3/2}$.",
        "Here $p=3/2$.",
        "Since $p>1$, the p-integral converges."
      ],
      conclusionMarkdown: "$\\int_1^\\infty x^{-3/2}\\,dx$ converges.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      inventoryCode: "C8.10-C",
      title: "Compute an arctangent improper integral",
      promptMarkdown: "Evaluate $\\int_0^\\infty \\frac{1}{1+x^2}\\,dx$.",
      stepsMarkdown: [
        "Use antiderivative $\\tan^{-1}x$.",
        "Evaluate $\\tan^{-1}R-\\tan^{-1}0$.",
        "Let $R\\to\\infty$."
      ],
      conclusionMarkdown: "The integral equals $\\pi/2$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      inventoryCode: "C8.11-H",
      title: "Compare to a p-integral",
      promptMarkdown: "Show why $\\int_1^\\infty\\frac{1}{x^3+1}\\,dx$ converges.",
      stepsMarkdown: [
        "For $x>1$, $x^3+1>x^3$.",
        "Therefore $0<1/(x^3+1)<1/x^3$.",
        "$\\int_1^\\infty1/x^3\\,dx$ converges."
      ],
      conclusionMarkdown:
        "The comparison test proves $\\int_1^\\infty1/(x^3+1)\\,dx$ converges.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      inventoryCode: "C8.11-C",
      title: "Use limit comparison",
      promptMarkdown: "Classify $\\int_1^\\infty\\frac{1}{\\sqrt{1+x+x^2}}\\,dx$.",
      stepsMarkdown: [
        "Compare with $g(x)=1/x$.",
        "The ratio tends to $1$.",
        "$\\int_1^\\infty1/x\\,dx$ diverges."
      ],
      conclusionMarkdown: "By limit comparison, the given integral diverges.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      inventoryCode: "C8.12-A",
      title: "Find an initial value",
      promptMarkdown: "For $F(x)=\\int_0^x f(t)\\,dt$, find $F(0)$.",
      stepsMarkdown: [
        "The lower and upper limits are both $0$.",
        "A definite integral over a zero-width interval is $0$.",
        "No formula for $f$ is needed."
      ],
      conclusionMarkdown: "$F(0)=0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      inventoryCode: "C8.12-C",
      title: "Differentiate a squared upper limit",
      promptMarkdown: "Differentiate $G(x)=\\int_0^{x^2}\\cos t\\,dt$.",
      stepsMarkdown: [
        "The outer accumulation derivative is $\\cos u$.",
        "The upper limit is $u=x^2$.",
        "Multiply by $du/dx=2x$."
      ],
      conclusionMarkdown: "$G'(x)=2x\\cos(x^2)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      inventoryCode: "C8.13-A",
      title: "Write a Maple definite integral command",
      promptMarkdown:
        "Write the Maple-style command for $\\int_2^\\infty \\frac{1}{x(\\ln x)^2}\\,dx$.",
      stepsMarkdown: [
        "Use the command name $\\texttt{int}$.",
        "Put the integrand first.",
        "Use the range $x=2..infinity$ as the second argument."
      ],
      conclusionMarkdown:
        "$\\texttt{int}(1/(x*log(x)^2),x=2..infinity)$ is the Maple-style command.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      inventoryCode: "C8.P-Q",
      title: "Choose an integration strategy",
      promptMarkdown:
        "Give a decision order for a mixed Chapter 8 integration problem.",
      stepsMarkdown: [
        "First decide whether the problem asks for area, value, derivative, antiderivative, or convergence.",
        "Use FTC or basic properties before heavier techniques.",
        "For infinite intervals or singularities, set up the improper limit or comparison test."
      ],
      conclusionMarkdown:
        "Correct classification is the fastest path through the C8 problem set.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000272",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      inventoryCode: "C8.1-D",
      title: "Practice set: C8.1-D",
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
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000273",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      inventoryCode: "C8.1-T",
      title: "Practice set: C8.1-T",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000274",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      inventoryCode: "C8.1-T",
      title: "Practice set: C8.1-T",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      inventoryCode: "C8.1-T",
      title: "Practice set: C8.1-T",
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
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000276",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      inventoryCode: "C8.1-C",
      title: "Practice set: C8.1-C",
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
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000277",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      inventoryCode: "C8.2-H",
      title: "Practice set: C8.2-H",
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
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000278",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      inventoryCode: "C8.2-C",
      title: "Practice set: C8.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773",
        "00000007-0000-4000-8000-000000002774",
        "00000007-0000-4000-8000-000000002775"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000279",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      inventoryCode: "C8.3-D",
      title: "Practice set: C8.3-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000280",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      inventoryCode: "C8.3-C",
      title: "Practice set: C8.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      inventoryCode: "C8.4-H",
      title: "Practice set: C8.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000282",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      inventoryCode: "C8.4-C",
      title: "Practice set: C8.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000283",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      inventoryCode: "C8.5-H",
      title: "Practice set: C8.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000284",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      inventoryCode: "C8.5-C",
      title: "Practice set: C8.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833",
        "00000007-0000-4000-8000-000000002834",
        "00000007-0000-4000-8000-000000002835"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000285",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      inventoryCode: "C8.6-H",
      title: "Practice set: C8.6-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000286",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      inventoryCode: "C8.6-H",
      title: "Practice set: C8.6-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000287",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      inventoryCode: "C8.6-C",
      title: "Practice set: C8.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000288",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      inventoryCode: "C8.7-D",
      title: "Practice set: C8.7-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000289",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      inventoryCode: "C8.7-H",
      title: "Practice set: C8.7-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000290",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      inventoryCode: "C8.7-C",
      title: "Practice set: C8.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000291",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      inventoryCode: "C8.8-H",
      title: "Practice set: C8.8-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000292",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      inventoryCode: "C8.8-C",
      title: "Practice set: C8.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000293",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      inventoryCode: "C8.9-H",
      title: "Practice set: C8.9-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      inventoryCode: "C8.9-C",
      title: "Practice set: C8.9-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000295",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      inventoryCode: "C8.10-D",
      title: "Practice set: C8.10-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000296",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      inventoryCode: "C8.10-H",
      title: "Practice set: C8.10-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000297",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      inventoryCode: "C8.10-C",
      title: "Practice set: C8.10-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000298",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      inventoryCode: "C8.11-H",
      title: "Practice set: C8.11-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000299",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      inventoryCode: "C8.11-C",
      title: "Practice set: C8.11-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000300",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      inventoryCode: "C8.12-A",
      title: "Practice set: C8.12-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000301",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      inventoryCode: "C8.12-C",
      title: "Practice set: C8.12-C",
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000302",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      inventoryCode: "C8.13-A",
      title: "Practice set: C8.13-A",
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000303",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000013",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      inventoryCode: "C8.P-Q",
      title: "Practice set: C8.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.1-D: Type the definite integral notation for $f$ on $[a,b]$.",
      promptLatex: "f\\text{ integrable on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The integral is the unique number trapped by all lower and upper sums.",
      solutionLatex: "\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.1-D: Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The lower and upper sums both tend to $1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.1-D: Choose the correct meaning of a partition.",
      promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002713-a",
          label: "A",
          bodyMarkdown:
            "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$."
        },
        {
          id: "00000007-0000-4000-8000-000000002713-b",
          label: "B",
          bodyMarkdown: "A partition is a single sample point chosen inside $[a,b]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002713-c",
          label: "C",
          bodyMarkdown:
            "A partition is the antiderivative used to evaluate the integral."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002713-a"]
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Partitions cut the interval into subintervals for lower and upper sums.",
      solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.1-D: Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
      promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027291",
            promptMarkdown: "Rectangle width.",
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000027292",
            promptMarkdown: "Height in the $k$th rectangle.",
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000027293",
            promptMarkdown: "Simplified upper sum.",
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum."
          }
        ]
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$.",
      solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000272",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.1-D: Type the lower/upper sum trapping condition for the Riemann integral.",
      promptLatex: "I=\\int_a^b f",
      validation: {
        kind: "latex",
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This must hold for every partition $P$.",
      solutionLatex: "s_P(f)\\le I\\le S_P(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000002721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Type the definite integral notation for $f$ on $[a,b]$.",
      promptLatex: "f\\text{ integrable on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The integral is the unique number trapped by all lower and upper sums.",
      solutionLatex: "\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "application",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The lower and upper sums both tend to $1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "application",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Choose the correct meaning of a partition.",
      promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002723-a",
          label: "A",
          bodyMarkdown:
            "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$."
        },
        {
          id: "00000007-0000-4000-8000-000000002723-b",
          label: "B",
          bodyMarkdown: "A partition is a single sample point chosen inside $[a,b]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002723-c",
          label: "C",
          bodyMarkdown:
            "A partition is the antiderivative used to evaluate the integral."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002723-a"]
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Partitions cut the interval into subintervals for lower and upper sums.",
      solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "application",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
      promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027391",
            promptMarkdown: "Rectangle width.",
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000027392",
            promptMarkdown: "Height in the $k$th rectangle.",
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000027393",
            promptMarkdown: "Simplified upper sum.",
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum."
          }
        ]
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$.",
      solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "application",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000273",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Type the lower/upper sum trapping condition for the Riemann integral.",
      promptLatex: "I=\\int_a^b f",
      validation: {
        kind: "latex",
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This must hold for every partition $P$.",
      solutionLatex: "s_P(f)\\le I\\le S_P(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "application",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000002731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Type the definite integral notation for $f$ on $[a,b]$.",
      promptLatex: "f\\text{ integrable on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The integral is the unique number trapped by all lower and upper sums.",
      solutionLatex: "\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The lower and upper sums both tend to $1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Choose the correct meaning of a partition.",
      promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002733-a",
          label: "A",
          bodyMarkdown:
            "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$."
        },
        {
          id: "00000007-0000-4000-8000-000000002733-b",
          label: "B",
          bodyMarkdown: "A partition is a single sample point chosen inside $[a,b]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002733-c",
          label: "C",
          bodyMarkdown:
            "A partition is the antiderivative used to evaluate the integral."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002733-a"]
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Partitions cut the interval into subintervals for lower and upper sums.",
      solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
      promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027491",
            promptMarkdown: "Rectangle width.",
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000027492",
            promptMarkdown: "Height in the $k$th rectangle.",
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000027493",
            promptMarkdown: "Simplified upper sum.",
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum."
          }
        ]
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$.",
      solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000274",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Type the lower/upper sum trapping condition for the Riemann integral.",
      promptLatex: "I=\\int_a^b f",
      validation: {
        kind: "latex",
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This must hold for every partition $P$.",
      solutionLatex: "s_P(f)\\le I\\le S_P(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000002741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Type the definite integral notation for $f$ on $[a,b]$.",
      promptLatex: "f\\text{ integrable on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The integral is the unique number trapped by all lower and upper sums.",
      solutionLatex: "\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The lower and upper sums both tend to $1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.1-T: Choose the correct meaning of a partition.",
      promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002743-a",
          label: "A",
          bodyMarkdown:
            "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$."
        },
        {
          id: "00000007-0000-4000-8000-000000002743-b",
          label: "B",
          bodyMarkdown: "A partition is a single sample point chosen inside $[a,b]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002743-c",
          label: "C",
          bodyMarkdown:
            "A partition is the antiderivative used to evaluate the integral."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002743-a"]
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Partitions cut the interval into subintervals for lower and upper sums.",
      solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
      promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027591",
            promptMarkdown: "Rectangle width.",
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000027592",
            promptMarkdown: "Height in the $k$th rectangle.",
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000027593",
            promptMarkdown: "Simplified upper sum.",
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum."
          }
        ]
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$.",
      solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000275",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.1-T: Type the lower/upper sum trapping condition for the Riemann integral.",
      promptLatex: "I=\\int_a^b f",
      validation: {
        kind: "latex",
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This must hold for every partition $P$.",
      solutionLatex: "s_P(f)\\le I\\le S_P(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "definition",
        "C8.1-T",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000002751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.1-C: Type the definite integral notation for $f$ on $[a,b]$.",
      promptLatex: "f\\text{ integrable on }[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The integral is the unique number trapped by all lower and upper sums.",
      solutionLatex: "\\int_a^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.1-C: Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The lower and upper sums both tend to $1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.1-C: Choose the correct meaning of a partition.",
      promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002753-a",
          label: "A",
          bodyMarkdown:
            "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$."
        },
        {
          id: "00000007-0000-4000-8000-000000002753-b",
          label: "B",
          bodyMarkdown: "A partition is a single sample point chosen inside $[a,b]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002753-c",
          label: "C",
          bodyMarkdown:
            "A partition is the antiderivative used to evaluate the integral."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002753-a"]
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Partitions cut the interval into subintervals for lower and upper sums.",
      solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.1-C: Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
      promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027691",
            promptMarkdown: "Rectangle width.",
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$."
          },
          {
            id: "00000012-0000-4000-8000-000000027692",
            promptMarkdown: "Height in the $k$th rectangle.",
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000027693",
            promptMarkdown: "Simplified upper sum.",
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum."
          }
        ]
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$.",
      solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000276",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.1-C: Type the lower/upper sum trapping condition for the Riemann integral.",
      promptLatex: "I=\\int_a^b f",
      validation: {
        kind: "latex",
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.1 Area and Riemann integral task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This must hold for every partition $P$.",
      solutionLatex: "s_P(f)\\le I\\le S_P(f)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ],
      tags: [
        "C8",
        "C8.1",
        "computation",
        "C8.1-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000002761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C8.2-H: Type the C8.2 integrability theorem in compact Maple-style input form.",
      promptLatex: "[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "f\\text{ bounded and piecewise continuous}\\Rightarrow f\\text{ integrable}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.2 Integration using Riemann sums task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Bounded piecewise continuous functions on closed intervals are Riemann integrable.",
      solutionLatex:
        "f\\text{ bounded and piecewise continuous}\\Rightarrow f\\text{ integrable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      tags: ["C8", "C8.2", "theorem", "C8.2-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C8.2-H: Evaluate the Riemann sum limit as a decimal.",
      promptLatex:
        "\\lim_{n\\to\\infty}\\sum_{k=1}^n\\left(\\frac{k}{n}\\right)^2\\frac1n",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.2 Integration using Riemann sums task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the standard Riemann sum for $\\int_0^1x^2\\,dx$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      tags: ["C8", "C8.2", "theorem", "C8.2-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000277",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "C8.2-H: Choose why the notes' rational/irrational function fails.",
      promptLatex: "f(x)=2\\text{ on }\\mathbb Q,\\quad f(x)=1\\text{ otherwise}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002763-a",
          label: "A",
          bodyMarkdown:
            "The rational/irrational example is not Riemann integrable because upper and lower sums stay apart."
        },
        {
          id: "00000007-0000-4000-8000-000000002763-b",
          label: "B",
          bodyMarkdown: "It is not integrable only because it has no antiderivative."
        },
        {
          id: "00000007-0000-4000-8000-000000002763-c",
          label: "C",
          bodyMarkdown: "It is integrable because every bounded function is integrable."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002763-a"]
      },
      hints: [
        "Classify the C8.2 Integration using Riemann sums task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Every interval contains rational and irrational numbers, so the sums cannot squeeze together.",
      solutionLatex: "S_P(f)=2(b-a),\\quad s_P(f)=1(b-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ],
      tags: ["C8", "C8.2", "theorem", "C8.2-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.2-C: Type the C8.2 integrability theorem in compact Maple-style input form.",
      promptLatex: "[a,b]",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "f\\text{ bounded and piecewise continuous}\\Rightarrow f\\text{ integrable}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.2 Integration using Riemann sums task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Bounded piecewise continuous functions on closed intervals are Riemann integrable.",
      solutionLatex:
        "f\\text{ bounded and piecewise continuous}\\Rightarrow f\\text{ integrable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: [
        "C8",
        "C8.2",
        "computation",
        "C8.2-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.2-C: Evaluate the Riemann sum limit as a decimal.",
      promptLatex:
        "\\lim_{n\\to\\infty}\\sum_{k=1}^n\\left(\\frac{k}{n}\\right)^2\\frac1n",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.2 Integration using Riemann sums task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the standard Riemann sum for $\\int_0^1x^2\\,dx$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: [
        "C8",
        "C8.2",
        "computation",
        "C8.2-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C8.2-C: Choose why the notes' rational/irrational function fails.",
      promptLatex: "f(x)=2\\text{ on }\\mathbb Q,\\quad f(x)=1\\text{ otherwise}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002773-a",
          label: "A",
          bodyMarkdown:
            "The rational/irrational example is not Riemann integrable because upper and lower sums stay apart."
        },
        {
          id: "00000007-0000-4000-8000-000000002773-b",
          label: "B",
          bodyMarkdown: "It is not integrable only because it has no antiderivative."
        },
        {
          id: "00000007-0000-4000-8000-000000002773-c",
          label: "C",
          bodyMarkdown: "It is integrable because every bounded function is integrable."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002773-a"]
      },
      hints: [
        "Classify the C8.2 Integration using Riemann sums task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Every interval contains rational and irrational numbers, so the sums cannot squeeze together.",
      solutionLatex: "S_P(f)=2(b-a),\\quad s_P(f)=1(b-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: [
        "C8",
        "C8.2",
        "computation",
        "C8.2-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C8.2-C: Fill the Riemann-sum limit calculation for $x^2$ on $[0,1]$.",
      promptLatex: "\\int_0^1x^2\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027891",
            promptMarkdown: "Sum rewritten before using the square-sum formula.",
            acceptedLatex: ["\\frac{1}{n^3}\\sum_{k=1}^n k^2"],
            hintMarkdown: "Pull $1/n^3$ outside the sum."
          },
          {
            id: "00000012-0000-4000-8000-000000027892",
            promptMarkdown: "Formula for $\\sum_{k=1}^n k^2$.",
            acceptedLatex: ["\\frac{n(n+1)(2n+1)}{6}"],
            hintMarkdown: "Use the standard formula for $\\sum k^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000027893",
            promptMarkdown: "Limit.",
            acceptedLatex: ["\\frac13", "1/3"],
            hintMarkdown: "Keep only the leading-order term as $n\\to\\infty$."
          }
        ]
      },
      hints: [
        "Classify the C8.2 Integration using Riemann sums task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The Riemann sum converges to $1/3$.",
      solutionLatex: "\\int_0^1x^2\\,dx=\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: [
        "C8",
        "C8.2",
        "computation",
        "C8.2-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000278",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.2-C: Type the value of $\\int_a^b C\\,dx$.",
      promptLatex: "\\int_a^b C\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["C(b-a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.2 Integration using Riemann sums task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The graph is a rectangle of height $C$ and width $b-a$.",
      solutionLatex: "C(b-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ],
      tags: [
        "C8",
        "C8.2",
        "computation",
        "C8.2-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.3-D: Type the signed-area interpretation in compact form.",
      promptLatex: "\\text{signed area}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{area above}-\\text{area below}", "\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.3 Signed area task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Positive regions above the axis and negative regions below the axis are counted with signs.",
      solutionLatex: "\\text{area above}-\\text{area below}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "definition",
        "C8.3-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.3-D: Enter the signed area $\\int_{-1}^1x\\,dx$.",
      promptLatex: "\\int_{-1}^1 x\\,dx",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.3 Signed area task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The integrand is odd and the interval is symmetric.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "definition",
        "C8.3-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.3-D: Choose the correct total-area method.",
      promptLatex: "f\\text{ changes sign}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002783-a",
          label: "A",
          bodyMarkdown: "Total geometric area is $\\int_a^b |f(x)|\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002783-b",
          label: "B",
          bodyMarkdown:
            "Total geometric area is always the same as $\\int_a^b f(x)\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002783-c",
          label: "C",
          bodyMarkdown:
            "Total geometric area is found by ignoring intervals where $f<0$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002783-a"]
      },
      hints: [
        "Classify the C8.3 Signed area task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Absolute value flips below-axis regions positive.",
      solutionLatex: "\\int_a^b |f(x)|\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "definition",
        "C8.3-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.3-D: Fill the split formula for total area.",
      promptLatex: "f\\ge0\\text{ on }[a,c],\\quad f\\le0\\text{ on }[c,b]",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000027991",
            promptMarkdown: "Positive-region contribution.",
            acceptedLatex: ["\\int_a^c f(x)\\,dx"],
            hintMarkdown: "The first region is already above the axis."
          },
          {
            id: "00000012-0000-4000-8000-000000027992",
            promptMarkdown: "Below-axis contribution as a positive area.",
            acceptedLatex: ["-\\int_c^b f(x)\\,dx"],
            hintMarkdown: "The signed integral on $[c,b]$ is negative, so flip it."
          }
        ]
      },
      hints: [
        "Classify the C8.3 Signed area task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The split keeps both geometric areas positive.",
      solutionLatex: "\\text{area}=\\int_a^c f(x)\\,dx-\\int_c^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "definition",
        "C8.3-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000279",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.3-D: Type the integral that gives total geometric area.",
      promptLatex: "\\text{total area}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b |f(x)|\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.3 Signed area task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use absolute value when the graph can lie below the axis.",
      solutionLatex: "\\int_a^b |f(x)|\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "definition",
        "C8.3-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.3-C: Type the signed-area interpretation in compact form.",
      promptLatex: "\\text{signed area}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{area above}-\\text{area below}", "\\int_a^b f(x)\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.3 Signed area task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Positive regions above the axis and negative regions below the axis are counted with signs.",
      solutionLatex: "\\text{area above}-\\text{area below}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "computation",
        "C8.3-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.3-C: Enter the signed area $\\int_{-1}^1x\\,dx$.",
      promptLatex: "\\int_{-1}^1 x\\,dx",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.3 Signed area task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The integrand is odd and the interval is symmetric.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "computation",
        "C8.3-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.3-C: Choose the correct total-area method.",
      promptLatex: "f\\text{ changes sign}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002793-a",
          label: "A",
          bodyMarkdown: "Total geometric area is $\\int_a^b |f(x)|\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002793-b",
          label: "B",
          bodyMarkdown:
            "Total geometric area is always the same as $\\int_a^b f(x)\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002793-c",
          label: "C",
          bodyMarkdown:
            "Total geometric area is found by ignoring intervals where $f<0$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002793-a"]
      },
      hints: [
        "Classify the C8.3 Signed area task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Absolute value flips below-axis regions positive.",
      solutionLatex: "\\int_a^b |f(x)|\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "computation",
        "C8.3-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.3-C: Fill the split formula for total area.",
      promptLatex: "f\\ge0\\text{ on }[a,c],\\quad f\\le0\\text{ on }[c,b]",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028091",
            promptMarkdown: "Positive-region contribution.",
            acceptedLatex: ["\\int_a^c f(x)\\,dx"],
            hintMarkdown: "The first region is already above the axis."
          },
          {
            id: "00000012-0000-4000-8000-000000028092",
            promptMarkdown: "Below-axis contribution as a positive area.",
            acceptedLatex: ["-\\int_c^b f(x)\\,dx"],
            hintMarkdown: "The signed integral on $[c,b]$ is negative, so flip it."
          }
        ]
      },
      hints: [
        "Classify the C8.3 Signed area task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The split keeps both geometric areas positive.",
      solutionLatex: "\\text{area}=\\int_a^c f(x)\\,dx-\\int_c^b f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "computation",
        "C8.3-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000280",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.3-C: Type the integral that gives total geometric area.",
      promptLatex: "\\text{total area}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b |f(x)|\\,dx"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.3 Signed area task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use absolute value when the graph can lie below the axis.",
      solutionLatex: "\\int_a^b |f(x)|\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ],
      tags: [
        "C8",
        "C8.3",
        "computation",
        "C8.3-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.4-H: Type the linearity rule for definite integrals.",
      promptLatex: "\\alpha f+\\beta g",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.4 Basic properties task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Linearity lets constants and sums be handled before evaluating.",
      solutionLatex:
        "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.4-H: Evaluate $\\int_2^0 3\\,dx$.",
      promptLatex: "\\int_2^0 3\\,dx",
      validation: {
        kind: "numeric",
        expected: -6,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.4 Basic properties task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Reversing limits gives $-\\int_0^2 3\\,dx=-6$.",
      solutionLatex: "-6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.4-H: Choose the correct comparison property.",
      promptLatex: "f\\le g",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002803-a",
          label: "A",
          bodyMarkdown: "If $f\\le g$ on $[a,b]$, then $\\int_a^b f\\le\\int_a^b g$."
        },
        {
          id: "00000007-0000-4000-8000-000000002803-b",
          label: "B",
          bodyMarkdown: "If $f\\le g$, then $\\int_a^b f\\ge\\int_a^b g$."
        },
        {
          id: "00000007-0000-4000-8000-000000002803-c",
          label: "C",
          bodyMarkdown: "Comparison only works when both functions are constant."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002803-a"]
      },
      hints: [
        "Classify the C8.4 Basic properties task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The integral preserves order over the same interval.",
      solutionLatex: "\\int_a^b f\\le\\int_a^b g",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.4-H: Fill the integral bounds forced by $m\\le f\\le M$.",
      promptLatex: "m\\le f(x)\\le M\\quad(a\\le x\\le b)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028191",
            promptMarkdown: "Lower comparison integral.",
            acceptedLatex: ["\\int_a^b m\\,dx"],
            hintMarkdown: "Integrate the lower constant bound."
          },
          {
            id: "00000012-0000-4000-8000-000000028192",
            promptMarkdown: "Upper comparison integral.",
            acceptedLatex: ["\\int_a^b M\\,dx"],
            hintMarkdown: "Integrate the upper constant bound."
          },
          {
            id: "00000012-0000-4000-8000-000000028193",
            promptMarkdown: "Final bound.",
            acceptedLatex: ["m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)"],
            hintMarkdown: "Evaluate the constant integrals."
          }
        ]
      },
      hints: [
        "Classify the C8.4 Basic properties task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the bounding property from Proposition 8.4.1.",
      solutionLatex: "m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000281",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.4-H: Type the interval-additivity rule.",
      promptLatex: "a,c,b",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f=\\int_a^c f+\\int_c^b f"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.4 Basic properties task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The rule holds with the sign conventions for reversed limits.",
      solutionLatex: "\\int_a^b f=\\int_a^c f+\\int_c^b f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ],
      tags: ["C8", "C8.4", "theorem", "C8.4-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.4-C: Type the linearity rule for definite integrals.",
      promptLatex: "\\alpha f+\\beta g",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.4 Basic properties task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Linearity lets constants and sums be handled before evaluating.",
      solutionLatex:
        "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: [
        "C8",
        "C8.4",
        "computation",
        "C8.4-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.4-C: Evaluate $\\int_2^0 3\\,dx$.",
      promptLatex: "\\int_2^0 3\\,dx",
      validation: {
        kind: "numeric",
        expected: -6,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.4 Basic properties task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Reversing limits gives $-\\int_0^2 3\\,dx=-6$.",
      solutionLatex: "-6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: [
        "C8",
        "C8.4",
        "computation",
        "C8.4-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.4-C: Choose the correct comparison property.",
      promptLatex: "f\\le g",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002813-a",
          label: "A",
          bodyMarkdown: "If $f\\le g$ on $[a,b]$, then $\\int_a^b f\\le\\int_a^b g$."
        },
        {
          id: "00000007-0000-4000-8000-000000002813-b",
          label: "B",
          bodyMarkdown: "If $f\\le g$, then $\\int_a^b f\\ge\\int_a^b g$."
        },
        {
          id: "00000007-0000-4000-8000-000000002813-c",
          label: "C",
          bodyMarkdown: "Comparison only works when both functions are constant."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002813-a"]
      },
      hints: [
        "Classify the C8.4 Basic properties task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The integral preserves order over the same interval.",
      solutionLatex: "\\int_a^b f\\le\\int_a^b g",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: [
        "C8",
        "C8.4",
        "computation",
        "C8.4-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.4-C: Fill the integral bounds forced by $m\\le f\\le M$.",
      promptLatex: "m\\le f(x)\\le M\\quad(a\\le x\\le b)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028291",
            promptMarkdown: "Lower comparison integral.",
            acceptedLatex: ["\\int_a^b m\\,dx"],
            hintMarkdown: "Integrate the lower constant bound."
          },
          {
            id: "00000012-0000-4000-8000-000000028292",
            promptMarkdown: "Upper comparison integral.",
            acceptedLatex: ["\\int_a^b M\\,dx"],
            hintMarkdown: "Integrate the upper constant bound."
          },
          {
            id: "00000012-0000-4000-8000-000000028293",
            promptMarkdown: "Final bound.",
            acceptedLatex: ["m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)"],
            hintMarkdown: "Evaluate the constant integrals."
          }
        ]
      },
      hints: [
        "Classify the C8.4 Basic properties task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the bounding property from Proposition 8.4.1.",
      solutionLatex: "m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: [
        "C8",
        "C8.4",
        "computation",
        "C8.4-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000282",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.4-C: Type the interval-additivity rule.",
      promptLatex: "a,c,b",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f=\\int_a^c f+\\int_c^b f"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.4 Basic properties task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The rule holds with the sign conventions for reversed limits.",
      solutionLatex: "\\int_a^b f=\\int_a^c f+\\int_c^b f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ],
      tags: [
        "C8",
        "C8.4",
        "computation",
        "C8.4-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.5-H: Type the first fundamental theorem derivative formula.",
      promptLatex: "F(x)=\\int_a^x f(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.5 First fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Continuity of $f$ gives $F'(x)=f(x)$.",
      solutionLatex: "\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.5-H: Enter $F'(2)$.",
      promptLatex: "F(x)=\\int_0^x(t^2+1)\\,dt",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.5 First fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "FTC I gives $F'(x)=x^2+1$, so $F'(2)=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.5-H: Choose the correct dummy-variable statement.",
      promptLatex: "\\int_a^x f(t)\\,dt",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002823-a",
          label: "A",
          bodyMarkdown:
            "The integration variable inside $\\int_a^x f(t)\\,dt$ is a dummy variable."
        },
        {
          id: "00000007-0000-4000-8000-000000002823-b",
          label: "B",
          bodyMarkdown: "The dummy variable must always match the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000002823-c",
          label: "C",
          bodyMarkdown: "Changing $t$ to another dummy variable changes the function."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002823-a"]
      },
      hints: [
        "Classify the C8.5 First fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The upper limit is the active variable; $t$ is local to the integral.",
      solutionLatex: "\\text{dummy variable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002824",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.5-H: Fill the FTC I differentiation.",
      promptLatex: "\\frac{d}{dx}\\int_0^x\\cos t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028391",
            promptMarkdown: "Integrand.",
            acceptedLatex: ["f(t)=\\cos t"],
            hintMarkdown: "Identify the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000028392",
            promptMarkdown: "Upper limit.",
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is exactly the outer variable."
          },
          {
            id: "00000012-0000-4000-8000-000000028393",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\cos x"],
            hintMarkdown: "Substitute the upper limit into the integrand."
          }
        ]
      },
      hints: [
        "Classify the C8.5 First fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "No antiderivative needs to be written.",
      solutionLatex: "\\frac{d}{dx}\\int_0^x\\cos t\\,dt=\\cos x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000283",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.5-H: Type the standard area-function definition.",
      promptLatex: "\\text{area function}",
      validation: {
        kind: "latex",
        acceptedLatex: ["F(x)=\\int_a^x f(t)\\,dt"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.5 First fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the accumulation function used in FTC I.",
      solutionLatex: "F(x)=\\int_a^x f(t)\\,dt",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ],
      tags: ["C8", "C8.5", "theorem", "C8.5-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.5-C: Type the first fundamental theorem derivative formula.",
      promptLatex: "F(x)=\\int_a^x f(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.5 First fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Continuity of $f$ gives $F'(x)=f(x)$.",
      solutionLatex: "\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: [
        "C8",
        "C8.5",
        "computation",
        "C8.5-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.5-C: Enter $F'(2)$.",
      promptLatex: "F(x)=\\int_0^x(t^2+1)\\,dt",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.5 First fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "FTC I gives $F'(x)=x^2+1$, so $F'(2)=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: [
        "C8",
        "C8.5",
        "computation",
        "C8.5-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.5-C: Choose the correct dummy-variable statement.",
      promptLatex: "\\int_a^x f(t)\\,dt",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002833-a",
          label: "A",
          bodyMarkdown:
            "The integration variable inside $\\int_a^x f(t)\\,dt$ is a dummy variable."
        },
        {
          id: "00000007-0000-4000-8000-000000002833-b",
          label: "B",
          bodyMarkdown: "The dummy variable must always match the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000002833-c",
          label: "C",
          bodyMarkdown: "Changing $t$ to another dummy variable changes the function."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002833-a"]
      },
      hints: [
        "Classify the C8.5 First fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The upper limit is the active variable; $t$ is local to the integral.",
      solutionLatex: "\\text{dummy variable}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: [
        "C8",
        "C8.5",
        "computation",
        "C8.5-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.5-C: Fill the FTC I differentiation.",
      promptLatex: "\\frac{d}{dx}\\int_0^x\\cos t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028491",
            promptMarkdown: "Integrand.",
            acceptedLatex: ["f(t)=\\cos t"],
            hintMarkdown: "Identify the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000028492",
            promptMarkdown: "Upper limit.",
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is exactly the outer variable."
          },
          {
            id: "00000012-0000-4000-8000-000000028493",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\cos x"],
            hintMarkdown: "Substitute the upper limit into the integrand."
          }
        ]
      },
      hints: [
        "Classify the C8.5 First fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "No antiderivative needs to be written.",
      solutionLatex: "\\frac{d}{dx}\\int_0^x\\cos t\\,dt=\\cos x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: [
        "C8",
        "C8.5",
        "computation",
        "C8.5-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000284",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.5-C: Type the standard area-function definition.",
      promptLatex: "\\text{area function}",
      validation: {
        kind: "latex",
        acceptedLatex: ["F(x)=\\int_a^x f(t)\\,dt"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.5 First fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the accumulation function used in FTC I.",
      solutionLatex: "F(x)=\\int_a^x f(t)\\,dt",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ],
      tags: [
        "C8",
        "C8.5",
        "computation",
        "C8.5-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Type the second fundamental theorem formula.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(t)\\,dt=F(b)-F(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use any antiderivative $F$ of $f$.",
      solutionLatex: "\\int_a^b f(t)\\,dt=F(b)-F(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Evaluate $\\int_0^1x^2\\,dx$ as a decimal.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $F(x)=x^3/3$ and compute $F(1)-F(0)$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Choose the correct FTC II area warning.",
      promptLatex: "\\int_a^b f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002843-a",
          label: "A",
          bodyMarkdown:
            "The definite integral gives signed area unless the problem asks for total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002843-b",
          label: "B",
          bodyMarkdown:
            "The evaluation theorem automatically gives total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002843-c",
          label: "C",
          bodyMarkdown: "Signed area and total area are always the same."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002843-a"]
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Split and use absolute values for total area.",
      solutionLatex: "\\text{signed area}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Fill the FTC II evaluation.",
      promptLatex: "\\int_0^2 x\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028591",
            promptMarkdown: "Antiderivative.",
            acceptedLatex: ["\\frac{x^2}{2}"],
            hintMarkdown: "Find an antiderivative of $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000028592",
            promptMarkdown: "Endpoint subtraction.",
            acceptedLatex: ["\\frac{2^2}{2}-\\frac{0^2}{2}"],
            hintMarkdown: "Substitute upper and lower limits."
          },
          {
            id: "00000012-0000-4000-8000-000000028593",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Simplify."
          }
        ]
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The endpoint computation gives $2$.",
      solutionLatex: "\\int_0^2x\\,dx=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000285",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Type the FTC corollary for integrating a derivative.",
      promptLatex: "\\int_a^x f'(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^x f'(t)\\,dt=f(x)-f(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The integral records net change in $f$.",
      solutionLatex: "\\int_a^x f'(t)\\,dt=f(x)-f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Type the second fundamental theorem formula.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(t)\\,dt=F(b)-F(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use any antiderivative $F$ of $f$.",
      solutionLatex: "\\int_a^b f(t)\\,dt=F(b)-F(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Evaluate $\\int_0^1x^2\\,dx$ as a decimal.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $F(x)=x^3/3$ and compute $F(1)-F(0)$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Choose the correct FTC II area warning.",
      promptLatex: "\\int_a^b f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002853-a",
          label: "A",
          bodyMarkdown:
            "The definite integral gives signed area unless the problem asks for total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002853-b",
          label: "B",
          bodyMarkdown:
            "The evaluation theorem automatically gives total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002853-c",
          label: "C",
          bodyMarkdown: "Signed area and total area are always the same."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002853-a"]
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Split and use absolute values for total area.",
      solutionLatex: "\\text{signed area}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002854",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Fill the FTC II evaluation.",
      promptLatex: "\\int_0^2 x\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028691",
            promptMarkdown: "Antiderivative.",
            acceptedLatex: ["\\frac{x^2}{2}"],
            hintMarkdown: "Find an antiderivative of $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000028692",
            promptMarkdown: "Endpoint subtraction.",
            acceptedLatex: ["\\frac{2^2}{2}-\\frac{0^2}{2}"],
            hintMarkdown: "Substitute upper and lower limits."
          },
          {
            id: "00000012-0000-4000-8000-000000028693",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Simplify."
          }
        ]
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The endpoint computation gives $2$.",
      solutionLatex: "\\int_0^2x\\,dx=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002855",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000286",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-H: Type the FTC corollary for integrating a derivative.",
      promptLatex: "\\int_a^x f'(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^x f'(t)\\,dt=f(x)-f(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The integral records net change in $f$.",
      solutionLatex: "\\int_a^x f'(t)\\,dt=f(x)-f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ],
      tags: ["C8", "C8.6", "theorem", "C8.6-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-C: Type the second fundamental theorem formula.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^b f(t)\\,dt=F(b)-F(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use any antiderivative $F$ of $f$.",
      solutionLatex: "\\int_a^b f(t)\\,dt=F(b)-F(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: [
        "C8",
        "C8.6",
        "computation",
        "C8.6-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.6-C: Evaluate $\\int_0^1x^2\\,dx$ as a decimal.",
      promptLatex: "\\int_0^1 x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $F(x)=x^3/3$ and compute $F(1)-F(0)$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: [
        "C8",
        "C8.6",
        "computation",
        "C8.6-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.6-C: Choose the correct FTC II area warning.",
      promptLatex: "\\int_a^b f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002863-a",
          label: "A",
          bodyMarkdown:
            "The definite integral gives signed area unless the problem asks for total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002863-b",
          label: "B",
          bodyMarkdown:
            "The evaluation theorem automatically gives total geometric area."
        },
        {
          id: "00000007-0000-4000-8000-000000002863-c",
          label: "C",
          bodyMarkdown: "Signed area and total area are always the same."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002863-a"]
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Split and use absolute values for total area.",
      solutionLatex: "\\text{signed area}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: [
        "C8",
        "C8.6",
        "computation",
        "C8.6-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.6-C: Fill the FTC II evaluation.",
      promptLatex: "\\int_0^2 x\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028791",
            promptMarkdown: "Antiderivative.",
            acceptedLatex: ["\\frac{x^2}{2}"],
            hintMarkdown: "Find an antiderivative of $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000028792",
            promptMarkdown: "Endpoint subtraction.",
            acceptedLatex: ["\\frac{2^2}{2}-\\frac{0^2}{2}"],
            hintMarkdown: "Substitute upper and lower limits."
          },
          {
            id: "00000012-0000-4000-8000-000000028793",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["2"],
            hintMarkdown: "Simplify."
          }
        ]
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The endpoint computation gives $2$.",
      solutionLatex: "\\int_0^2x\\,dx=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: [
        "C8",
        "C8.6",
        "computation",
        "C8.6-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000287",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.6-C: Type the FTC corollary for integrating a derivative.",
      promptLatex: "\\int_a^x f'(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_a^x f'(t)\\,dt=f(x)-f(a)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.6 Second fundamental theorem task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The integral records net change in $f$.",
      solutionLatex: "\\int_a^x f'(t)\\,dt=f(x)-f(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ],
      tags: [
        "C8",
        "C8.6",
        "computation",
        "C8.6-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-D: Type the indefinite integral family notation.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int f(x)\\,dx=F(x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The $+C$ records all antiderivatives.",
      solutionLatex: "\\int f(x)\\,dx=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "definition",
        "C8.7-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.7-D: Enter the coefficient of $x^5$ in $\\int10x^4\\,dx$.",
      promptLatex: "\\int10x^4\\,dx",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$10x^5/5=2x^5$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "definition",
        "C8.7-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.7-D: Choose the correct constant-of-integration statement.",
      promptLatex: "\\int f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002873-a",
          label: "A",
          bodyMarkdown: "An indefinite integral needs the constant $+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000002873-b",
          label: "B",
          bodyMarkdown: "The constant is only needed for definite integrals."
        },
        {
          id: "00000007-0000-4000-8000-000000002873-c",
          label: "C",
          bodyMarkdown: "The constant can be ignored because it changes the derivative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002873-a"]
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "All antiderivatives differ by a constant.",
      solutionLatex: "+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "definition",
        "C8.7-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.7-D: Fill the term-by-term antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028891",
            promptMarkdown: "Antiderivative of $10x^4$.",
            acceptedLatex: ["2x^5"],
            hintMarkdown: "Use the power rule in reverse."
          },
          {
            id: "00000012-0000-4000-8000-000000028892",
            promptMarkdown: "Antiderivative of $8\\sin x$.",
            acceptedLatex: ["-8\\cos x"],
            hintMarkdown: "Differentiate $-\\cos x$ to get $\\sin x$."
          },
          {
            id: "00000012-0000-4000-8000-000000028893",
            promptMarkdown: "Antiderivative of $-9e^x$.",
            acceptedLatex: ["-9e^x"],
            hintMarkdown: "The derivative of $e^x$ is itself."
          }
        ]
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Add $C$ after integrating all terms.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "definition",
        "C8.7-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000288",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-D: Type the full antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x^5-8\\cos x-9e^x+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Differentiate to check all signs.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "definition",
        "C8.7-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-H: Type the indefinite integral family notation.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int f(x)\\,dx=F(x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The $+C$ records all antiderivatives.",
      solutionLatex: "\\int f(x)\\,dx=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.7-H: Enter the coefficient of $x^5$ in $\\int10x^4\\,dx$.",
      promptLatex: "\\int10x^4\\,dx",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$10x^5/5=2x^5$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.7-H: Choose the correct constant-of-integration statement.",
      promptLatex: "\\int f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002883-a",
          label: "A",
          bodyMarkdown: "An indefinite integral needs the constant $+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000002883-b",
          label: "B",
          bodyMarkdown: "The constant is only needed for definite integrals."
        },
        {
          id: "00000007-0000-4000-8000-000000002883-c",
          label: "C",
          bodyMarkdown: "The constant can be ignored because it changes the derivative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002883-a"]
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "All antiderivatives differ by a constant.",
      solutionLatex: "+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.7-H: Fill the term-by-term antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000028991",
            promptMarkdown: "Antiderivative of $10x^4$.",
            acceptedLatex: ["2x^5"],
            hintMarkdown: "Use the power rule in reverse."
          },
          {
            id: "00000012-0000-4000-8000-000000028992",
            promptMarkdown: "Antiderivative of $8\\sin x$.",
            acceptedLatex: ["-8\\cos x"],
            hintMarkdown: "Differentiate $-\\cos x$ to get $\\sin x$."
          },
          {
            id: "00000012-0000-4000-8000-000000028993",
            promptMarkdown: "Antiderivative of $-9e^x$.",
            acceptedLatex: ["-9e^x"],
            hintMarkdown: "The derivative of $e^x$ is itself."
          }
        ]
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Add $C$ after integrating all terms.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000289",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-H: Type the full antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x^5-8\\cos x-9e^x+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Differentiate to check all signs.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ],
      tags: ["C8", "C8.7", "theorem", "C8.7-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-C: Type the indefinite integral family notation.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int f(x)\\,dx=F(x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The $+C$ records all antiderivatives.",
      solutionLatex: "\\int f(x)\\,dx=F(x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "computation",
        "C8.7-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.7-C: Enter the coefficient of $x^5$ in $\\int10x^4\\,dx$.",
      promptLatex: "\\int10x^4\\,dx",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$10x^5/5=2x^5$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "computation",
        "C8.7-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.7-C: Choose the correct constant-of-integration statement.",
      promptLatex: "\\int f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002893-a",
          label: "A",
          bodyMarkdown: "An indefinite integral needs the constant $+C$."
        },
        {
          id: "00000007-0000-4000-8000-000000002893-b",
          label: "B",
          bodyMarkdown: "The constant is only needed for definite integrals."
        },
        {
          id: "00000007-0000-4000-8000-000000002893-c",
          label: "C",
          bodyMarkdown: "The constant can be ignored because it changes the derivative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002893-a"]
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "All antiderivatives differ by a constant.",
      solutionLatex: "+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "computation",
        "C8.7-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.7-C: Fill the term-by-term antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029091",
            promptMarkdown: "Antiderivative of $10x^4$.",
            acceptedLatex: ["2x^5"],
            hintMarkdown: "Use the power rule in reverse."
          },
          {
            id: "00000012-0000-4000-8000-000000029092",
            promptMarkdown: "Antiderivative of $8\\sin x$.",
            acceptedLatex: ["-8\\cos x"],
            hintMarkdown: "Differentiate $-\\cos x$ to get $\\sin x$."
          },
          {
            id: "00000012-0000-4000-8000-000000029093",
            promptMarkdown: "Antiderivative of $-9e^x$.",
            acceptedLatex: ["-9e^x"],
            hintMarkdown: "The derivative of $e^x$ is itself."
          }
        ]
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Add $C$ after integrating all terms.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "computation",
        "C8.7-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000290",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.7-C: Type the full antiderivative.",
      promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x^5-8\\cos x-9e^x+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.7 Indefinite integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Differentiate to check all signs.",
      solutionLatex: "2x^5-8\\cos x-9e^x+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ],
      tags: [
        "C8",
        "C8.7",
        "computation",
        "C8.7-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.8-H: Type the substitution rule for indefinite integrals.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int f(g(x))g'(x)\\,dx=F(g(x))+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.8 Substitution task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the reverse chain rule.",
      solutionLatex: "\\int f(g(x))g'(x)\\,dx=F(g(x))+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.8-H: Evaluate the substituted integral as a decimal.",
      promptLatex: "\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx",
      validation: {
        kind: "numeric",
        expected: 17.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.8 Substitution task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "With $u=1+x^3$, the limits are $1$ and $9$.",
      solutionLatex: "\\frac{52}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.8-H: Choose the correct definite-substitution habit.",
      promptLatex: "u=g(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002903-a",
          label: "A",
          bodyMarkdown:
            "For a definite substitution, change the limits or substitute back before evaluating."
        },
        {
          id: "00000007-0000-4000-8000-000000002903-b",
          label: "B",
          bodyMarkdown:
            "For a definite substitution, keep the old $x$-limits with the new $u$ integrand."
        },
        {
          id: "00000007-0000-4000-8000-000000002903-c",
          label: "C",
          bodyMarkdown: "Definite substitutions never require changing limits."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002903-a"]
      },
      hints: [
        "Classify the C8.8 Substitution task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Changing limits prevents mixing variables.",
      solutionLatex: "x=a,b\\Rightarrow u=g(a),g(b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.8-H: Fill the substitution.",
      promptLatex: "\\int(2x-3)\\cos(x^2-3x+4)\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029191",
            promptMarkdown: "Substitution.",
            acceptedLatex: ["u=x^2-3x+4"],
            hintMarkdown: "Choose the expression inside cosine."
          },
          {
            id: "00000012-0000-4000-8000-000000029192",
            promptMarkdown: "Differential.",
            acceptedLatex: ["du=(2x-3)\\,dx"],
            hintMarkdown: "Differentiate $u$."
          },
          {
            id: "00000012-0000-4000-8000-000000029193",
            promptMarkdown: "Final answer.",
            acceptedLatex: ["\\sin(x^2-3x+4)+C"],
            hintMarkdown: "Integrate $\\cos u$ and substitute back."
          }
        ]
      },
      hints: [
        "Classify the C8.8 Substitution task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The derivative of the inside is exactly present.",
      solutionLatex: "\\sin(x^2-3x+4)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000291",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.8-H: Type the symmetry result for an odd function on $[-a,a]$.",
      promptLatex: "f\\text{ odd}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_{-a}^a f(x)\\,dx=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.8 Substitution task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Positive and negative signed areas cancel.",
      solutionLatex: "\\int_{-a}^a f(x)\\,dx=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ],
      tags: ["C8", "C8.8", "theorem", "C8.8-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.8-C: Type the substitution rule for indefinite integrals.",
      promptLatex: "F'=f",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int f(g(x))g'(x)\\,dx=F(g(x))+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.8 Substitution task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the reverse chain rule.",
      solutionLatex: "\\int f(g(x))g'(x)\\,dx=F(g(x))+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: [
        "C8",
        "C8.8",
        "computation",
        "C8.8-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.8-C: Evaluate the substituted integral as a decimal.",
      promptLatex: "\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx",
      validation: {
        kind: "numeric",
        expected: 17.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.8 Substitution task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "With $u=1+x^3$, the limits are $1$ and $9$.",
      solutionLatex: "\\frac{52}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: [
        "C8",
        "C8.8",
        "computation",
        "C8.8-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.8-C: Choose the correct definite-substitution habit.",
      promptLatex: "u=g(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002913-a",
          label: "A",
          bodyMarkdown:
            "For a definite substitution, change the limits or substitute back before evaluating."
        },
        {
          id: "00000007-0000-4000-8000-000000002913-b",
          label: "B",
          bodyMarkdown:
            "For a definite substitution, keep the old $x$-limits with the new $u$ integrand."
        },
        {
          id: "00000007-0000-4000-8000-000000002913-c",
          label: "C",
          bodyMarkdown: "Definite substitutions never require changing limits."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002913-a"]
      },
      hints: [
        "Classify the C8.8 Substitution task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Changing limits prevents mixing variables.",
      solutionLatex: "x=a,b\\Rightarrow u=g(a),g(b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: [
        "C8",
        "C8.8",
        "computation",
        "C8.8-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.8-C: Fill the substitution.",
      promptLatex: "\\int(2x-3)\\cos(x^2-3x+4)\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029291",
            promptMarkdown: "Substitution.",
            acceptedLatex: ["u=x^2-3x+4"],
            hintMarkdown: "Choose the expression inside cosine."
          },
          {
            id: "00000012-0000-4000-8000-000000029292",
            promptMarkdown: "Differential.",
            acceptedLatex: ["du=(2x-3)\\,dx"],
            hintMarkdown: "Differentiate $u$."
          },
          {
            id: "00000012-0000-4000-8000-000000029293",
            promptMarkdown: "Final answer.",
            acceptedLatex: ["\\sin(x^2-3x+4)+C"],
            hintMarkdown: "Integrate $\\cos u$ and substitute back."
          }
        ]
      },
      hints: [
        "Classify the C8.8 Substitution task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The derivative of the inside is exactly present.",
      solutionLatex: "\\sin(x^2-3x+4)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: [
        "C8",
        "C8.8",
        "computation",
        "C8.8-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000292",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.8-C: Type the symmetry result for an odd function on $[-a,a]$.",
      promptLatex: "f\\text{ odd}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int_{-a}^a f(x)\\,dx=0"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.8 Substitution task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Positive and negative signed areas cancel.",
      solutionLatex: "\\int_{-a}^a f(x)\\,dx=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ],
      tags: [
        "C8",
        "C8.8",
        "computation",
        "C8.8-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C8.9-H: Type the integration-by-parts formula.",
      promptLatex: "\\text{parts}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int u\\,dv=uv-\\int v\\,du"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.9 Integration by parts task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The formula comes from the product rule.",
      solutionLatex: "\\int u\\,dv=uv-\\int v\\,du",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      tags: ["C8", "C8.9", "theorem", "C8.9-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C8.9-H: Enter the coefficient of $xe^{2x}$ in the by-parts result.",
      promptLatex: "\\int xe^{2x}\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.5,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.9 Integration by parts task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The result begins $\\frac12xe^{2x}$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      tags: ["C8", "C8.9", "theorem", "C8.9-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000293",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C8.9-H: Choose the standard by-parts setup.",
      promptLatex: "\\int xe^{2x}\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002923-a",
          label: "A",
          bodyMarkdown: "Choose $u=x$ and $dv=e^{2x}\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002923-b",
          label: "B",
          bodyMarkdown:
            "Choose $u=e^{2x}$ and $dv=x\\,dx$ because exponentials always go in $u$."
        },
        {
          id: "00000007-0000-4000-8000-000000002923-c",
          label: "C",
          bodyMarkdown:
            "Choose $u=xe^{2x}$ and $dv=dx$ to avoid differentiating anything."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002923-a"]
      },
      hints: [
        "Classify the C8.9 Integration by parts task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Differentiating $x$ simplifies the problem.",
      solutionLatex: "u=x,\\quad dv=e^{2x}\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ],
      tags: ["C8", "C8.9", "theorem", "C8.9-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.9-C: Type the integration-by-parts formula.",
      promptLatex: "\\text{parts}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\int u\\,dv=uv-\\int v\\,du"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.9 Integration by parts task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The formula comes from the product rule.",
      solutionLatex: "\\int u\\,dv=uv-\\int v\\,du",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: [
        "C8",
        "C8.9",
        "computation",
        "C8.9-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C8.9-C: Enter the coefficient of $xe^{2x}$ in the by-parts result.",
      promptLatex: "\\int xe^{2x}\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.5,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.9 Integration by parts task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The result begins $\\frac12xe^{2x}$.",
      solutionLatex: "\\frac12",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: [
        "C8",
        "C8.9",
        "computation",
        "C8.9-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.9-C: Choose the standard by-parts setup.",
      promptLatex: "\\int xe^{2x}\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002933-a",
          label: "A",
          bodyMarkdown: "Choose $u=x$ and $dv=e^{2x}\\,dx$."
        },
        {
          id: "00000007-0000-4000-8000-000000002933-b",
          label: "B",
          bodyMarkdown:
            "Choose $u=e^{2x}$ and $dv=x\\,dx$ because exponentials always go in $u$."
        },
        {
          id: "00000007-0000-4000-8000-000000002933-c",
          label: "C",
          bodyMarkdown:
            "Choose $u=xe^{2x}$ and $dv=dx$ to avoid differentiating anything."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002933-a"]
      },
      hints: [
        "Classify the C8.9 Integration by parts task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Differentiating $x$ simplifies the problem.",
      solutionLatex: "u=x,\\quad dv=e^{2x}\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: [
        "C8",
        "C8.9",
        "computation",
        "C8.9-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.9-C: Fill the by-parts computation.",
      promptLatex: "\\int xe^{2x}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029491",
            promptMarkdown: "Choice of $u$ and $dv$.",
            acceptedLatex: ["u=x,\\ dv=e^{2x}\\,dx"],
            hintMarkdown: "Differentiate the polynomial and integrate the exponential."
          },
          {
            id: "00000012-0000-4000-8000-000000029492",
            promptMarkdown: "Antiderivative $v$.",
            acceptedLatex: ["v=\\frac12e^{2x}"],
            hintMarkdown: "Integrate $e^{2x}$."
          },
          {
            id: "00000012-0000-4000-8000-000000029493",
            promptMarkdown: "Final antiderivative.",
            acceptedLatex: [
              "\\frac12xe^{2x}-\\frac14e^{2x}+C",
              "\\frac{1}{2}xe^{2x}-\\frac{1}{4}e^{2x}+C"
            ],
            hintMarkdown: "Apply $uv-\\int v\\,du$."
          }
        ]
      },
      hints: [
        "Classify the C8.9 Integration by parts task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Differentiate the answer to confirm it returns $xe^{2x}$.",
      solutionLatex: "\\frac12xe^{2x}-\\frac14e^{2x}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: [
        "C8",
        "C8.9",
        "computation",
        "C8.9-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000294",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.9-C: Type the completed by-parts result.",
      promptLatex: "\\int xe^{2x}\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac12xe^{2x}-\\frac14e^{2x}+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.9 Integration by parts task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the notes' model example.",
      solutionLatex: "\\frac12xe^{2x}-\\frac14e^{2x}+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ],
      tags: [
        "C8",
        "C8.9",
        "computation",
        "C8.9-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.10-D: Type the definition of an improper integral over $[a,\\infty)$.",
      promptLatex: "\\int_a^\\infty f(x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Convergence means this limit exists as a finite number.",
      solutionLatex:
        "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "definition",
        "C8.10-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C8.10-D: Evaluate $\\int_0^\\infty\\frac{1}{1+x^2}\\,dx$ as a decimal.",
      promptLatex: "\\int_0^\\infty\\frac{1}{1+x^2}\\,dx",
      validation: {
        kind: "numeric",
        expected: 1.570796,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The antiderivative is $\\tan^{-1}x$.",
      solutionLatex: "\\frac{\\pi}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "definition",
        "C8.10-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.10-D: Choose the p-integral convergence rule.",
      promptLatex: "\\int_1^\\infty \\frac1{x^p}\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002943-a",
          label: "A",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p>1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002943-b",
          label: "B",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p<1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002943-c",
          label: "C",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges for every positive $p$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002943-a"]
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The case $p=1$ is the divergent logarithmic case.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "definition",
        "C8.10-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.10-D: Fill the improper-integral calculation.",
      promptLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029591",
            promptMarkdown: "Defining limit.",
            acceptedLatex: ["\\lim_{R\\to\\infty}\\int_1^R\\frac1{x^2}\\,dx"],
            hintMarkdown: "Replace $\\infty$ by $R$."
          },
          {
            id: "00000012-0000-4000-8000-000000029592",
            promptMarkdown: "Endpoint expression.",
            acceptedLatex: ["\\left[-\\frac1x\\right]_1^R"],
            hintMarkdown: "An antiderivative of $x^{-2}$ is $-x^{-1}$."
          },
          {
            id: "00000012-0000-4000-8000-000000029593",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["1"],
            hintMarkdown: "$-1/R\\to0$ as $R\\to\\infty$."
          }
        ]
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The finite limit means the improper integral converges.",
      solutionLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "definition",
        "C8.10-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000295",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.10-D: Type the condition on $p$ for convergence.",
      promptLatex: "\\int_1^\\infty\\frac1{x^p}\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["p>1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "It diverges when $p\\le1$.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "definition",
        "C8.10-D",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000002951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.10-H: Type the definition of an improper integral over $[a,\\infty)$.",
      promptLatex: "\\int_a^\\infty f(x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Convergence means this limit exists as a finite number.",
      solutionLatex:
        "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C8.10-H: Evaluate $\\int_0^\\infty\\frac{1}{1+x^2}\\,dx$ as a decimal.",
      promptLatex: "\\int_0^\\infty\\frac{1}{1+x^2}\\,dx",
      validation: {
        kind: "numeric",
        expected: 1.570796,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The antiderivative is $\\tan^{-1}x$.",
      solutionLatex: "\\frac{\\pi}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.10-H: Choose the p-integral convergence rule.",
      promptLatex: "\\int_1^\\infty \\frac1{x^p}\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002953-a",
          label: "A",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p>1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002953-b",
          label: "B",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p<1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002953-c",
          label: "C",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges for every positive $p$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002953-a"]
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The case $p=1$ is the divergent logarithmic case.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.10-H: Fill the improper-integral calculation.",
      promptLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029691",
            promptMarkdown: "Defining limit.",
            acceptedLatex: ["\\lim_{R\\to\\infty}\\int_1^R\\frac1{x^2}\\,dx"],
            hintMarkdown: "Replace $\\infty$ by $R$."
          },
          {
            id: "00000012-0000-4000-8000-000000029692",
            promptMarkdown: "Endpoint expression.",
            acceptedLatex: ["\\left[-\\frac1x\\right]_1^R"],
            hintMarkdown: "An antiderivative of $x^{-2}$ is $-x^{-1}$."
          },
          {
            id: "00000012-0000-4000-8000-000000029693",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["1"],
            hintMarkdown: "$-1/R\\to0$ as $R\\to\\infty$."
          }
        ]
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The finite limit means the improper integral converges.",
      solutionLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000296",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.10-H: Type the condition on $p$ for convergence.",
      promptLatex: "\\int_1^\\infty\\frac1{x^p}\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["p>1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "It diverges when $p\\le1$.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ],
      tags: ["C8", "C8.10", "theorem", "C8.10-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000002961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.10-C: Type the definition of an improper integral over $[a,\\infty)$.",
      promptLatex: "\\int_a^\\infty f(x)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Convergence means this limit exists as a finite number.",
      solutionLatex:
        "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "computation",
        "C8.10-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C8.10-C: Evaluate $\\int_0^\\infty\\frac{1}{1+x^2}\\,dx$ as a decimal.",
      promptLatex: "\\int_0^\\infty\\frac{1}{1+x^2}\\,dx",
      validation: {
        kind: "numeric",
        expected: 1.570796,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The antiderivative is $\\tan^{-1}x$.",
      solutionLatex: "\\frac{\\pi}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "computation",
        "C8.10-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.10-C: Choose the p-integral convergence rule.",
      promptLatex: "\\int_1^\\infty \\frac1{x^p}\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002963-a",
          label: "A",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p>1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002963-b",
          label: "B",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p<1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002963-c",
          label: "C",
          bodyMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges for every positive $p$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002963-a"]
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The case $p=1$ is the divergent logarithmic case.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "computation",
        "C8.10-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.10-C: Fill the improper-integral calculation.",
      promptLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029791",
            promptMarkdown: "Defining limit.",
            acceptedLatex: ["\\lim_{R\\to\\infty}\\int_1^R\\frac1{x^2}\\,dx"],
            hintMarkdown: "Replace $\\infty$ by $R$."
          },
          {
            id: "00000012-0000-4000-8000-000000029792",
            promptMarkdown: "Endpoint expression.",
            acceptedLatex: ["\\left[-\\frac1x\\right]_1^R"],
            hintMarkdown: "An antiderivative of $x^{-2}$ is $-x^{-1}$."
          },
          {
            id: "00000012-0000-4000-8000-000000029793",
            promptMarkdown: "Integral value.",
            acceptedLatex: ["1"],
            hintMarkdown: "$-1/R\\to0$ as $R\\to\\infty$."
          }
        ]
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The finite limit means the improper integral converges.",
      solutionLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "computation",
        "C8.10-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000297",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.10-C: Type the condition on $p$ for convergence.",
      promptLatex: "\\int_1^\\infty\\frac1{x^p}\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["p>1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.10 Improper integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "It diverges when $p\\le1$.",
      solutionLatex: "p>1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ],
      tags: [
        "C8",
        "C8.10",
        "computation",
        "C8.10-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000002971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C8.11-H: Type the convergence direction of the comparison test.",
      promptLatex: "0\\le f\\le g",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.11 Comparison tests task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A smaller non-negative area is finite if the larger comparison area is finite.",
      solutionLatex:
        "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      tags: ["C8", "C8.11", "theorem", "C8.11-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C8.11-H: Enter $1$ if comparison with $1/x^2$ proves convergence, and $0$ otherwise.",
      promptLatex: "\\int_1^\\infty\\frac{1}{x^2+x}\\,dx",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.11 Comparison tests task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "For $x\\ge1$, $1/(x^2+x)\\le1/x^2$, and $\\int_1^\\infty1/x^2\\,dx$ converges.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      tags: ["C8", "C8.11", "theorem", "C8.11-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000298",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C8.11-H: Choose the limit-comparison condition.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002973-a",
          label: "A",
          bodyMarkdown:
            "If $\\lim_{x\\to\\infty}f(x)/g(x)=L$ with $0<L<\\infty$, the two integrals share convergence behaviour."
        },
        {
          id: "00000007-0000-4000-8000-000000002973-b",
          label: "B",
          bodyMarkdown: "Limit comparison works only when the limit is $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000002973-c",
          label: "C",
          bodyMarkdown: "Limit comparison proves every rational integral converges."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002973-a"]
      },
      hints: [
        "Classify the C8.11 Comparison tests task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A positive finite limit means the functions have the same long-run size.",
      solutionLatex: "0<L<\\infty",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ],
      tags: ["C8", "C8.11", "theorem", "C8.11-H", "exam-style", "authored-c8-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.11-C: Type the convergence direction of the comparison test.",
      promptLatex: "0\\le f\\le g",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.11 Comparison tests task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A smaller non-negative area is finite if the larger comparison area is finite.",
      solutionLatex:
        "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: [
        "C8",
        "C8.11",
        "computation",
        "C8.11-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C8.11-C: Enter $1$ if comparison with $1/x^2$ proves convergence, and $0$ otherwise.",
      promptLatex: "\\int_1^\\infty\\frac{1}{x^2+x}\\,dx",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.11 Comparison tests task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "For $x\\ge1$, $1/(x^2+x)\\le1/x^2$, and $\\int_1^\\infty1/x^2\\,dx$ converges.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: [
        "C8",
        "C8.11",
        "computation",
        "C8.11-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.11-C: Choose the limit-comparison condition.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002983-a",
          label: "A",
          bodyMarkdown:
            "If $\\lim_{x\\to\\infty}f(x)/g(x)=L$ with $0<L<\\infty$, the two integrals share convergence behaviour."
        },
        {
          id: "00000007-0000-4000-8000-000000002983-b",
          label: "B",
          bodyMarkdown: "Limit comparison works only when the limit is $0$."
        },
        {
          id: "00000007-0000-4000-8000-000000002983-c",
          label: "C",
          bodyMarkdown: "Limit comparison proves every rational integral converges."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002983-a"]
      },
      hints: [
        "Classify the C8.11 Comparison tests task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A positive finite limit means the functions have the same long-run size.",
      solutionLatex: "0<L<\\infty",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: [
        "C8",
        "C8.11",
        "computation",
        "C8.11-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.11-C: Fill the direct comparison proof of convergence.",
      promptLatex: "\\int_1^\\infty\\frac{1}{x^3+1}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000029991",
            promptMarkdown: "Denominator inequality.",
            acceptedLatex: ["x^3+1>x^3"],
            hintMarkdown: "Compare denominators for $x>1$."
          },
          {
            id: "00000012-0000-4000-8000-000000029992",
            promptMarkdown: "Integrand inequality.",
            acceptedLatex: ["\\frac{1}{x^3+1}<\\frac1{x^3}"],
            hintMarkdown: "Larger positive denominator gives smaller reciprocal."
          },
          {
            id: "00000012-0000-4000-8000-000000029993",
            promptMarkdown: "Conclusion.",
            acceptedLatex: ["\\text{converges}"],
            hintMarkdown: "$\\int_1^\\infty1/x^3\\,dx$ is a convergent p-integral."
          }
        ]
      },
      hints: [
        "Classify the C8.11 Comparison tests task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Comparison with $1/x^3$ proves convergence.",
      solutionLatex: "\\int_1^\\infty\\frac{1}{x^3+1}\\,dx\\text{ converges}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: [
        "C8",
        "C8.11",
        "computation",
        "C8.11-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000299",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C8.11-C: Type the positive finite limit condition for limit comparison.",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L",
      validation: {
        kind: "latex",
        acceptedLatex: ["0<L<\\infty"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.11 Comparison tests task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This is the hypothesis that gives matching convergence behaviour.",
      solutionLatex: "0<L<\\infty",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ],
      tags: [
        "C8",
        "C8.11",
        "computation",
        "C8.11-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C8.12-A: Type the derivative of an accumulation function.",
      promptLatex: "F(x)=\\int_a^x f(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["F'(x)=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.12 Functions defined by integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is FTC I applied to an integral-defined function.",
      solutionLatex: "F'(x)=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "application",
        "C8.12-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C8.12-A: Enter $G'(1)$.",
      promptLatex: "G(x)=\\int_0^{x^2}t^3\\,dt",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.12 Functions defined by integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$G'(x)=(x^2)^3(2x)=2x^7$, so $G'(1)=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "application",
        "C8.12-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000300",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C8.12-A: Choose the correct variable-limit derivative method.",
      promptLatex: "\\int_0^{g(x)} f(t)\\,dt",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002993-a",
          label: "A",
          bodyMarkdown: "Use FTC I, then multiply by the derivative of the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000002993-b",
          label: "B",
          bodyMarkdown: "Ignore the derivative of the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000002993-c",
          label: "C",
          bodyMarkdown: "Differentiate the dummy variable $t$ with respect to $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002993-a"]
      },
      hints: [
        "Classify the C8.12 Functions defined by integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the chain rule after FTC I.",
      solutionLatex: "f(g(x))g'(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "application",
        "C8.12-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.12-C: Type the derivative of an accumulation function.",
      promptLatex: "F(x)=\\int_a^x f(t)\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["F'(x)=f(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.12 Functions defined by integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is FTC I applied to an integral-defined function.",
      solutionLatex: "F'(x)=f(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "computation",
        "C8.12-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C8.12-C: Enter $G'(1)$.",
      promptLatex: "G(x)=\\int_0^{x^2}t^3\\,dt",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.12 Functions defined by integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$G'(x)=(x^2)^3(2x)=2x^7$, so $G'(1)=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "computation",
        "C8.12-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C8.12-C: Choose the correct variable-limit derivative method.",
      promptLatex: "\\int_0^{g(x)} f(t)\\,dt",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003003-a",
          label: "A",
          bodyMarkdown: "Use FTC I, then multiply by the derivative of the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000003003-b",
          label: "B",
          bodyMarkdown: "Ignore the derivative of the upper limit."
        },
        {
          id: "00000007-0000-4000-8000-000000003003-c",
          label: "C",
          bodyMarkdown: "Differentiate the dummy variable $t$ with respect to $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003003-a"]
      },
      hints: [
        "Classify the C8.12 Functions defined by integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "This is the chain rule after FTC I.",
      solutionLatex: "f(g(x))g'(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "computation",
        "C8.12-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C8.12-C: Fill the variable-limit derivative.",
      promptLatex: "\\frac{d}{dx}\\int_1^{x^2}\\cos t\\,dt",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000030191",
            promptMarkdown: "FTC I part.",
            acceptedLatex: ["\\cos(x^2)"],
            hintMarkdown: "Substitute the upper limit into the integrand."
          },
          {
            id: "00000012-0000-4000-8000-000000030192",
            promptMarkdown: "Chain-rule factor.",
            acceptedLatex: ["2x"],
            hintMarkdown: "Differentiate $x^2$."
          },
          {
            id: "00000012-0000-4000-8000-000000030193",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["2x\\cos(x^2)"],
            hintMarkdown: "Multiply the two factors."
          }
        ]
      },
      hints: [
        "Classify the C8.12 Functions defined by integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The lower limit is constant, so it contributes no term.",
      solutionLatex: "2x\\cos(x^2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "computation",
        "C8.12-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000301",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C8.12-C: Type the derivative.",
      promptLatex: "\\frac{d}{dx}\\int_1^{x^2}\\cos t\\,dt",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x\\cos(x^2)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.12 Functions defined by integrals task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use FTC I with the chain rule.",
      solutionLatex: "2x\\cos(x^2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ],
      tags: [
        "C8",
        "C8.12",
        "computation",
        "C8.12-C",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "C8.13-A: Type the Maple-style command for the indefinite integral of $x^2$.",
      promptLatex: "\\int x^2\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{int}(x^2,x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.13 Maple notes task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Maple uses $\\texttt{int}(f(x),x)$ for indefinite integrals.",
      solutionLatex: "\\texttt{int}(x^2,x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      tags: [
        "C8",
        "C8.13",
        "application",
        "C8.13-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C8.13-A: Enter $1$ if $\\texttt{evalf}$ is used for a decimal approximation in the notes.",
      promptLatex: "\\texttt{evalf}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.13 Maple notes task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The notes use $\\texttt{evalf}$ after Maple leaves an integral unevaluated.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      tags: [
        "C8",
        "C8.13",
        "application",
        "C8.13-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000302",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C8.13-A: Choose the Maple-style definite-integral command.",
      promptLatex: "\\int_a^b f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003013-a",
          label: "A",
          bodyMarkdown:
            "$\\texttt{int}(f(x),x=a..b)$ is the Maple-style command for a definite integral."
        },
        {
          id: "00000007-0000-4000-8000-000000003013-b",
          label: "B",
          bodyMarkdown: "$\\texttt{int}(f(x),a,b)$ is the syntax used in the notes."
        },
        {
          id: "00000007-0000-4000-8000-000000003013-c",
          label: "C",
          bodyMarkdown:
            "$\\texttt{evalf}(f,x)$ is the syntax for exact definite integration."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003013-a"]
      },
      hints: [
        "Classify the C8.13 Maple notes task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The variable range is written as $x=a..b$.",
      solutionLatex: "\\texttt{int}(f(x),x=a..b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ],
      tags: [
        "C8",
        "C8.13",
        "application",
        "C8.13-A",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C8.P-Q: Type the C8 mixed-integration checklist.",
      promptLatex: "C8\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{classify}\\to\\text{setup}\\to\\text{evaluate}\\to\\text{check}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Classify the C8.P Problems for Chapter 8 task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Classify the task before choosing FTC, substitution, parts, or a convergence test.",
      solutionLatex:
        "\\text{classify}\\to\\text{setup}\\to\\text{evaluate}\\to\\text{check}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      tags: [
        "C8",
        "C8.P",
        "computation",
        "C8.P-Q",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown: "C8.P-Q: As a C8 review, enter $\\int_0^1x^2\\,dx$ as a decimal.",
      promptLatex: "\\int_0^1x^2\\,dx",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "Classify the C8.P Problems for Chapter 8 task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This appears both as a Riemann-sum result and an FTC II computation.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      tags: [
        "C8",
        "C8.P",
        "computation",
        "C8.P-Q",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000013",
      subTopicId: "00000003-0000-4000-8000-000000000303",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C8.P-Q: Choose the safest mixed-problem habit.",
      promptLatex: "\\text{Chapter 8 strategy}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003023-a",
          label: "A",
          bodyMarkdown:
            "First decide whether the task asks for area, a derivative, an antiderivative, a value, or convergence."
        },
        {
          id: "00000007-0000-4000-8000-000000003023-b",
          label: "B",
          bodyMarkdown: "Always start with integration by parts."
        },
        {
          id: "00000007-0000-4000-8000-000000003023-c",
          label: "C",
          bodyMarkdown: "Always convert every problem into a Riemann sum."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003023-a"]
      },
      hints: [
        "Classify the C8.P Problems for Chapter 8 task: a Riemann sum, an area interpretation, an FTC evaluation, an integration technique, or a convergence test.",
        "Set up the matching machinery - choose a substitution, split into parts, or write the comparison; keep the differential and limits attached.",
        "Evaluate and finish in the right form: a definite value, or an antiderivative with + C. Type integrals in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The problem type determines the correct integration tool.",
      solutionLatex: "\\text{classify first}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ],
      tags: [
        "C8",
        "C8.P",
        "computation",
        "C8.P-Q",
        "exam-style",
        "authored-c8-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      title: "C8 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002714",
        "00000007-0000-4000-8000-000000002715",
        "00000007-0000-4000-8000-000000002721"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ],
      tags: ["C8", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000108",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "integration-technique",
      title: "C8: Integration Technique Trainer",
      promptMarkdown:
        "Use the integration technique trainer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000109",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "riemann-sum",
      title: "C8: Riemann Sum Lab",
      promptMarkdown:
        "Use the riemann sum lab to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000110",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-riemann",
      title: "C8: c8 riemann",
      promptMarkdown:
        "Use the c8 riemann to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000111",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-darboux",
      title: "C8: c8 darboux",
      promptMarkdown:
        "Use the c8 darboux to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000112",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-signed-area",
      title: "C8: c8 signed area",
      promptMarkdown:
        "Use the c8 signed area to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000113",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-additivity",
      title: "C8: c8 additivity",
      promptMarkdown:
        "Use the c8 additivity to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000114",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-ftc1",
      title: "C8: c8 ftc1",
      promptMarkdown:
        "Use the c8 ftc1 to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000115",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-ftc2",
      title: "C8: c8 ftc2",
      promptMarkdown:
        "Use the c8 ftc2 to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000116",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-indefinite",
      title: "C8: c8 indefinite",
      promptMarkdown:
        "Use the c8 indefinite to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000117",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-substitution",
      title: "C8: c8 substitution",
      promptMarkdown:
        "Use the c8 substitution to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000118",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-by-parts",
      title: "C8: c8 by parts",
      promptMarkdown:
        "Use the c8 by parts to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000119",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-improper",
      title: "C8: c8 improper",
      promptMarkdown:
        "Use the c8 improper to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000120",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-comparison",
      title: "C8: c8 comparison",
      promptMarkdown:
        "Use the c8 comparison to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000121",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "c8-integral-function",
      title: "C8: c8 integral function",
      promptMarkdown:
        "Use the c8 integral function to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000122",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C8",
      topicId: "00000002-0000-4000-8000-000000000013",
      widgetKey: "maple-sandbox",
      title: "C8: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8",
          note: "C8"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002711",
      title: "C8.1-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002712",
      title: "C8.1-D C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002713",
      title: "C8.1-D C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002714",
      title: "C8.1-D C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002715",
      title: "C8.1-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002721",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002722",
      title: "C8.1-T C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002723",
      title: "C8.1-T C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002724",
      title: "C8.1-T C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002725",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002731",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002732",
      title: "C8.1-T C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002733",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002733",
      title: "C8.1-T C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002734",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002734",
      title: "C8.1-T C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002735",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002735",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002741",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002742",
      title: "C8.1-T C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002743",
      title: "C8.1-T C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002744",
      title: "C8.1-T C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002745",
      title: "C8.1-T C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002751",
      title: "C8.1-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002752",
      title: "C8.1-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002753",
      title: "C8.1-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002754",
      title: "C8.1-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002755",
      title: "C8.1-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.1",
          note: "C8.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002761",
      title: "C8.2-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002762",
      title: "C8.2-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002763",
      title: "C8.2-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002771",
      title: "C8.2-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002772",
      title: "C8.2-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002773",
      title: "C8.2-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002774",
      title: "C8.2-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002775",
      title: "C8.2-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.2",
          note: "C8.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002781",
      title: "C8.3-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002782",
      title: "C8.3-D C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002783",
      title: "C8.3-D C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002784",
      title: "C8.3-D C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002785",
      title: "C8.3-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002791",
      title: "C8.3-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002792",
      title: "C8.3-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002793",
      title: "C8.3-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002794",
      title: "C8.3-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002795",
      title: "C8.3-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.3",
          note: "C8.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002801",
      title: "C8.4-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002802",
      title: "C8.4-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002803",
      title: "C8.4-H C8 answer help",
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
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002804",
      title: "C8.4-H C8 answer help",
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
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002805",
      title: "C8.4-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002811",
      title: "C8.4-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002812",
      title: "C8.4-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002813",
      title: "C8.4-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002814",
      title: "C8.4-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002815",
      title: "C8.4-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.4",
          note: "C8.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002821",
      title: "C8.5-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002822",
      title: "C8.5-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002823",
      title: "C8.5-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002824",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002824",
      title: "C8.5-H C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002825",
      title: "C8.5-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002831",
      title: "C8.5-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002832",
      title: "C8.5-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002833",
      title: "C8.5-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002834",
      title: "C8.5-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002835",
      title: "C8.5-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.5",
          note: "C8.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002841",
      title: "C8.6-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002842",
      title: "C8.6-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002843",
      title: "C8.6-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002844",
      title: "C8.6-H C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002845",
      title: "C8.6-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002851",
      title: "C8.6-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002852",
      title: "C8.6-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002853",
      title: "C8.6-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002854",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002854",
      title: "C8.6-H C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002855",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002855",
      title: "C8.6-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002861",
      title: "C8.6-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002862",
      title: "C8.6-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002863",
      title: "C8.6-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002864",
      title: "C8.6-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002865",
      title: "C8.6-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.6",
          note: "C8.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002871",
      title: "C8.7-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002872",
      title: "C8.7-D C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002873",
      title: "C8.7-D C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002874",
      title: "C8.7-D C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002875",
      title: "C8.7-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002881",
      title: "C8.7-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002882",
      title: "C8.7-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002883",
      title: "C8.7-H C8 answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002884",
      title: "C8.7-H C8 answer help",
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
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002885",
      title: "C8.7-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input.",
        "Mixing vector components with scalar magnitudes."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002891",
      title: "C8.7-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002892",
      title: "C8.7-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002893",
      title: "C8.7-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002894",
      title: "C8.7-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002895",
      title: "C8.7-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.7",
          note: "C8.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002901",
      title: "C8.8-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002902",
      title: "C8.8-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002903",
      title: "C8.8-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002904",
      title: "C8.8-H C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002905",
      title: "C8.8-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002911",
      title: "C8.8-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002912",
      title: "C8.8-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002913",
      title: "C8.8-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002914",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002914",
      title: "C8.8-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002915",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002915",
      title: "C8.8-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.8",
          note: "C8.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002921",
      title: "C8.9-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002922",
      title: "C8.9-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002923",
      title: "C8.9-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002931",
      title: "C8.9-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002932",
      title: "C8.9-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002933",
      title: "C8.9-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002934",
      title: "C8.9-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002935",
      title: "C8.9-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.9",
          note: "C8.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002941",
      title: "C8.10-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002942",
      title: "C8.10-D C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002943",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002943",
      title: "C8.10-D C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002944",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002944",
      title: "C8.10-D C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002945",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002945",
      title: "C8.10-D C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002951",
      title: "C8.10-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002952",
      title: "C8.10-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002953",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002953",
      title: "C8.10-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002954",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002954",
      title: "C8.10-H C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002955",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002955",
      title: "C8.10-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002961",
      title: "C8.10-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002962",
      title: "C8.10-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002963",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002963",
      title: "C8.10-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002964",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002964",
      title: "C8.10-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002965",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002965",
      title: "C8.10-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.10",
          note: "C8.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002971",
      title: "C8.11-H C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002972",
      title: "C8.11-H C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002973",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002973",
      title: "C8.11-H C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002981",
      title: "C8.11-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002982",
      title: "C8.11-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002983",
      title: "C8.11-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002984",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002984",
      title: "C8.11-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002985",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002985",
      title: "C8.11-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.11",
          note: "C8.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002991",
      title: "C8.12-A C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002992",
      title: "C8.12-A C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002993",
      title: "C8.12-A C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003001",
      title: "C8.12-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003002",
      title: "C8.12-C C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003003",
      title: "C8.12-C C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003004",
      title: "C8.12-C C8 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003005",
      title: "C8.12-C C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.12",
          note: "C8.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003011",
      title: "C8.13-A C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003012",
      title: "C8.13-A C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003013",
      title: "C8.13-A C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.13",
          note: "C8.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003021",
      title: "C8.P-Q C8 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003022",
      title: "C8.P-Q C8 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003023",
      title: "C8.P-Q C8 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C8.P",
          note: "C8.P-Q"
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
    id: "00000008-0000-4000-8000-000000000013",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c8-boss",
    title: "C8 Boss Fight: Integration",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000013",
    questionIds: [
      "00000007-0000-4000-8000-000000002711",
      "00000007-0000-4000-8000-000000002712",
      "00000007-0000-4000-8000-000000002713",
      "00000007-0000-4000-8000-000000002715",
      "00000007-0000-4000-8000-000000002721",
      "00000007-0000-4000-8000-000000002722",
      "00000007-0000-4000-8000-000000002723",
      "00000007-0000-4000-8000-000000002725",
      "00000007-0000-4000-8000-000000002731",
      "00000007-0000-4000-8000-000000002732"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000014"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C8",
        note: "C8"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C8.1-D#272",
      code: "C8.1-D",
      chapterCode: "C8",
      sectionCode: "C8.1",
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
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-riemann",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002711",
        "00000007-0000-4000-8000-000000002712",
        "00000007-0000-4000-8000-000000002713",
        "00000007-0000-4000-8000-000000002715"
      ]
    },
    {
      leafKey: "C8.1-T#273",
      code: "C8.1-T",
      chapterCode: "C8",
      sectionCode: "C8.1",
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
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-riemann",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002721",
        "00000007-0000-4000-8000-000000002722",
        "00000007-0000-4000-8000-000000002723",
        "00000007-0000-4000-8000-000000002725"
      ]
    },
    {
      leafKey: "C8.1-T#274",
      code: "C8.1-T",
      chapterCode: "C8",
      sectionCode: "C8.1",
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
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-riemann",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002731",
        "00000007-0000-4000-8000-000000002732",
        "00000007-0000-4000-8000-000000002733",
        "00000007-0000-4000-8000-000000002735"
      ]
    },
    {
      leafKey: "C8.1-T#275",
      code: "C8.1-T",
      chapterCode: "C8",
      sectionCode: "C8.1",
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
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-riemann",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002741",
        "00000007-0000-4000-8000-000000002742",
        "00000007-0000-4000-8000-000000002743",
        "00000007-0000-4000-8000-000000002745"
      ]
    },
    {
      leafKey: "C8.1-C#276",
      code: "C8.1-C",
      chapterCode: "C8",
      sectionCode: "C8.1",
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
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-riemann",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002751",
        "00000007-0000-4000-8000-000000002752",
        "00000007-0000-4000-8000-000000002753",
        "00000007-0000-4000-8000-000000002755"
      ]
    },
    {
      leafKey: "C8.2-H#277",
      code: "C8.2-H",
      chapterCode: "C8",
      sectionCode: "C8.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c8-darboux",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002761",
        "00000007-0000-4000-8000-000000002762",
        "00000007-0000-4000-8000-000000002763"
      ]
    },
    {
      leafKey: "C8.2-C#278",
      code: "C8.2-C",
      chapterCode: "C8",
      sectionCode: "C8.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773",
        "00000007-0000-4000-8000-000000002774",
        "00000007-0000-4000-8000-000000002775"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-darboux",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002771",
        "00000007-0000-4000-8000-000000002772",
        "00000007-0000-4000-8000-000000002773",
        "00000007-0000-4000-8000-000000002775"
      ]
    },
    {
      leafKey: "C8.3-D#279",
      code: "C8.3-D",
      chapterCode: "C8",
      sectionCode: "C8.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002784",
        "00000007-0000-4000-8000-000000002785"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-signed-area",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002781",
        "00000007-0000-4000-8000-000000002782",
        "00000007-0000-4000-8000-000000002783",
        "00000007-0000-4000-8000-000000002785"
      ]
    },
    {
      leafKey: "C8.3-C#280",
      code: "C8.3-C",
      chapterCode: "C8",
      sectionCode: "C8.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002794",
        "00000007-0000-4000-8000-000000002795"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-signed-area",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002791",
        "00000007-0000-4000-8000-000000002792",
        "00000007-0000-4000-8000-000000002793",
        "00000007-0000-4000-8000-000000002795"
      ]
    },
    {
      leafKey: "C8.4-H#281",
      code: "C8.4-H",
      chapterCode: "C8",
      sectionCode: "C8.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002804",
        "00000007-0000-4000-8000-000000002805"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-additivity",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002801",
        "00000007-0000-4000-8000-000000002802",
        "00000007-0000-4000-8000-000000002803",
        "00000007-0000-4000-8000-000000002805"
      ]
    },
    {
      leafKey: "C8.4-C#282",
      code: "C8.4-C",
      chapterCode: "C8",
      sectionCode: "C8.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002814",
        "00000007-0000-4000-8000-000000002815"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-additivity",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002811",
        "00000007-0000-4000-8000-000000002812",
        "00000007-0000-4000-8000-000000002813",
        "00000007-0000-4000-8000-000000002815"
      ]
    },
    {
      leafKey: "C8.5-H#283",
      code: "C8.5-H",
      chapterCode: "C8",
      sectionCode: "C8.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002824",
        "00000007-0000-4000-8000-000000002825"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-ftc1",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002821",
        "00000007-0000-4000-8000-000000002822",
        "00000007-0000-4000-8000-000000002823",
        "00000007-0000-4000-8000-000000002825"
      ]
    },
    {
      leafKey: "C8.5-C#284",
      code: "C8.5-C",
      chapterCode: "C8",
      sectionCode: "C8.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833",
        "00000007-0000-4000-8000-000000002834",
        "00000007-0000-4000-8000-000000002835"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-ftc1",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002831",
        "00000007-0000-4000-8000-000000002832",
        "00000007-0000-4000-8000-000000002833",
        "00000007-0000-4000-8000-000000002835"
      ]
    },
    {
      leafKey: "C8.6-H#285",
      code: "C8.6-H",
      chapterCode: "C8",
      sectionCode: "C8.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002844",
        "00000007-0000-4000-8000-000000002845"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-ftc2",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002841",
        "00000007-0000-4000-8000-000000002842",
        "00000007-0000-4000-8000-000000002843",
        "00000007-0000-4000-8000-000000002845"
      ]
    },
    {
      leafKey: "C8.6-H#286",
      code: "C8.6-H",
      chapterCode: "C8",
      sectionCode: "C8.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002854",
        "00000007-0000-4000-8000-000000002855"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-ftc2",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002851",
        "00000007-0000-4000-8000-000000002852",
        "00000007-0000-4000-8000-000000002853",
        "00000007-0000-4000-8000-000000002855"
      ]
    },
    {
      leafKey: "C8.6-C#287",
      code: "C8.6-C",
      chapterCode: "C8",
      sectionCode: "C8.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002864",
        "00000007-0000-4000-8000-000000002865"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-ftc2",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002861",
        "00000007-0000-4000-8000-000000002862",
        "00000007-0000-4000-8000-000000002863",
        "00000007-0000-4000-8000-000000002865"
      ]
    },
    {
      leafKey: "C8.7-D#288",
      code: "C8.7-D",
      chapterCode: "C8",
      sectionCode: "C8.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002874",
        "00000007-0000-4000-8000-000000002875"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-indefinite",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002871",
        "00000007-0000-4000-8000-000000002872",
        "00000007-0000-4000-8000-000000002873",
        "00000007-0000-4000-8000-000000002875"
      ]
    },
    {
      leafKey: "C8.7-H#289",
      code: "C8.7-H",
      chapterCode: "C8",
      sectionCode: "C8.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002884",
        "00000007-0000-4000-8000-000000002885"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-indefinite",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002881",
        "00000007-0000-4000-8000-000000002882",
        "00000007-0000-4000-8000-000000002883",
        "00000007-0000-4000-8000-000000002885"
      ]
    },
    {
      leafKey: "C8.7-C#290",
      code: "C8.7-C",
      chapterCode: "C8",
      sectionCode: "C8.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002894",
        "00000007-0000-4000-8000-000000002895"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-indefinite",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002891",
        "00000007-0000-4000-8000-000000002892",
        "00000007-0000-4000-8000-000000002893",
        "00000007-0000-4000-8000-000000002895"
      ]
    },
    {
      leafKey: "C8.8-H#291",
      code: "C8.8-H",
      chapterCode: "C8",
      sectionCode: "C8.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002904",
        "00000007-0000-4000-8000-000000002905"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-substitution",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002901",
        "00000007-0000-4000-8000-000000002902",
        "00000007-0000-4000-8000-000000002903",
        "00000007-0000-4000-8000-000000002905"
      ]
    },
    {
      leafKey: "C8.8-C#292",
      code: "C8.8-C",
      chapterCode: "C8",
      sectionCode: "C8.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002914",
        "00000007-0000-4000-8000-000000002915"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-substitution",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002911",
        "00000007-0000-4000-8000-000000002912",
        "00000007-0000-4000-8000-000000002913",
        "00000007-0000-4000-8000-000000002915"
      ]
    },
    {
      leafKey: "C8.9-H#293",
      code: "C8.9-H",
      chapterCode: "C8",
      sectionCode: "C8.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c8-by-parts",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002921",
        "00000007-0000-4000-8000-000000002922",
        "00000007-0000-4000-8000-000000002923"
      ]
    },
    {
      leafKey: "C8.9-C#294",
      code: "C8.9-C",
      chapterCode: "C8",
      sectionCode: "C8.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002934",
        "00000007-0000-4000-8000-000000002935"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-by-parts",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002931",
        "00000007-0000-4000-8000-000000002932",
        "00000007-0000-4000-8000-000000002933",
        "00000007-0000-4000-8000-000000002935"
      ]
    },
    {
      leafKey: "C8.10-D#295",
      code: "C8.10-D",
      chapterCode: "C8",
      sectionCode: "C8.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002944",
        "00000007-0000-4000-8000-000000002945"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-improper",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002941",
        "00000007-0000-4000-8000-000000002942",
        "00000007-0000-4000-8000-000000002943",
        "00000007-0000-4000-8000-000000002945"
      ]
    },
    {
      leafKey: "C8.10-H#296",
      code: "C8.10-H",
      chapterCode: "C8",
      sectionCode: "C8.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002954",
        "00000007-0000-4000-8000-000000002955"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-improper",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002951",
        "00000007-0000-4000-8000-000000002952",
        "00000007-0000-4000-8000-000000002953",
        "00000007-0000-4000-8000-000000002955"
      ]
    },
    {
      leafKey: "C8.10-C#297",
      code: "C8.10-C",
      chapterCode: "C8",
      sectionCode: "C8.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002964",
        "00000007-0000-4000-8000-000000002965"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-improper",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002961",
        "00000007-0000-4000-8000-000000002962",
        "00000007-0000-4000-8000-000000002963",
        "00000007-0000-4000-8000-000000002965"
      ]
    },
    {
      leafKey: "C8.11-H#298",
      code: "C8.11-H",
      chapterCode: "C8",
      sectionCode: "C8.11",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c8-comparison",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002971",
        "00000007-0000-4000-8000-000000002972",
        "00000007-0000-4000-8000-000000002973"
      ]
    },
    {
      leafKey: "C8.11-C#299",
      code: "C8.11-C",
      chapterCode: "C8",
      sectionCode: "C8.11",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002984",
        "00000007-0000-4000-8000-000000002985"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-comparison",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002981",
        "00000007-0000-4000-8000-000000002982",
        "00000007-0000-4000-8000-000000002983",
        "00000007-0000-4000-8000-000000002985"
      ]
    },
    {
      leafKey: "C8.12-A#300",
      code: "C8.12-A",
      chapterCode: "C8",
      sectionCode: "C8.12",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c8-integral-function",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002991",
        "00000007-0000-4000-8000-000000002992",
        "00000007-0000-4000-8000-000000002993"
      ]
    },
    {
      leafKey: "C8.12-C#301",
      code: "C8.12-C",
      chapterCode: "C8",
      sectionCode: "C8.12",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003004",
        "00000007-0000-4000-8000-000000003005"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c8-integral-function",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003001",
        "00000007-0000-4000-8000-000000003002",
        "00000007-0000-4000-8000-000000003003",
        "00000007-0000-4000-8000-000000003005"
      ]
    },
    {
      leafKey: "C8.13-A#302",
      code: "C8.13-A",
      chapterCode: "C8",
      sectionCode: "C8.13",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003011",
        "00000007-0000-4000-8000-000000003012",
        "00000007-0000-4000-8000-000000003013"
      ]
    },
    {
      leafKey: "C8.P-Q#303",
      code: "C8.P-Q",
      chapterCode: "C8",
      sectionCode: "C8.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C8 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003021",
        "00000007-0000-4000-8000-000000003022",
        "00000007-0000-4000-8000-000000003023"
      ]
    }
  ]
};
