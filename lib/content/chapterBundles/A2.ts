import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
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
  topic: {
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
  subLessons: [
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
      summary:
        "dot product definition, arithmetic properties, and angle interpretation.",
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
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.1-T",
      title: "Topic: vector norm as length in R^n and geometric distance",
      order: 34,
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
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333",
        "00000007-0000-4000-8000-000000000334",
        "00000007-0000-4000-8000-000000000335"
      ],
      lessonMarkdown:
        "What this means:\nThe length of a 3D vector is just pulling a physical tape measure diagonally across a room.\n\nIt is simply the straight-line distance from the tail of the vector to its tip.\n\nYou get it from the square-root-of-squares rule — the 3D Pythagorean theorem:\n\n$$\\|\\mathbf{u}\\|=\\sqrt{u_1^2+u_2^2+u_3^2}.$$\n\nDistance between two points is just the length of the displacement vector joining them.\n\nIn a Maple-style terminal, type `norm(v)` to measure the length of a vector.\n\nThis is how you measure real distances in space, such as the length of a cable run or the gap between two points.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.1-C",
      title: "Worked examples: compute vector lengths",
      order: 35,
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
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343",
        "00000007-0000-4000-8000-000000000344",
        "00000007-0000-4000-8000-000000000345"
      ],
      lessonMarkdown:
        "What this means:\nLength computations are usually one of two forms: find $\\|\\mathbf{u}\\|$ directly, or first form a displacement vector and then take its length. For points, always subtract before taking the norm:\n\n$$d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|.$$\n\nThe common trap is to square coordinates of the points separately instead of squaring their differences.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.2-T",
      title:
        "Topic: dot product definition, arithmetic properties, and angle interpretation",
      order: 36,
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
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353",
        "00000007-0000-4000-8000-000000000354",
        "00000007-0000-4000-8000-000000000355"
      ],
      lessonMarkdown:
        "What this means:\nThe dot product takes two vectors and measures how much they point in the same direction.\n\nIt answers one question — how much of Vector A's force is actively helping Vector B?\n\nAlgebraically it is just the sum of the matched-up component products.\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos\\theta.$$\n\nIf the two vectors are perpendicular they share no common direction, so the dot product is zero.\n\nIn a Maple-style terminal, type `dot(u, v)` to compute the dot product.\n\nThis is the maths behind work in physics: force times distance is a dot product.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.2-D",
      title: "Definitions: dot product of two vectors in R^n",
      order: 37,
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
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ],
      lessonMarkdown:
        "What this means:\nFor vectors in $\\mathbb{R}^n$, the dot product is\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=\\sum_{i=1}^n u_iv_i.$$\n\nThe angle between non-zero vectors is defined by $\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$ with $0\\leq\\theta\\leq\\pi$. The zero vector has no angle with another vector because the denominator would be zero.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.2-H",
      title: "Theorem/proposition family: dot product arithmetic laws",
      order: 38,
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
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ],
      lessonMarkdown:
        "What this means:\nThe dot product obeys arithmetic laws such as commutativity, distributivity, and scalar compatibility. The geometric formula gives major inequalities, especially Cauchy-Schwarz:\n\n$$|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|.$$\n\nThe triangle inequality follows from these ideas and controls vector lengths under addition.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.2-C",
      title: "Worked examples: calculate dot products",
      order: 39,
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
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000384",
        "00000007-0000-4000-8000-000000000385"
      ],
      lessonMarkdown:
        "What this means:\nDot product examples have a consistent order: compute the scalar dot product, compute any needed lengths, then substitute into the relevant formula. For angles use\n\n$$\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}.$$\n\nFor identities, expand both sides componentwise or use the dot product laws.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.3-T",
      title:
        "Topic: orthogonal vectors, projections, resolving components, and distances to lines",
      order: 40,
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
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ],
      lessonMarkdown:
        "What this means:\nProjection strips away all the irrelevant cross-winds.\n\nIt isolates exactly how much of a vector is acting along one specific rigid track.\n\nPicture shining a light straight down and measuring the length of the shadow cast onto a reference pipe.\n\n$$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|^2}\\,\\mathbf{b}.$$\n\nOrthogonality is the opposite extreme — a zero dot product, a vector that casts no shadow on the track at all.\n\nIn a Maple-style terminal, build the projection as `(dot(u,v) / norm(v)^2) * v`, keeping the scalar multiplier in its own parentheses.\n\nThis is how you split a velocity or force into a useful part along one direction and a leftover part across it.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.3-T",
      title:
        "Subtopic: applications of the dot product to orthogonality and projection",
      order: 41,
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
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404",
        "00000007-0000-4000-8000-000000000405"
      ],
      lessonMarkdown:
        "What this means:\nProjection is the main application of the dot product after angle-finding. It decomposes $\\mathbf{a}$ into a component parallel to $\\mathbf{b}$ and a residual component perpendicular to $\\mathbf{b}$:\n\n$$\\mathbf{a}=\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}+\\mathbf{a}_{\\perp}.$$\n\nThe residual is $\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.3-T",
      title: "Subtopic: orthogonality of vectors and basis-vector orthogonality",
      order: 42,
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
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ],
      lessonMarkdown:
        "What this means:\nTwo vectors are orthogonal when their dot product is zero:\n\n$$\\mathbf{u}\\perp\\mathbf{v}\\iff\\mathbf{u}\\cdot\\mathbf{v}=0.$$\n\nThe standard basis vectors are mutually orthogonal because each pair has no overlapping non-zero component. This is why component formulas for lengths and dot products are so clean.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.3-T",
      title:
        "Subtopic: distance between a point and a line in R^3 via perpendicular components",
      order: 43,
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
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424",
        "00000007-0000-4000-8000-000000000425"
      ],
      lessonMarkdown:
        "What this means:\nFor a line with point $P$ and direction $\\mathbf{d}$, and an external point $Q$, form $\\mathbf{a}=\\overrightarrow{PQ}$. The distance from $Q$ to the line is the length of the component of $\\mathbf{a}$ perpendicular to $\\mathbf{d}$:\n\n$$d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|.$$\n\nThis formula is safest before cross products are available.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000044",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.3-D",
      title: "Definitions: orthogonality",
      order: 44,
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
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434",
        "00000007-0000-4000-8000-000000000435"
      ],
      lessonMarkdown:
        "What this means:\nThe scalar projection of $\\mathbf{a}$ on $\\mathbf{b}$ is the signed length of the component in the $\\mathbf{b}$ direction:\n\n$$\\operatorname{scal}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|}.$$\n\nThe vector projection is that length converted back into a vector parallel to $\\mathbf{b}$. Orthogonality and projection are both dot product tools.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.3-H",
      title:
        "Theorem/proposition family: projection uniqueness as the vector parallel to b whose residual is orthogonal to b",
      order: 45,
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
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443"
      ],
      lessonMarkdown:
        "What this means:\nThe projection coefficient is chosen so the residual is perpendicular to the projection direction. If $\\lambda\\mathbf{b}$ is the parallel part, then\n\n$$(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0.$$\n\nSolving this equation gives $\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}$, which is exactly the projection formula.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.3-C",
      title: "Worked examples: test orthogonality",
      order: 46,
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
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454",
        "00000007-0000-4000-8000-000000000455"
      ],
      lessonMarkdown:
        "What this means:\nProjection computations ask you to find parallel and perpendicular components, then interpret the perpendicular part as a distance when geometry is involved. The key line is\n\n$$\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}.$$\n\nAlways check that the perpendicular component has zero dot product with the direction vector.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.4-T",
      title:
        "Topic: cross product definition, properties, orientation, and geometric meaning",
      order: 47,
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
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ],
      lessonMarkdown:
        "What this means:\nThe dot product gives you a scalar alignment score, but the cross product does something completely different.\n\nIt produces a brand-new 3D vector.\n\nTake two structural beams lying flat on a plane.\n\nThe cross product generates a third, perfectly rigid beam that shoots straight up, absolutely perpendicular to both base beams.\n\n$$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin\\theta.$$\n\nThat magnitude is the swept area of the parallelogram the two base beams span.\n\nIn a Maple-style terminal, type `cross(u, v)`, and format every 3D vector with angle brackets as `<x, y, z>`.\n\nThis perpendicular direction is exactly what you need to describe rotation, torque, and the normal to a surface.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.4-T",
      title: "Subtopic: arithmetic properties of the cross product",
      order: 48,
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
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ],
      lessonMarkdown:
        "What this means:\nThe cross product is anti-commutative:\n\n$$\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u}).$$\n\nIt distributes over addition and interacts with scalar multiplication in the expected way, but it is not commutative. The order of the vectors matters for orientation.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.4-T",
      title:
        "Subtopic: geometric interpretation of the cross product as a perpendicular vector with magn...",
      order: 49,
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
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ],
      lessonMarkdown:
        "What this means:\nThe cross product packages two geometric facts: it points perpendicular to the two input vectors, and its magnitude records the sine-area factor:\n\n$$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta.$$\n\nIf the vectors are parallel, $\\theta=0$ or $\\pi$, so the cross product is $\\mathbf{0}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.4-T",
      title: "Subtopic: areas of parallelograms and triangles from cross products",
      order: 50,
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
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494",
        "00000007-0000-4000-8000-000000000495"
      ],
      lessonMarkdown:
        "What this means:\nThe area of the parallelogram spanned by $\\mathbf{u}$ and $\\mathbf{v}$ is $\\|\\mathbf{u}\\times\\mathbf{v}\\|$. The triangle with those side vectors has half that area:\n\n$$A_{\\triangle}=\\frac12\\|\\mathbf{u}\\times\\mathbf{v}\\|.$$\n\nFor points, first form two side vectors from a common vertex.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000051",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.4-D",
      title: "Definitions: cross product in R^3",
      order: 51,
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
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503",
        "00000007-0000-4000-8000-000000000504",
        "00000007-0000-4000-8000-000000000505"
      ],
      lessonMarkdown:
        "What this means:\nThe cross product is a vector operation in $\\mathbb{R}^3$. The standard orientation is encoded by\n\n$$\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k},\\quad \\mathbf{j}\\times\\mathbf{k}=\\mathbf{i},\\quad \\mathbf{k}\\times\\mathbf{i}=\\mathbf{j}.$$\n\nReversing the order changes the sign. The result is often called an area vector because its magnitude is an area and its direction is normal to the plane of the inputs.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.4-H",
      title: "Theorem/proposition family: cross product arithmetic properties",
      order: 52,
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
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514",
        "00000007-0000-4000-8000-000000000515"
      ],
      lessonMarkdown:
        "What this means:\nThe cross product theorem family covers arithmetic, standard-basis products, perpendicularity, magnitude, and area formulae. A key check is\n\n$$(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0,\\quad (\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0.$$\n\nThis confirms the cross product is normal to the plane spanned by the two vectors.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.4-C",
      title: "Worked examples: compute cross products",
      order: 53,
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
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524",
        "00000007-0000-4000-8000-000000000525"
      ],
      lessonMarkdown:
        "What this means:\nCross product computations usually ask for a perpendicular vector, a parallelogram area, or a triangle area. The computation order is: choose two vectors, compute $\\mathbf{u}\\times\\mathbf{v}$, then take the magnitude only if the question asks for area.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.5-T",
      title: "Topic: scalar triple product and signed/absolute volume",
      order: 54,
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
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ],
      lessonMarkdown:
        "What this means:\nThe scalar triple product calculates the exact physical volume of a parallelepiped.\n\nPicture a slanted shipping container built by three vectors.\n\n$$[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c}).$$\n\nFlatten any one of the three vectors completely onto the floor and the internal volume collapses to absolute zero.\n\nA zero result proves the three vectors are completely coplanar — the container has no carrying capacity.\n\nIn a Maple-style terminal, nest the operators carefully as `dot(u, cross(v, w))`, and remember it evaluates to a single scalar number.\n\nEngineers use it for fluid mass-flow rates through angled surfaces and for verifying coplanar structural dependencies in CAD assemblies.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.5-D",
      title: "Definitions: scalar triple product",
      order: 55,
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
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ],
      lessonMarkdown:
        "What this means:\nThe volume of the parallelepiped spanned by three vectors in $\\mathbb{R}^3$ is\n\n$$V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|.$$\n\nThe sign of the scalar triple product records orientation; the absolute value records ordinary volume. If the value is zero, the vectors lie in a common plane.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.5-C",
      title: "Worked examples: compute scalar triple products",
      order: 56,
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
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ],
      lessonMarkdown:
        "What this means:\nScalar triple product computations can be done as a dot-cross calculation or as a determinant with the three vectors as columns. The determinant viewpoint is efficient, but the geometric meaning is still signed volume.\n\nUse $|\\det[\\mathbf{a}\\ \\mathbf{b}\\ \\mathbf{c}]|$ for parallelepiped volume.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.6-T",
      title:
        "Topic: normal vectors, Cartesian plane equations, and point-plane distances",
      order: 57,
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
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ],
      lessonMarkdown:
        "What this means:\nA plane in 3D space is just a flat sheet of material.\n\nIt is held perfectly rigid by a single perpendicular anchor rod called the normal vector $\\mathbf{n}$.\n\nEvery direction lying in the sheet meets that rod at a clean right angle.\n\n$$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$\n\nThe cross product is the ultimate tool for finding this normal rod when you are handed two flat directions in the sheet.\n\nIn a Maple-style terminal, write the implicit plane equation with explicit operators and equality as `a*x + b*y + c*z = d`.\n\nPlanes like this describe flat surfaces everywhere in 3D geometry, from walls to mounting faces.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.6-T",
      title:
        "Subtopic: equations of planes in R^3 from points, normal vectors, and spanning directions",
      order: 58,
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
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ],
      lessonMarkdown:
        "What this means:\nWhen a plane is given by a point and two spanning directions $\\mathbf{u}$ and $\\mathbf{v}$, find a normal vector with\n\n$$\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}.$$\n\nThen use $\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0$. This converts parametric plane data into Cartesian form.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.6-T",
      title: "Subtopic: distance between a point and a plane in R^3",
      order: 59,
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
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ],
      lessonMarkdown:
        "What this means:\nFor a plane through $\\mathbf{a}$ with normal $\\mathbf{n}$, the distance from point $P$ with position vector $\\mathbf{p}$ is\n\n$$d=\\frac{|\\mathbf{n}\\cdot(\\mathbf{p}-\\mathbf{a})|}{\\|\\mathbf{n}\\|}.$$\n\nFor a Cartesian plane $ax+by+cz=d_0$, the same formula becomes $\\frac{|ap_x+bp_y+cp_z-d_0|}{\\sqrt{a^2+b^2+c^2}}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.6-D",
      title: "Definitions: plane equation via normal vector",
      order: 60,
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
        "00000007-0000-4000-8000-000000000591",
        "00000007-0000-4000-8000-000000000592",
        "00000007-0000-4000-8000-000000000593",
        "00000007-0000-4000-8000-000000000594",
        "00000007-0000-4000-8000-000000000595"
      ],
      lessonMarkdown:
        "What this means:\nThe Cartesian plane $ax+by+cz=d$ has normal vector $(a,b,c)$. A point lies on the plane exactly when its coordinates satisfy the equation. Distance from a point to the plane is the absolute signed normal projection divided by the normal length.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.6-C",
      title: "Worked examples: construct plane equations from points/vectors",
      order: 61,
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
        "00000007-0000-4000-8000-000000000601",
        "00000007-0000-4000-8000-000000000602",
        "00000007-0000-4000-8000-000000000603",
        "00000007-0000-4000-8000-000000000604",
        "00000007-0000-4000-8000-000000000605"
      ],
      lessonMarkdown:
        "What this means:\nPlane computations ask you to construct an equation, convert data, or compute a distance. The point-plane distance formula for $ax+by+cz=d$ and point $(x_0,y_0,z_0)$ is\n\n$$\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}.$$\n\nThe common mistake is using a direction vector instead of a normal vector.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.7-A",
      title:
        "Application: Maple commands for dot products, cross products, projections, plane equations, an...",
      order: 62,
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
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613"
      ],
      lessonMarkdown:
        "What this means:\nMaple will not guess your syntax, so the vector commands must be typed exactly. The three you need combine dot products, cross products, and norms:\n\n$$\\texttt{dot(u,v)},\\quad \\texttt{cross(u,v)},\\quad \\texttt{norm(v)}.$$\n\nFormat every 3D vector with angle brackets as `<x, y, z>`, and nest operators carefully so a triple product reads as `dot(u, cross(v, w))`.\n\nSet up the geometry by hand first, then let the terminal verify the arithmetic.\n\nThis is the workflow that lets engineers script and check the full geometric bounds of a spatial system.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.7-C",
      title: "Worked examples: Maple-assisted vector geometry computations",
      order: 63,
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
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623"
      ],
      lessonMarkdown:
        "What this means:\nMaple-assisted A2 computations are most useful for longer cross products, scalar triple products, and distance checks. The exam-quality workflow is still: choose the vectors, state the formula, compute, and interpret the output as a scalar, vector, area, or volume.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      code: "A2.P-Q",
      title:
        "Practice categories: lengths, dot products, projections, cross products, areas, scalar triple products...",
      order: 64,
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
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633"
      ],
      lessonMarkdown:
        "What this means:\nReal spatial engineering never tests one vector operation in isolation.\n\nChapter 2 practice is a final system-synthesis space.\n\nLengths, dot products, projections, cross products, triple products, and plane normals all collide here.\n\nTogether they evaluate the full geometric bounds of a structure.\n\nChoose the right product for the job — the dot product for angles and projections, the cross product for perpendicular vectors and area, the scalar triple product for volume, and a normal vector for planes.\n\nKeep terminal entries exact — `dot(u, v)`, `cross(u, v)`, `norm(v)`, and 3D vectors as `<x, y, z>`.\n\nThis is how an engineer maps the complete spatial envelope of a design before signing it off.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      inventoryCode: "A2.1-T",
      kind: "definition",
      title: "A2.1 Lengths and Distance",
      bodyMarkdown:
        "What this means:\nThe length of a 3D vector is just pulling a physical tape measure diagonally across a room.\n\nIt is simply the straight-line distance from the tail of the vector to its tip.\n\nYou get it from the square-root-of-squares rule — the 3D Pythagorean theorem:\n\n$$\\|\\mathbf{u}\\|=\\sqrt{u_1^2+u_2^2+u_3^2}.$$\n\nDistance between two points is just the length of the displacement vector joining them.\n\nIn a Maple-style terminal, type `norm(v)` to measure the length of a vector.\n\nThis is how you measure real distances in space, such as the length of a cable run or the gap between two points.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        'What this means:\nThe length of a vector is just measuring an arrow with a tape measure. In 3D it\'s the diagonal across a box, so you use Pythagoras on all three coordinates: $$\\|\\mathbf{u}\\|=\\sqrt{u_1^2+u_2^2+u_3^2}.$$ For example, $(2,3,6)$ has length $\\sqrt{4+9+36}=\\sqrt{49}=7$. The distance between two points is just the length of the arrow joining them. In Maple you\'d type $\\texttt{norm(v)}$.\n\nWhy this matters:\nLength gives you a single number for "how big" or "how far apart," which you need for distances, sizes, and comparing vectors.',
      bodyLatex: "\\|\\mathbf{u}\\|=\\sqrt{\\mathbf{u}\\cdot\\mathbf{u}}",
      visualDirective:
        "Drag the vector tip around the 3D sandbox. Watch the norm readout on the HUD stretch and shrink like a tape measure as the diagonal span changes, independent of which direction it points.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-length",
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333",
        "00000007-0000-4000-8000-000000000334",
        "00000007-0000-4000-8000-000000000335"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      inventoryCode: "A2.1-C",
      kind: "computation",
      title: "A2.1 Length Computations",
      bodyMarkdown:
        "What this means:\nLength computations are usually one of two forms: find $\\|\\mathbf{u}\\|$ directly, or first form a displacement vector and then take its length. For points, always subtract before taking the norm:\n\n$$d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|.$$\n\nThe common trap is to square coordinates of the points separately instead of squaring their differences.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        'What this means:\nThe length of a vector is just measuring an arrow with a tape measure. In 3D it\'s the diagonal across a box, so you use Pythagoras on all three coordinates: $$\\|\\mathbf{u}\\|=\\sqrt{u_1^2+u_2^2+u_3^2}.$$ For example, $(2,3,6)$ has length $\\sqrt{4+9+36}=\\sqrt{49}=7$. The distance between two points is just the length of the arrow joining them. In Maple you\'d type $\\texttt{norm(v)}$.\n\nWhy this matters:\nLength gives you a single number for "how big" or "how far apart," which you need for distances, sizes, and comparing vectors.',
      bodyLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-length",
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343",
        "00000007-0000-4000-8000-000000000344",
        "00000007-0000-4000-8000-000000000345"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      inventoryCode: "A2.2-T",
      kind: "definition",
      title: "A2.2 Dot Product, Laws, and Angles",
      bodyMarkdown:
        "What this means:\nThe dot product takes two vectors and measures how much they point in the same direction.\n\nIt answers one question — how much of Vector A's force is actively helping Vector B?\n\nAlgebraically it is just the sum of the matched-up component products.\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos\\theta.$$\n\nIf the two vectors are perpendicular they share no common direction, so the dot product is zero.\n\nIn a Maple-style terminal, type `dot(u, v)` to compute the dot product.\n\nThis is the maths behind work in physics: force times distance is a dot product.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine pushing a shopping trolley. If you push straight ahead, all your effort moves it forward; if you push sideways, almost none does. The dot product of two vectors $\\mathbf{u}$ and $\\mathbf{v}$ is one number that measures how much they point the same way. You can get it two ways that always agree: multiply matching components and add them up, or use $$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos\\theta.$$ When the two vectors are at a right angle, the answer is exactly $0$.\n\nWhy this matters:\nIt is the quickest way to find the angle between two vectors and to test whether they are perpendicular, and it powers the projection idea next.",
      bodyLatex:
        "\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta",
      visualDirective:
        "Rotate the applied force vector on the HUD. Watch the scalar dot-product readout max out when the vectors align perfectly, and zero out when they snap to a rigid 90-degree joint.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-dot-product",
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353",
        "00000007-0000-4000-8000-000000000354",
        "00000007-0000-4000-8000-000000000355"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      inventoryCode: "A2.2-D",
      kind: "definition",
      title: "A2.2 Dot Product and Angle Definitions",
      bodyMarkdown:
        "What this means:\nFor vectors in $\\mathbb{R}^n$, the dot product is\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=\\sum_{i=1}^n u_iv_i.$$\n\nThe angle between non-zero vectors is defined by $\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$ with $0\\leq\\theta\\leq\\pi$. The zero vector has no angle with another vector because the denominator would be zero.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine pushing a shopping trolley. If you push straight ahead, all your effort moves it forward; if you push sideways, almost none does. The dot product of two vectors $\\mathbf{u}$ and $\\mathbf{v}$ is one number that measures how much they point the same way. You can get it two ways that always agree: multiply matching components and add them up, or use $$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos\\theta.$$ When the two vectors are at a right angle, the answer is exactly $0$.\n\nWhy this matters:\nIt is the quickest way to find the angle between two vectors and to test whether they are perpendicular, and it powers the projection idea next.",
      bodyLatex: "\\mathbf{u}\\cdot\\mathbf{v}=\\sum_{i=1}^n u_iv_i",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-dot-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      inventoryCode: "A2.2-H",
      kind: "theorem",
      title: "A2.2 Dot Product Theorems and Inequalities",
      bodyMarkdown:
        "What this means:\nThe dot product obeys arithmetic laws such as commutativity, distributivity, and scalar compatibility. The geometric formula gives major inequalities, especially Cauchy-Schwarz:\n\n$$|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|.$$\n\nThe triangle inequality follows from these ideas and controls vector lengths under addition.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine pushing a shopping trolley. If you push straight ahead, all your effort moves it forward; if you push sideways, almost none does. The dot product of two vectors $\\mathbf{u}$ and $\\mathbf{v}$ is one number that measures how much they point the same way. You can get it two ways that always agree: multiply matching components and add them up, or use $$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos\\theta.$$ When the two vectors are at a right angle, the answer is exactly $0$.\n\nWhy this matters:\nIt is the quickest way to find the angle between two vectors and to test whether they are perpendicular, and it powers the projection idea next.",
      bodyLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-dot-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      inventoryCode: "A2.2-C",
      kind: "computation",
      title: "A2.2 Dot Product Computations",
      bodyMarkdown:
        "What this means:\nDot product examples have a consistent order: compute the scalar dot product, compute any needed lengths, then substitute into the relevant formula. For angles use\n\n$$\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}.$$\n\nFor identities, expand both sides componentwise or use the dot product laws.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nImagine pushing a shopping trolley. If you push straight ahead, all your effort moves it forward; if you push sideways, almost none does. The dot product of two vectors $\\mathbf{u}$ and $\\mathbf{v}$ is one number that measures how much they point the same way. You can get it two ways that always agree: multiply matching components and add them up, or use $$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos\\theta.$$ When the two vectors are at a right angle, the answer is exactly $0$.\n\nWhy this matters:\nIt is the quickest way to find the angle between two vectors and to test whether they are perpendicular, and it powers the projection idea next.",
      bodyLatex:
        "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-dot-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      inventoryCode: "A2.3-T",
      kind: "definition",
      title: "A2.3 Orthogonality, Projections, and Line Distance",
      bodyMarkdown:
        "What this means:\nProjection strips away all the irrelevant cross-winds.\n\nIt isolates exactly how much of a vector is acting along one specific rigid track.\n\nPicture shining a light straight down and measuring the length of the shadow cast onto a reference pipe.\n\n$$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|^2}\\,\\mathbf{b}.$$\n\nOrthogonality is the opposite extreme — a zero dot product, a vector that casts no shadow on the track at all.\n\nIn a Maple-style terminal, build the projection as `(dot(u,v) / norm(v)^2) * v`, keeping the scalar multiplier in its own parentheses.\n\nThis is how you split a velocity or force into a useful part along one direction and a leftover part across it.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a leaning stick with the sun straight overhead. The shadow it casts on the flat ground is the projection: the part of one vector that lies along a chosen direction $\\mathbf{b}$. The formula $$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\,\\mathbf{b}$$ rescales $\\mathbf{b}$ so it reaches exactly to the end of that shadow. If $\\mathbf{a}$ points straight up, it casts no shadow at all, meaning $\\mathbf{a}\\cdot\\mathbf{b}=0$ and the two are orthogonal (perpendicular).\n\nWhy this matters:\nIt lets you split any vector into a part along a chosen direction plus a leftover at right angles, which is how you find shortest distances and resolve forces.",
      bodyLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      visualDirective:
        "Adjust the incoming velocity vector. Notice how the projection shadow dynamically shrinks and stretches along the base rail, completely ignoring any lateral drift.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-projection",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      inventoryCode: "A2.3-T",
      kind: "application",
      title: "A2.3 Projection as a Dot Product Application",
      bodyMarkdown:
        "What this means:\nProjection is the main application of the dot product after angle-finding. It decomposes $\\mathbf{a}$ into a component parallel to $\\mathbf{b}$ and a residual component perpendicular to $\\mathbf{b}$:\n\n$$\\mathbf{a}=\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}+\\mathbf{a}_{\\perp}.$$\n\nThe residual is $\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a leaning stick with the sun straight overhead. The shadow it casts on the flat ground is the projection: the part of one vector that lies along a chosen direction $\\mathbf{b}$. The formula $$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\,\\mathbf{b}$$ rescales $\\mathbf{b}$ so it reaches exactly to the end of that shadow. If $\\mathbf{a}$ points straight up, it casts no shadow at all, meaning $\\mathbf{a}\\cdot\\mathbf{b}=0$ and the two are orthogonal (perpendicular).\n\nWhy this matters:\nIt lets you split any vector into a part along a chosen direction plus a leftover at right angles, which is how you find shortest distances and resolve forces.",
      bodyLatex:
        "\\mathbf{a}=\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}+\\mathbf{a}_{\\perp}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-projection",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      inventoryCode: "A2.3-T",
      kind: "definition",
      title: "A2.3 Orthogonal Vectors and Basis Directions",
      bodyMarkdown:
        "What this means:\nTwo vectors are orthogonal when their dot product is zero:\n\n$$\\mathbf{u}\\perp\\mathbf{v}\\iff\\mathbf{u}\\cdot\\mathbf{v}=0.$$\n\nThe standard basis vectors are mutually orthogonal because each pair has no overlapping non-zero component. This is why component formulas for lengths and dot products are so clean.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a leaning stick with the sun straight overhead. The shadow it casts on the flat ground is the projection: the part of one vector that lies along a chosen direction $\\mathbf{b}$. The formula $$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\,\\mathbf{b}$$ rescales $\\mathbf{b}$ so it reaches exactly to the end of that shadow. If $\\mathbf{a}$ points straight up, it casts no shadow at all, meaning $\\mathbf{a}\\cdot\\mathbf{b}=0$ and the two are orthogonal (perpendicular).\n\nWhy this matters:\nIt lets you split any vector into a part along a chosen direction plus a leftover at right angles, which is how you find shortest distances and resolve forces.",
      bodyLatex: "\\mathbf{u}\\perp\\mathbf{v}\\iff\\mathbf{u}\\cdot\\mathbf{v}=0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-projection",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      inventoryCode: "A2.3-T",
      kind: "application",
      title: "A2.3 Distance from a Point to a Line",
      bodyMarkdown:
        "What this means:\nFor a line with point $P$ and direction $\\mathbf{d}$, and an external point $Q$, form $\\mathbf{a}=\\overrightarrow{PQ}$. The distance from $Q$ to the line is the length of the component of $\\mathbf{a}$ perpendicular to $\\mathbf{d}$:\n\n$$d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|.$$\n\nThis formula is safest before cross products are available.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a leaning stick with the sun straight overhead. The shadow it casts on the flat ground is the projection: the part of one vector that lies along a chosen direction $\\mathbf{b}$. The formula $$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\,\\mathbf{b}$$ rescales $\\mathbf{b}$ so it reaches exactly to the end of that shadow. If $\\mathbf{a}$ points straight up, it casts no shadow at all, meaning $\\mathbf{a}\\cdot\\mathbf{b}=0$ and the two are orthogonal (perpendicular).\n\nWhy this matters:\nIt lets you split any vector into a part along a chosen direction plus a leftover at right angles, which is how you find shortest distances and resolve forces.",
      bodyLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-projection",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      inventoryCode: "A2.3-D",
      kind: "definition",
      title: "A2.3 Projection Definitions",
      bodyMarkdown:
        "What this means:\nThe scalar projection of $\\mathbf{a}$ on $\\mathbf{b}$ is the signed length of the component in the $\\mathbf{b}$ direction:\n\n$$\\operatorname{scal}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|}.$$\n\nThe vector projection is that length converted back into a vector parallel to $\\mathbf{b}$. Orthogonality and projection are both dot product tools.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a leaning stick with the sun straight overhead. The shadow it casts on the flat ground is the projection: the part of one vector that lies along a chosen direction $\\mathbf{b}$. The formula $$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\,\\mathbf{b}$$ rescales $\\mathbf{b}$ so it reaches exactly to the end of that shadow. If $\\mathbf{a}$ points straight up, it casts no shadow at all, meaning $\\mathbf{a}\\cdot\\mathbf{b}=0$ and the two are orthogonal (perpendicular).\n\nWhy this matters:\nIt lets you split any vector into a part along a chosen direction plus a leftover at right angles, which is how you find shortest distances and resolve forces.",
      bodyLatex:
        "\\operatorname{scal}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-projection",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      inventoryCode: "A2.3-H",
      kind: "theorem",
      title: "A2.3 Projection Uniqueness",
      bodyMarkdown:
        "What this means:\nThe projection coefficient is chosen so the residual is perpendicular to the projection direction. If $\\lambda\\mathbf{b}$ is the parallel part, then\n\n$$(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0.$$\n\nSolving this equation gives $\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}$, which is exactly the projection formula.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a leaning stick with the sun straight overhead. The shadow it casts on the flat ground is the projection: the part of one vector that lies along a chosen direction $\\mathbf{b}$. The formula $$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\,\\mathbf{b}$$ rescales $\\mathbf{b}$ so it reaches exactly to the end of that shadow. If $\\mathbf{a}$ points straight up, it casts no shadow at all, meaning $\\mathbf{a}\\cdot\\mathbf{b}=0$ and the two are orthogonal (perpendicular).\n\nWhy this matters:\nIt lets you split any vector into a part along a chosen direction plus a leftover at right angles, which is how you find shortest distances and resolve forces.",
      bodyLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-projection",
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      inventoryCode: "A2.3-C",
      kind: "computation",
      title: "A2.3 Projection and Distance Computations",
      bodyMarkdown:
        "What this means:\nProjection computations ask you to find parallel and perpendicular components, then interpret the perpendicular part as a distance when geometry is involved. The key line is\n\n$$\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}.$$\n\nAlways check that the perpendicular component has zero dot product with the direction vector.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nPicture a leaning stick with the sun straight overhead. The shadow it casts on the flat ground is the projection: the part of one vector that lies along a chosen direction $\\mathbf{b}$. The formula $$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\,\\mathbf{b}$$ rescales $\\mathbf{b}$ so it reaches exactly to the end of that shadow. If $\\mathbf{a}$ points straight up, it casts no shadow at all, meaning $\\mathbf{a}\\cdot\\mathbf{b}=0$ and the two are orthogonal (perpendicular).\n\nWhy this matters:\nIt lets you split any vector into a part along a chosen direction plus a leftover at right angles, which is how you find shortest distances and resolve forces.",
      bodyLatex:
        "\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-projection",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      inventoryCode: "A2.4-T",
      kind: "definition",
      title: "A2.4 Cross Product Definition and Meaning",
      bodyMarkdown:
        "What this means:\nThe dot product gives you a scalar alignment score, but the cross product does something completely different.\n\nIt produces a brand-new 3D vector.\n\nTake two structural beams lying flat on a plane.\n\nThe cross product generates a third, perfectly rigid beam that shoots straight up, absolutely perpendicular to both base beams.\n\n$$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin\\theta.$$\n\nThat magnitude is the swept area of the parallelogram the two base beams span.\n\nIn a Maple-style terminal, type `cross(u, v)`, and format every 3D vector with angle brackets as `<x, y, z>`.\n\nThis perpendicular direction is exactly what you need to describe rotation, torque, and the normal to a surface.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nLay two pencils flat on a table. The cross product $\\mathbf{u}\\times\\mathbf{v}$ gives you a brand-new vector that stands straight up out of the table, perpendicular to both pencils at once (it only exists in 3D). Its length isn't random: $$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin\\theta,$$ which equals the area of the parallelogram the two pencils sketch out. Unlike the dot product, the result is a vector, not a single number.\n\nWhy this matters:\nIt hands you a perpendicular direction whenever you need one, such as the normal to a plane, and measures areas in space.",
      bodyLatex: "\\mathbf{u}\\times\\mathbf{v}",
      visualDirective:
        "Drag the two base vectors apart. Watch the resulting cross-product vector on the HUD maintain a perfect 90-degree orthogonal lock to the base plane, growing taller as the base vectors increase their swept area.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-cross-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      inventoryCode: "A2.4-T",
      kind: "theorem",
      title: "A2.4 Cross Product Arithmetic Properties",
      bodyMarkdown:
        "What this means:\nThe cross product is anti-commutative:\n\n$$\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u}).$$\n\nIt distributes over addition and interacts with scalar multiplication in the expected way, but it is not commutative. The order of the vectors matters for orientation.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nLay two pencils flat on a table. The cross product $\\mathbf{u}\\times\\mathbf{v}$ gives you a brand-new vector that stands straight up out of the table, perpendicular to both pencils at once (it only exists in 3D). Its length isn't random: $$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin\\theta,$$ which equals the area of the parallelogram the two pencils sketch out. Unlike the dot product, the result is a vector, not a single number.\n\nWhy this matters:\nIt hands you a perpendicular direction whenever you need one, such as the normal to a plane, and measures areas in space.",
      bodyLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-cross-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      inventoryCode: "A2.4-T",
      kind: "theorem",
      title: "A2.4 Cross Product Geometry",
      bodyMarkdown:
        "What this means:\nThe cross product packages two geometric facts: it points perpendicular to the two input vectors, and its magnitude records the sine-area factor:\n\n$$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta.$$\n\nIf the vectors are parallel, $\\theta=0$ or $\\pi$, so the cross product is $\\mathbf{0}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nLay two pencils flat on a table. The cross product $\\mathbf{u}\\times\\mathbf{v}$ gives you a brand-new vector that stands straight up out of the table, perpendicular to both pencils at once (it only exists in 3D). Its length isn't random: $$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin\\theta,$$ which equals the area of the parallelogram the two pencils sketch out. Unlike the dot product, the result is a vector, not a single number.\n\nWhy this matters:\nIt hands you a perpendicular direction whenever you need one, such as the normal to a plane, and measures areas in space.",
      bodyLatex:
        "\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-cross-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      inventoryCode: "A2.4-T",
      kind: "application",
      title: "A2.4 Areas from Cross Products",
      bodyMarkdown:
        "What this means:\nThe area of the parallelogram spanned by $\\mathbf{u}$ and $\\mathbf{v}$ is $\\|\\mathbf{u}\\times\\mathbf{v}\\|$. The triangle with those side vectors has half that area:\n\n$$A_{\\triangle}=\\frac12\\|\\mathbf{u}\\times\\mathbf{v}\\|.$$\n\nFor points, first form two side vectors from a common vertex.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nLay two pencils flat on a table. The cross product $\\mathbf{u}\\times\\mathbf{v}$ gives you a brand-new vector that stands straight up out of the table, perpendicular to both pencils at once (it only exists in 3D). Its length isn't random: $$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin\\theta,$$ which equals the area of the parallelogram the two pencils sketch out. Unlike the dot product, the result is a vector, not a single number.\n\nWhy this matters:\nIt hands you a perpendicular direction whenever you need one, such as the normal to a plane, and measures areas in space.",
      bodyLatex: "A_{\\triangle}=\\frac12\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-cross-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      inventoryCode: "A2.4-D",
      kind: "definition",
      title: "A2.4 Cross Product Definitions",
      bodyMarkdown:
        "What this means:\nThe cross product is a vector operation in $\\mathbb{R}^3$. The standard orientation is encoded by\n\n$$\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k},\\quad \\mathbf{j}\\times\\mathbf{k}=\\mathbf{i},\\quad \\mathbf{k}\\times\\mathbf{i}=\\mathbf{j}.$$\n\nReversing the order changes the sign. The result is often called an area vector because its magnitude is an area and its direction is normal to the plane of the inputs.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nLay two pencils flat on a table. The cross product $\\mathbf{u}\\times\\mathbf{v}$ gives you a brand-new vector that stands straight up out of the table, perpendicular to both pencils at once (it only exists in 3D). Its length isn't random: $$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin\\theta,$$ which equals the area of the parallelogram the two pencils sketch out. Unlike the dot product, the result is a vector, not a single number.\n\nWhy this matters:\nIt hands you a perpendicular direction whenever you need one, such as the normal to a plane, and measures areas in space.",
      bodyLatex: "\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-cross-product",
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503",
        "00000007-0000-4000-8000-000000000504",
        "00000007-0000-4000-8000-000000000505"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      inventoryCode: "A2.4-H",
      kind: "theorem",
      title: "A2.4 Cross Product Theorem Family",
      bodyMarkdown:
        "What this means:\nThe cross product theorem family covers arithmetic, standard-basis products, perpendicularity, magnitude, and area formulae. A key check is\n\n$$(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0,\\quad (\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0.$$\n\nThis confirms the cross product is normal to the plane spanned by the two vectors.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nLay two pencils flat on a table. The cross product $\\mathbf{u}\\times\\mathbf{v}$ gives you a brand-new vector that stands straight up out of the table, perpendicular to both pencils at once (it only exists in 3D). Its length isn't random: $$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin\\theta,$$ which equals the area of the parallelogram the two pencils sketch out. Unlike the dot product, the result is a vector, not a single number.\n\nWhy this matters:\nIt hands you a perpendicular direction whenever you need one, such as the normal to a plane, and measures areas in space.",
      bodyLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-cross-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      inventoryCode: "A2.4-C",
      kind: "computation",
      title: "A2.4 Cross Product Computations",
      bodyMarkdown:
        "What this means:\nCross product computations usually ask for a perpendicular vector, a parallelogram area, or a triangle area. The computation order is: choose two vectors, compute $\\mathbf{u}\\times\\mathbf{v}$, then take the magnitude only if the question asks for area.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nLay two pencils flat on a table. The cross product $\\mathbf{u}\\times\\mathbf{v}$ gives you a brand-new vector that stands straight up out of the table, perpendicular to both pencils at once (it only exists in 3D). Its length isn't random: $$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin\\theta,$$ which equals the area of the parallelogram the two pencils sketch out. Unlike the dot product, the result is a vector, not a single number.\n\nWhy this matters:\nIt hands you a perpendicular direction whenever you need one, such as the normal to a plane, and measures areas in space.",
      bodyLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-cross-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      inventoryCode: "A2.5-T",
      kind: "application",
      title: "A2.5 Scalar Triple Product and Volume",
      bodyMarkdown:
        "What this means:\nThe scalar triple product calculates the exact physical volume of a parallelepiped.\n\nPicture a slanted shipping container built by three vectors.\n\n$$[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c}).$$\n\nFlatten any one of the three vectors completely onto the floor and the internal volume collapses to absolute zero.\n\nA zero result proves the three vectors are completely coplanar — the container has no carrying capacity.\n\nIn a Maple-style terminal, nest the operators carefully as `dot(u, cross(v, w))`, and remember it evaluates to a single scalar number.\n\nEngineers use it for fluid mass-flow rates through angled surfaces and for verifying coplanar structural dependencies in CAD assemblies.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a leaning cardboard box built from three edge-vectors $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ meeting at one corner. The scalar triple product $$[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$$ is a single number whose size is the box's volume. If that number is $0$, the box is squashed flat: all three vectors lie in the same plane (they are coplanar).\n\nWhy this matters:\nOne number both measures a 3D volume and tests whether three vectors are flattened into a plane, which is a fast linear-dependence check.",
      bodyLatex:
        "[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
      visualDirective:
        "Adjust the three foundational vector anchors. Notice that pulling the vertical vector flat onto the ground plane instantly crushes the container's volume to zero on the telemetry readouts.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-triple-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      inventoryCode: "A2.5-D",
      kind: "definition",
      title: "A2.5 Volume Definitions",
      bodyMarkdown:
        "What this means:\nThe volume of the parallelepiped spanned by three vectors in $\\mathbb{R}^3$ is\n\n$$V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|.$$\n\nThe sign of the scalar triple product records orientation; the absolute value records ordinary volume. If the value is zero, the vectors lie in a common plane.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a leaning cardboard box built from three edge-vectors $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ meeting at one corner. The scalar triple product $$[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$$ is a single number whose size is the box's volume. If that number is $0$, the box is squashed flat: all three vectors lie in the same plane (they are coplanar).\n\nWhy this matters:\nOne number both measures a 3D volume and tests whether three vectors are flattened into a plane, which is a fast linear-dependence check.",
      bodyLatex: "V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-triple-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      inventoryCode: "A2.5-C",
      kind: "computation",
      title: "A2.5 Triple Product Computations",
      bodyMarkdown:
        "What this means:\nScalar triple product computations can be done as a dot-cross calculation or as a determinant with the three vectors as columns. The determinant viewpoint is efficient, but the geometric meaning is still signed volume.\n\nUse $|\\det[\\mathbf{a}\\ \\mathbf{b}\\ \\mathbf{c}]|$ for parallelepiped volume.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of a leaning cardboard box built from three edge-vectors $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ meeting at one corner. The scalar triple product $$[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$$ is a single number whose size is the box's volume. If that number is $0$, the box is squashed flat: all three vectors lie in the same plane (they are coplanar).\n\nWhy this matters:\nOne number both measures a 3D volume and tests whether three vectors are flattened into a plane, which is a fast linear-dependence check.",
      bodyLatex: "\\det[\\mathbf{a}\\ \\mathbf{b}\\ \\mathbf{c}]",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-triple-product",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      inventoryCode: "A2.6-T",
      kind: "definition",
      title: "A2.6 Normal Vectors, Planes, and Distances",
      bodyMarkdown:
        "What this means:\nA plane in 3D space is just a flat sheet of material.\n\nIt is held perfectly rigid by a single perpendicular anchor rod called the normal vector $\\mathbf{n}$.\n\nEvery direction lying in the sheet meets that rod at a clean right angle.\n\n$$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$\n\nThe cross product is the ultimate tool for finding this normal rod when you are handed two flat directions in the sheet.\n\nIn a Maple-style terminal, write the implicit plane equation with explicit operators and equality as `a*x + b*y + c*z = d`.\n\nPlanes like this describe flat surfaces everywhere in 3D geometry, from walls to mounting faces.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA plane is a perfectly flat, endless sheet, like a tabletop. To pin down its tilt you only need one stick poking straight out of it, the normal vector $\\mathbf{n}$. A point $\\mathbf{x}$ is on the plane exactly when the step from a known point $\\mathbf{a}$ to $\\mathbf{x}$ runs along the sheet, at a right angle to that stick: $$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$ Tilt the stick and the whole sheet tilts with it.\n\nWhy this matters:\nA single normal vector captures a whole flat surface in one tidy equation, and the cross product is how you find that normal from two directions lying in the plane.",
      bodyLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      visualDirective:
        "Rotate the normal vector handle. Watch how the shaded flat plane asset instantly tilts and pivots, staying completely locked at a perpendicular angle relative to the anchor rod.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-plane",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      inventoryCode: "A2.6-T",
      kind: "definition",
      title: "A2.6 Plane Equations from Points and Directions",
      bodyMarkdown:
        "What this means:\nWhen a plane is given by a point and two spanning directions $\\mathbf{u}$ and $\\mathbf{v}$, find a normal vector with\n\n$$\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}.$$\n\nThen use $\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0$. This converts parametric plane data into Cartesian form.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA plane is a perfectly flat, endless sheet, like a tabletop. To pin down its tilt you only need one stick poking straight out of it, the normal vector $\\mathbf{n}$. A point $\\mathbf{x}$ is on the plane exactly when the step from a known point $\\mathbf{a}$ to $\\mathbf{x}$ runs along the sheet, at a right angle to that stick: $$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$ Tilt the stick and the whole sheet tilts with it.\n\nWhy this matters:\nA single normal vector captures a whole flat surface in one tidy equation, and the cross product is how you find that normal from two directions lying in the plane.",
      bodyLatex: "\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-plane",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      inventoryCode: "A2.6-T",
      kind: "application",
      title: "A2.6 Distance from a Point to a Plane",
      bodyMarkdown:
        "What this means:\nFor a plane through $\\mathbf{a}$ with normal $\\mathbf{n}$, the distance from point $P$ with position vector $\\mathbf{p}$ is\n\n$$d=\\frac{|\\mathbf{n}\\cdot(\\mathbf{p}-\\mathbf{a})|}{\\|\\mathbf{n}\\|}.$$\n\nFor a Cartesian plane $ax+by+cz=d_0$, the same formula becomes $\\frac{|ap_x+bp_y+cp_z-d_0|}{\\sqrt{a^2+b^2+c^2}}$.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA plane is a perfectly flat, endless sheet, like a tabletop. To pin down its tilt you only need one stick poking straight out of it, the normal vector $\\mathbf{n}$. A point $\\mathbf{x}$ is on the plane exactly when the step from a known point $\\mathbf{a}$ to $\\mathbf{x}$ runs along the sheet, at a right angle to that stick: $$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$ Tilt the stick and the whole sheet tilts with it.\n\nWhy this matters:\nA single normal vector captures a whole flat surface in one tidy equation, and the cross product is how you find that normal from two directions lying in the plane.",
      bodyLatex:
        "d=\\frac{|\\mathbf{n}\\cdot(\\mathbf{p}-\\mathbf{a})|}{\\|\\mathbf{n}\\|}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-plane",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      inventoryCode: "A2.6-D",
      kind: "definition",
      title: "A2.6 Plane and Distance Definitions",
      bodyMarkdown:
        "What this means:\nThe Cartesian plane $ax+by+cz=d$ has normal vector $(a,b,c)$. A point lies on the plane exactly when its coordinates satisfy the equation. Distance from a point to the plane is the absolute signed normal projection divided by the normal length.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA plane is a perfectly flat, endless sheet, like a tabletop. To pin down its tilt you only need one stick poking straight out of it, the normal vector $\\mathbf{n}$. A point $\\mathbf{x}$ is on the plane exactly when the step from a known point $\\mathbf{a}$ to $\\mathbf{x}$ runs along the sheet, at a right angle to that stick: $$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$ Tilt the stick and the whole sheet tilts with it.\n\nWhy this matters:\nA single normal vector captures a whole flat surface in one tidy equation, and the cross product is how you find that normal from two directions lying in the plane.",
      bodyLatex: "ax+by+cz=d",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-plane",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      inventoryCode: "A2.6-C",
      kind: "computation",
      title: "A2.6 Plane and Distance Computations",
      bodyMarkdown:
        "What this means:\nPlane computations ask you to construct an equation, convert data, or compute a distance. The point-plane distance formula for $ax+by+cz=d$ and point $(x_0,y_0,z_0)$ is\n\n$$\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}.$$\n\nThe common mistake is using a direction vector instead of a normal vector.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA plane is a perfectly flat, endless sheet, like a tabletop. To pin down its tilt you only need one stick poking straight out of it, the normal vector $\\mathbf{n}$. A point $\\mathbf{x}$ is on the plane exactly when the step from a known point $\\mathbf{a}$ to $\\mathbf{x}$ runs along the sheet, at a right angle to that stick: $$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$ Tilt the stick and the whole sheet tilts with it.\n\nWhy this matters:\nA single normal vector captures a whole flat surface in one tidy equation, and the cross product is how you find that normal from two directions lying in the plane.",
      bodyLatex: "\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "a2-plane",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      inventoryCode: "A2.7-A",
      kind: "application",
      title: "A2.7 Maple-Style Vector Geometry Commands",
      bodyMarkdown:
        "What this means:\nMaple will not guess your syntax, so the vector commands must be typed exactly. The three you need combine dot products, cross products, and norms:\n\n$$\\texttt{dot(u,v)},\\quad \\texttt{cross(u,v)},\\quad \\texttt{norm(v)}.$$\n\nFormat every 3D vector with angle brackets as `<x, y, z>`, and nest operators carefully so a triple product reads as `dot(u, cross(v, w))`.\n\nSet up the geometry by hand first, then let the terminal verify the arithmetic.\n\nThis is the workflow that lets engineers script and check the full geometric bounds of a spatial system.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis lesson is about letting Maple (a computer-algebra program) do the vector arithmetic so you don't make slips by hand. You set up the geometry yourself, then type the operation and read off the answer. The three workhorses are $$\\texttt{dot(u,v)},\\quad \\texttt{cross(u,v)},\\quad \\texttt{norm(v)}.$$ Write 3D vectors with angle brackets like $\\texttt{<1,2,3>}$, and nest carefully so a triple product reads $\\texttt{dot(u, cross(v, w))}$.\n\nWhy this matters:\nIt turns the chapter's formulas into quick, reliable button-presses, so you can check answers and handle messy numbers without errors.",
      bodyLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
      visualDirective:
        "Utilize the interactive console macro chart below to build and verify your nested vector operations before pushing the final payload to the evaluator.",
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
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      inventoryCode: "A2.7-C",
      kind: "computation",
      title: "A2.7 Maple-Assisted Geometry Computations",
      bodyMarkdown:
        "What this means:\nMaple-assisted A2 computations are most useful for longer cross products, scalar triple products, and distance checks. The exam-quality workflow is still: choose the vectors, state the formula, compute, and interpret the output as a scalar, vector, area, or volume.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis lesson is about letting Maple (a computer-algebra program) do the vector arithmetic so you don't make slips by hand. You set up the geometry yourself, then type the operation and read off the answer. The three workhorses are $$\\texttt{dot(u,v)},\\quad \\texttt{cross(u,v)},\\quad \\texttt{norm(v)}.$$ Write 3D vectors with angle brackets like $\\texttt{<1,2,3>}$, and nest carefully so a triple product reads $\\texttt{dot(u, cross(v, w))}$.\n\nWhy this matters:\nIt turns the chapter's formulas into quick, reliable button-presses, so you can check answers and handle messy numbers without errors.",
      bodyLatex: "\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}",
      visualDirective: "",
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
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      inventoryCode: "A2.P-Q",
      kind: "computation",
      title: "A2 Practice Strategy",
      bodyMarkdown:
        "What this means:\nReal spatial engineering never tests one vector operation in isolation.\n\nChapter 2 practice is a final system-synthesis space.\n\nLengths, dot products, projections, cross products, triple products, and plane normals all collide here.\n\nTogether they evaluate the full geometric bounds of a structure.\n\nChoose the right product for the job — the dot product for angles and projections, the cross product for perpendicular vectors and area, the scalar triple product for volume, and a normal vector for planes.\n\nKeep terminal entries exact — `dot(u, v)`, `cross(u, v)`, `norm(v)`, and 3D vectors as `<x, y, z>`.\n\nThis is how an engineer maps the complete spatial envelope of a design before signing it off.\n\nWhy this matters:\nVector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.\n\nSmall example to anchor it:\nFor a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.\n\nCommon trap:\nUsing a line direction vector where a plane normal is required.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is a mixed grab-bag of exam-style questions covering all of Chapter 2 at once, with no labels telling you which tool to grab. The trick is to first ask what the question wants. Want an angle or a projection, reach for the dot product; want a perpendicular vector or an area, reach for the cross product; want a volume or a coplanar check, use the scalar triple product; describing a flat surface, use a normal vector and $\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0$.\n\nWhy this matters:\nPractising method-selection across the whole chapter is what real problems demand, since they never tell you which formula to use.",
      bodyLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      visualDirective:
        "Utilize the interactive console macro chart below to build and verify your nested vector operations before pushing the final payload to the evaluator.",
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
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      inventoryCode: "A2.1-T",
      title: "Compute a vector length",
      promptMarkdown: "Find the length of $\\mathbf{u}=(2,-3,6)$.",
      stepsMarkdown: [
        "Use $\\|\\mathbf{u}\\|=\\sqrt{2^2+(-3)^2+6^2}$.",
        "Add the squares: $4+9+36=49$.",
        "Therefore $\\|\\mathbf{u}\\|=\\sqrt{49}=7$."
      ],
      conclusionMarkdown:
        "Length is a scalar. Keep it separate from the vector whose size it measures.",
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
      id: "00000005-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      inventoryCode: "A2.1-C",
      title: "Compute distance between two points",
      promptMarkdown: "Find the distance from $P=(1,2,-1)$ to $Q=(4,-2,1)$.",
      stepsMarkdown: [
        "Compute the displacement $\\mathbf{q}-\\mathbf{p}=(3,-4,2)$.",
        "Take its length: $\\sqrt{3^2+(-4)^2+2^2}$.",
        "The distance is $\\sqrt{29}$."
      ],
      conclusionMarkdown:
        "Distance is the norm of endpoint minus start point, so the order only affects the displacement direction, not the distance.",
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
      id: "00000005-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      inventoryCode: "A2.2-T",
      title: "Find an angle using the dot product",
      promptMarkdown:
        "Find the angle between $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$.",
      stepsMarkdown: [
        "Compute $\\mathbf{u}\\cdot\\mathbf{v}=1\\cdot2+2\\cdot0+2\\cdot1=4$.",
        "Compute $\\|\\mathbf{u}\\|=3$ and $\\|\\mathbf{v}\\|=\\sqrt{5}$.",
        "Use $\\cos\\theta=\\frac{4}{3\\sqrt{5}}$.",
        "Therefore $\\theta=\\cos^{-1}\\left(\\frac{4}{3\\sqrt{5}}\\right)$."
      ],
      conclusionMarkdown:
        "The dot product gives the cosine of the angle only after dividing by both vector lengths.",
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
      id: "00000005-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      inventoryCode: "A2.2-D",
      title: "Calculate a dot product",
      promptMarkdown: "Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
      stepsMarkdown: [
        "Multiply matching components.",
        "$(3,-1,4)\\cdot(2,5,-2)=3\\cdot2+(-1)\\cdot5+4\\cdot(-2)$.",
        "The result is $6-5-8=-7$."
      ],
      conclusionMarkdown: "The dot product is a scalar, not a vector.",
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
      id: "00000005-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      inventoryCode: "A2.2-H",
      title: "Verify Cauchy-Schwarz in a case",
      promptMarkdown:
        "Check Cauchy-Schwarz for $\\mathbf{u}=(1,2)$ and $\\mathbf{v}=(2,-1)$.",
      stepsMarkdown: [
        "Compute $\\mathbf{u}\\cdot\\mathbf{v}=1\\cdot2+2\\cdot(-1)=0$.",
        "Compute $\\|\\mathbf{u}\\|=\\sqrt{5}$ and $\\|\\mathbf{v}\\|=\\sqrt{5}$.",
        "The inequality says $|0|\\leq5$, which is true."
      ],
      conclusionMarkdown:
        "When proving or using inequalities, keep the absolute value on the dot product.",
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
      id: "00000005-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      inventoryCode: "A2.2-C",
      title: "Use dot product to test an angle",
      promptMarkdown: "Determine whether $(1,1,0)$ and $(1,-1,2)$ are perpendicular.",
      stepsMarkdown: [
        "Compute the dot product: $1\\cdot1+1\\cdot(-1)+0\\cdot2=0$.",
        "Both vectors are non-zero.",
        "A zero dot product means the vectors are perpendicular."
      ],
      conclusionMarkdown:
        "Orthogonality is a dot product test: non-zero vectors are perpendicular exactly when their dot product is zero.",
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
      id: "00000005-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      inventoryCode: "A2.3-T",
      title: "Project one vector onto another",
      promptMarkdown: "Find $\\operatorname{proj}_{(1,2,0)}(3,0,1)$.",
      stepsMarkdown: [
        "Let $\\mathbf{a}=(3,0,1)$ and $\\mathbf{b}=(1,2,0)$.",
        "Compute $\\mathbf{a}\\cdot\\mathbf{b}=3$ and $\\mathbf{b}\\cdot\\mathbf{b}=5$.",
        "The projection is $\\frac{3}{5}(1,2,0)$.",
        "So $\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\left(\\frac35,\\frac65,0\\right)$."
      ],
      conclusionMarkdown:
        "The denominator is $\\mathbf{b}\\cdot\\mathbf{b}$, not $\\|\\mathbf{b}\\|$.",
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
      id: "00000005-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      inventoryCode: "A2.3-T",
      title: "Find a perpendicular residual",
      promptMarkdown:
        "For $\\mathbf{a}=(3,0,1)$ and $\\mathbf{b}=(1,2,0)$, find the residual after projecting $\\mathbf{a}$ onto $\\mathbf{b}$.",
      stepsMarkdown: [
        "From the projection calculation, $\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\left(\\frac35,\\frac65,0\\right)$.",
        "Subtract from $\\mathbf{a}$.",
        "$\\mathbf{a}_{\\perp}=\\left(3,0,1\\right)-\\left(\\frac35,\\frac65,0\\right)$.",
        "Thus $\\mathbf{a}_{\\perp}=\\left(\\frac{12}{5},-\\frac65,1\\right)$."
      ],
      conclusionMarkdown:
        "Check the result by confirming $\\mathbf{a}_{\\perp}\\cdot\\mathbf{b}=0$.",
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
      id: "00000005-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      inventoryCode: "A2.3-T",
      title: "Find a missing component for orthogonality",
      promptMarkdown: "Find $k$ so that $(2,k,1)$ is orthogonal to $(3,-1,4)$.",
      stepsMarkdown: [
        "Set the dot product equal to zero.",
        "$(2,k,1)\\cdot(3,-1,4)=6-k+4$.",
        "Solve $10-k=0$.",
        "Thus $k=10$."
      ],
      conclusionMarkdown: "Orthogonality problems often become one scalar equation.",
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
      id: "00000005-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      inventoryCode: "A2.3-T",
      title: "Compute point-line distance",
      promptMarkdown:
        "Find the distance from $Q=(1,2,2)$ to the line through $P=(1,0,0)$ in direction $(0,1,0)$.",
      stepsMarkdown: [
        "Compute $\\mathbf{a}=\\overrightarrow{PQ}=(0,2,2)$.",
        "Project onto $\\mathbf{d}=(0,1,0)$: $\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}=(0,2,0)$.",
        "The perpendicular component is $(0,2,2)-(0,2,0)=(0,0,2)$.",
        "The distance is $2$."
      ],
      conclusionMarkdown:
        "Use the vector from the line to the point, then remove the parallel part.",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      inventoryCode: "A2.3-D",
      title: "Compare scalar and vector projections",
      promptMarkdown:
        "For $\\mathbf{a}=(3,4)$ and $\\mathbf{b}=(1,0)$, find the scalar and vector projection of $\\mathbf{a}$ on $\\mathbf{b}$.",
      stepsMarkdown: [
        "The scalar projection is $\\frac{(3,4)\\cdot(1,0)}{\\|(1,0)\\|}=3$.",
        "The vector projection is $3(1,0)=(3,0)$.",
        "The residual is $(0,4)$, perpendicular to $\\mathbf{b}$."
      ],
      conclusionMarkdown:
        "Scalar projection is a number; vector projection is a vector.",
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
      id: "00000005-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      inventoryCode: "A2.3-H",
      title: "Derive the projection coefficient",
      promptMarkdown:
        "Derive the coefficient $\\lambda$ for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      stepsMarkdown: [
        "Require the residual to be orthogonal: $(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0$.",
        "Expand: $\\mathbf{a}\\cdot\\mathbf{b}-\\lambda(\\mathbf{b}\\cdot\\mathbf{b})=0$.",
        "Solve for $\\lambda$: $\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}$."
      ],
      conclusionMarkdown:
        "Projection is not a memorised trick; it is the unique parallel vector whose error is perpendicular.",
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
      id: "00000005-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      inventoryCode: "A2.3-C",
      title: "Decompose into parallel and perpendicular parts",
      promptMarkdown:
        "Decompose $\\mathbf{a}=(2,3)$ into parts parallel and perpendicular to $\\mathbf{b}=(1,1)$.",
      stepsMarkdown: [
        "$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{5}{2}(1,1)=\\left(\\frac52,\\frac52\\right)$.",
        "The perpendicular part is $(2,3)-\\left(\\frac52,\\frac52\\right)=\\left(-\\frac12,\\frac12\\right)$.",
        "Check: $\\left(-\\frac12,\\frac12\\right)\\cdot(1,1)=0$."
      ],
      conclusionMarkdown:
        "A projection answer is incomplete unless you know which part is parallel and which part is perpendicular.",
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
      id: "00000005-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      inventoryCode: "A2.4-T",
      title: "Compute a cross product",
      promptMarkdown: "Find $(1,2,3)\\times(0,1,4)$.",
      stepsMarkdown: [
        "Use $\\mathbf{u}\\times\\mathbf{v}=(u_2v_3-u_3v_2,u_3v_1-u_1v_3,u_1v_2-u_2v_1)$.",
        "Compute $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)$.",
        "The result is $(5,-4,1)$."
      ],
      conclusionMarkdown:
        "Check a cross product by dotting it with both original vectors; both dot products should be zero.",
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
      id: "00000005-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      inventoryCode: "A2.4-T",
      title: "Use anti-commutativity",
      promptMarkdown:
        "If $\\mathbf{u}\\times\\mathbf{v}=(2,-1,5)$, find $\\mathbf{v}\\times\\mathbf{u}$.",
      stepsMarkdown: [
        "Reverse the order of the cross product.",
        "Use $\\mathbf{v}\\times\\mathbf{u}=-(\\mathbf{u}\\times\\mathbf{v})$.",
        "Therefore $\\mathbf{v}\\times\\mathbf{u}=(-2,1,-5)$."
      ],
      conclusionMarkdown: "Changing the order changes the sign of the cross product.",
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
      id: "00000005-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      inventoryCode: "A2.4-T",
      title: "Detect parallel vectors with a cross product",
      promptMarkdown: "Use the cross product idea to classify $(1,2,3)$ and $(2,4,6)$.",
      stepsMarkdown: [
        "The second vector is $2(1,2,3)$.",
        "The vectors are parallel, so the sine of the angle between them is zero.",
        "Therefore their cross product is $\\mathbf{0}$."
      ],
      conclusionMarkdown:
        "A zero cross product for non-zero vectors means the vectors are parallel.",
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
      id: "00000005-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      inventoryCode: "A2.4-T",
      title: "Find a triangle area",
      promptMarkdown:
        "Find the area of the triangle with vertices $A=(0,0,0)$, $B=(1,2,0)$, and $C=(0,1,2)$.",
      stepsMarkdown: [
        "Use side vectors $\\overrightarrow{AB}=(1,2,0)$ and $\\overrightarrow{AC}=(0,1,2)$.",
        "$\\overrightarrow{AB}\\times\\overrightarrow{AC}=(4,-2,1)$.",
        "The parallelogram area is $\\sqrt{4^2+(-2)^2+1^2}=\\sqrt{21}$.",
        "The triangle area is $\\frac{\\sqrt{21}}{2}$."
      ],
      conclusionMarkdown: "Use half the cross-product magnitude for a triangle.",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      inventoryCode: "A2.4-D",
      title: "Use standard basis orientation",
      promptMarkdown: "Find $\\mathbf{j}\\times\\mathbf{i}$.",
      stepsMarkdown: [
        "Known orientation gives $\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k}$.",
        "Reverse the order to change the sign.",
        "Thus $\\mathbf{j}\\times\\mathbf{i}=-\\mathbf{k}$."
      ],
      conclusionMarkdown:
        "Right-hand orientation is part of the definition, not a diagram-only convention.",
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
      id: "00000005-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      inventoryCode: "A2.4-H",
      title: "Verify perpendicularity of a cross product",
      promptMarkdown:
        "For $(1,2,3)\\times(0,1,4)=(5,-4,1)$, verify perpendicularity to $(1,2,3)$.",
      stepsMarkdown: [
        "Compute $(5,-4,1)\\cdot(1,2,3)$.",
        "The dot product is $5-8+3=0$.",
        "Therefore $(5,-4,1)$ is perpendicular to $(1,2,3)$."
      ],
      conclusionMarkdown:
        "Dot-product checks are a fast way to catch cross-product arithmetic errors.",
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
      id: "00000005-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      inventoryCode: "A2.4-C",
      title: "Find a perpendicular vector",
      promptMarkdown: "Find a vector perpendicular to $(1,1,0)$ and $(2,0,1)$.",
      stepsMarkdown: [
        "Compute the cross product $(1,1,0)\\times(2,0,1)$.",
        "The result is $(1,-1,-2)$.",
        "This vector is perpendicular to both input vectors."
      ],
      conclusionMarkdown:
        "Any non-zero scalar multiple of the cross product is also a valid perpendicular vector.",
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
      id: "00000005-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      inventoryCode: "A2.5-T",
      title: "Compute a scalar triple product",
      promptMarkdown:
        "Compute $\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$ for $\\mathbf{a}=(1,0,2)$, $\\mathbf{b}=(0,1,1)$, and $\\mathbf{c}=(2,1,0)$.",
      stepsMarkdown: [
        "First compute $\\mathbf{b}\\times\\mathbf{c}=(-1,2,-2)$.",
        "Dot with $\\mathbf{a}$: $(1,0,2)\\cdot(-1,2,-2)$.",
        "The scalar triple product is $-1+0-4=-5$."
      ],
      conclusionMarkdown: "The parallelepiped volume is $|-5|=5$.",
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
      id: "00000005-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      inventoryCode: "A2.5-D",
      title: "Detect coplanarity",
      promptMarkdown: "Show that $(1,0,0)$, $(0,1,0)$, and $(2,3,0)$ are coplanar.",
      stepsMarkdown: [
        "Compute $(0,1,0)\\times(2,3,0)=(0,0,-2)$.",
        "Dot with $(1,0,0)$ to get 0.",
        "The scalar triple product is zero."
      ],
      conclusionMarkdown:
        "A zero scalar triple product means zero volume, so the vectors are coplanar.",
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
      id: "00000005-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      inventoryCode: "A2.5-C",
      title: "Find a parallelepiped volume",
      promptMarkdown: "Find the volume spanned by $(1,0,2)$, $(0,1,1)$, and $(2,1,0)$.",
      stepsMarkdown: [
        "From the scalar triple product calculation, the signed value is $-5$.",
        "Volume uses the absolute value.",
        "Therefore the volume is $5$."
      ],
      conclusionMarkdown:
        "Do not report a negative ordinary volume; use the absolute value.",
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
      id: "00000005-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      inventoryCode: "A2.6-T",
      title: "Build a plane from a point and normal",
      promptMarkdown: "Find the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      stepsMarkdown: [
        "Use $\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0$.",
        "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$.",
        "Expand: $3(x-1)-(y-2)+2z=0$.",
        "The Cartesian equation is $3x-y+2z=1$."
      ],
      conclusionMarkdown:
        "A normal vector gives the coefficients of the Cartesian plane equation.",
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
      id: "00000005-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      inventoryCode: "A2.6-T",
      title: "Convert spanning directions to a plane equation",
      promptMarkdown:
        "Find a Cartesian equation for the plane through $(1,0,0)$ with directions $(1,1,0)$ and $(0,1,2)$.",
      stepsMarkdown: [
        "Compute the normal: $(1,1,0)\\times(0,1,2)=(2,-2,1)$.",
        "Use the point $(1,0,0)$.",
        "$(2,-2,1)\\cdot((x,y,z)-(1,0,0))=0$.",
        "So $2x-2y+z=2$."
      ],
      conclusionMarkdown:
        "The cross product turns two in-plane directions into a normal vector.",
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
      id: "00000005-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      inventoryCode: "A2.6-T",
      title: "Compute point-plane distance",
      promptMarkdown: "Find the distance from $(1,2,3)$ to the plane $2x-y+2z=4$.",
      stepsMarkdown: [
        "Use normal $\\mathbf{n}=(2,-1,2)$.",
        "Compute $|2(1)-2+2(3)-4|=|2|=2$.",
        "Compute $\\|\\mathbf{n}\\|=\\sqrt{2^2+(-1)^2+2^2}=3$.",
        "The distance is $\\frac{2}{3}$."
      ],
      conclusionMarkdown: "The absolute value makes distance non-negative.",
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
      id: "00000005-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      inventoryCode: "A2.6-D",
      title: "Read a normal vector from a plane",
      promptMarkdown: "For the plane $4x-y+3z=7$, state a normal vector.",
      stepsMarkdown: [
        "Read the coefficients of $x$, $y$, and $z$.",
        "A normal vector is $(4,-1,3)$.",
        "Any non-zero scalar multiple of this vector is also normal."
      ],
      conclusionMarkdown: "Plane coefficients are normal-vector components.",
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
      id: "00000005-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      inventoryCode: "A2.6-C",
      title: "Distance from a point to a Cartesian plane",
      promptMarkdown: "Find the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      stepsMarkdown: [
        "Substitute the point: $0+2(1)+2(2)-3=3$.",
        "Take absolute value: $|3|=3$.",
        "Compute the normal length: $\\sqrt{1^2+2^2+2^2}=3$.",
        "The distance is $1$."
      ],
      conclusionMarkdown: "Use the normal length in the denominator.",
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
      id: "00000005-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      inventoryCode: "A2.7-A",
      title: "Check a dot product with software",
      promptMarkdown: "Use a Maple-style workflow to check $(1,2,3)\\cdot(4,0,-1)$.",
      stepsMarkdown: [
        "Set up the mathematical calculation: $1\\cdot4+2\\cdot0+3\\cdot(-1)$.",
        "The value is $1$.",
        "A software check should reproduce this scalar, not replace the setup."
      ],
      conclusionMarkdown:
        "For exam work, show the dot product expression before relying on a computed value.",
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
      id: "00000005-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      inventoryCode: "A2.7-C",
      title: "Check a plane normal with software",
      promptMarkdown:
        "Use a Maple-style check for the normal to directions $(1,1,0)$ and $(0,1,2)$.",
      stepsMarkdown: [
        "Mathematically, compute $(1,1,0)\\times(0,1,2)$.",
        "The result is $(2,-2,1)$.",
        "Software can verify the cross product, then dot checks confirm it is perpendicular to both directions."
      ],
      conclusionMarkdown:
        "A software normal is useful only after you know why a normal is needed.",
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
      id: "00000005-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      inventoryCode: "A2.P-Q",
      title: "Choose the right A2 tool",
      promptMarkdown:
        "A problem asks for the area of a triangle in $\\mathbb{R}^3$. What product should you use first?",
      stepsMarkdown: [
        "Form two side vectors from a common vertex.",
        "Compute their cross product.",
        "Take half the magnitude for the triangle area.",
        "Use the dot product only as a check for perpendicularity, not as the area calculation."
      ],
      conclusionMarkdown:
        "A2 exam fluency is mostly product selection followed by careful vector arithmetic.",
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
      id: "00000006-0000-4000-8000-000000000034",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      inventoryCode: "A2.1-T",
      title: "Practice set: A2.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333",
        "00000007-0000-4000-8000-000000000334",
        "00000007-0000-4000-8000-000000000335"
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
      id: "00000006-0000-4000-8000-000000000035",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      inventoryCode: "A2.1-C",
      title: "Practice set: A2.1-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343",
        "00000007-0000-4000-8000-000000000344",
        "00000007-0000-4000-8000-000000000345"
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
      id: "00000006-0000-4000-8000-000000000036",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      inventoryCode: "A2.2-T",
      title: "Practice set: A2.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353",
        "00000007-0000-4000-8000-000000000354",
        "00000007-0000-4000-8000-000000000355"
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
      id: "00000006-0000-4000-8000-000000000037",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      inventoryCode: "A2.2-D",
      title: "Practice set: A2.2-D",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000038",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      inventoryCode: "A2.2-H",
      title: "Practice set: A2.2-H",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000039",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      inventoryCode: "A2.2-C",
      title: "Practice set: A2.2-C",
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
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000040",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000041",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000042",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      inventoryCode: "A2.3-T",
      title: "Practice set: A2.3-T",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000043",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      inventoryCode: "A2.3-D",
      title: "Practice set: A2.3-D",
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
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000045",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      inventoryCode: "A2.3-H",
      title: "Practice set: A2.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443"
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
      id: "00000006-0000-4000-8000-000000000046",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      inventoryCode: "A2.3-C",
      title: "Practice set: A2.3-C",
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
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000047",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000048",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000049",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      inventoryCode: "A2.4-T",
      title: "Practice set: A2.4-T",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000050",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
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
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      inventoryCode: "A2.4-D",
      title: "Practice set: A2.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503",
        "00000007-0000-4000-8000-000000000504",
        "00000007-0000-4000-8000-000000000505"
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
      id: "00000006-0000-4000-8000-000000000052",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      inventoryCode: "A2.4-H",
      title: "Practice set: A2.4-H",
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
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000053",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      inventoryCode: "A2.4-C",
      title: "Practice set: A2.4-C",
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
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000054",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      inventoryCode: "A2.5-T",
      title: "Practice set: A2.5-T",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000055",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      inventoryCode: "A2.5-D",
      title: "Practice set: A2.5-D",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000056",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      inventoryCode: "A2.5-C",
      title: "Practice set: A2.5-C",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000057",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      inventoryCode: "A2.6-T",
      title: "Practice set: A2.6-T",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000058",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      inventoryCode: "A2.6-T",
      title: "Practice set: A2.6-T",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000059",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      inventoryCode: "A2.6-T",
      title: "Practice set: A2.6-T",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000060",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      inventoryCode: "A2.6-D",
      title: "Practice set: A2.6-D",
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
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000061",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      inventoryCode: "A2.6-C",
      title: "Practice set: A2.6-C",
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
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000062",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      inventoryCode: "A2.7-A",
      title: "Practice set: A2.7-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613"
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
      id: "00000006-0000-4000-8000-000000000063",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      inventoryCode: "A2.7-C",
      title: "Practice set: A2.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623"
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
      id: "00000006-0000-4000-8000-000000000064",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000002",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      inventoryCode: "A2.P-Q",
      title: "Practice set: A2.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633"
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
      id: "00000007-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.1-T: For $P=(1,2,-1)$ and $Q=(4,-2,1)$, type the exact distance using Maple-style input.",
      promptLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{29}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.1 Lengths needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The displacement is $(3,-4,2)$, so the distance is $\\sqrt{3^2+(-4)^2+2^2}=\\sqrt{29}$.",
      solutionLatex: "\\sqrt{29}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "definition",
        "A2.1-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type your exact surd expression using explicit operators, e.g., sqrt(3)/2 or (sqrt(6) + sqrt(2))/4"
    },
    {
      id: "00000007-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.1-T: Compute the length of $(2,-3,6)$.",
      promptLatex: "\\|(2,-3,6)\\|",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.1 Lengths needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\sqrt{2^2+(-3)^2+6^2}=\\sqrt{49}=7$.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "definition",
        "A2.1-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.1-T: Choose the correct interpretation of point distance.",
      promptLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000333-a",
          label: "A",
          bodyMarkdown:
            "Distance between points is the norm of their displacement vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000333-b",
          label: "B",
          bodyMarkdown:
            "Distance is found by adding the point coordinates before taking a norm."
        },
        {
          id: "00000007-0000-4000-8000-000000000333-c",
          label: "C",
          bodyMarkdown:
            "Distance is a vector pointing from the first point to the second."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000333-a"]
      },
      hints: [
        "Decide which geometric tool A2.1 Lengths needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Distance is a scalar, computed as the length of endpoint minus start point.",
      solutionLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "definition",
        "A2.1-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.1-T: Compute $\\|(3,4,12)\\|$.",
      promptLatex: "\\|(3,4,12)\\|",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.1 Lengths needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\sqrt{9+16+144}=13$.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "definition",
        "A2.1-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000034",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.1-T: Enter the displacement vector from $P=(1,2,-1)$ to $Q=(4,-2,1)$.",
      promptLatex: "(4,-2,1)-(1,2,-1)",
      validation: {
        kind: "vector",
        expected: [3, -4, 2],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.1 Lengths needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$Q-P=(3,-4,2)$.",
      solutionLatex: "(3,-4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "definition",
        "A2.1-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.1-C: For $P=(1,2,-1)$ and $Q=(4,-2,1)$, type the exact distance using Maple-style input.",
      promptLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{29}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.1 Lengths needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The displacement is $(3,-4,2)$, so the distance is $\\sqrt{3^2+(-4)^2+2^2}=\\sqrt{29}$.",
      solutionLatex: "\\sqrt{29}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "computation",
        "A2.1-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type your exact surd expression using explicit operators, e.g., sqrt(3)/2 or (sqrt(6) + sqrt(2))/4"
    },
    {
      id: "00000007-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.1-C: Compute the length of $(2,-3,6)$.",
      promptLatex: "\\|(2,-3,6)\\|",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.1 Lengths needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\sqrt{2^2+(-3)^2+6^2}=\\sqrt{49}=7$.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "computation",
        "A2.1-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.1-C: Choose the correct interpretation of point distance.",
      promptLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000343-a",
          label: "A",
          bodyMarkdown:
            "Distance between points is the norm of their displacement vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000343-b",
          label: "B",
          bodyMarkdown:
            "Distance is found by adding the point coordinates before taking a norm."
        },
        {
          id: "00000007-0000-4000-8000-000000000343-c",
          label: "C",
          bodyMarkdown:
            "Distance is a vector pointing from the first point to the second."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000343-a"]
      },
      hints: [
        "Decide which geometric tool A2.1 Lengths needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Distance is a scalar, computed as the length of endpoint minus start point.",
      solutionLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "computation",
        "A2.1-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.1-C: Compute $\\|(3,4,12)\\|$.",
      promptLatex: "\\|(3,4,12)\\|",
      validation: {
        kind: "numeric",
        expected: 13,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.1 Lengths needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$\\sqrt{9+16+144}=13$.",
      solutionLatex: "13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "computation",
        "A2.1-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000035",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.1-C: Enter the displacement vector from $P=(1,2,-1)$ to $Q=(4,-2,1)$.",
      promptLatex: "(4,-2,1)-(1,2,-1)",
      validation: {
        kind: "vector",
        expected: [3, -4, 2],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.1 Lengths needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$Q-P=(3,-4,2)$.",
      solutionLatex: "(3,-4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ],
      tags: [
        "A2",
        "A2.1",
        "computation",
        "A2.1-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.2-T: For $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$, type $\\cos\\theta$.",
      promptLatex:
        "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{4}{3\\sqrt{5}}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$\\mathbf{u}\\cdot\\mathbf{v}=4$, $\\|\\mathbf{u}\\|=3$, and $\\|\\mathbf{v}\\|=\\sqrt5$, so $\\cos\\theta=\\frac{4}{3\\sqrt5}$.",
      solutionLatex: "\\frac{4}{3\\sqrt{5}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type your exact surd expression using explicit operators, e.g., sqrt(3)/2 or (sqrt(6) + sqrt(2))/4"
    },
    {
      id: "00000007-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-T: Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
      promptLatex: "(3,-1,4)\\cdot(2,5,-2)",
      validation: {
        kind: "numeric",
        expected: -7,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$3\\cdot2+(-1)\\cdot5+4\\cdot(-2)=6-5-8=-7$.",
      solutionLatex: "-7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.2-T: Choose the correct dot-product angle interpretation.",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000353-a",
          label: "A",
          bodyMarkdown:
            "For non-zero vectors, a zero dot product means the angle is $90^\\circ$."
        },
        {
          id: "00000007-0000-4000-8000-000000000353-b",
          label: "B",
          bodyMarkdown: "A zero dot product means one vector must be the zero vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000353-c",
          label: "C",
          bodyMarkdown: "A positive dot product always means the vectors are parallel."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000353-a"]
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "For non-zero vectors, $\\mathbf{u}\\cdot\\mathbf{v}=0$ is the orthogonality test.",
      solutionLatex: "\\mathbf{u}\\perp\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.2-T: Fill the key objects in the Cauchy-Schwarz inequality.",
      promptLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000003621",
            promptMarkdown: "Left side of Cauchy-Schwarz.",
            acceptedLatex: ["|\\mathbf{u}\\cdot\\mathbf{v}|"],
            hintMarkdown: "The left side is the absolute value of the dot product."
          },
          {
            id: "00000012-0000-4000-8000-000000003622",
            promptMarkdown: "Right side of Cauchy-Schwarz.",
            acceptedLatex: ["\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|"],
            hintMarkdown: "The right side is the product of the two lengths."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Cauchy-Schwarz bounds the absolute dot product by the product of vector lengths.",
      solutionLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000036",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-T: Compute $(1,1,0)\\cdot(1,-1,2)$.",
      promptLatex: "(1,1,0)\\cdot(1,-1,2)",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$1-1+0=0$, so the vectors are perpendicular.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.2-D: For $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$, type $\\cos\\theta$.",
      promptLatex:
        "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{4}{3\\sqrt{5}}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$\\mathbf{u}\\cdot\\mathbf{v}=4$, $\\|\\mathbf{u}\\|=3$, and $\\|\\mathbf{v}\\|=\\sqrt5$, so $\\cos\\theta=\\frac{4}{3\\sqrt5}$.",
      solutionLatex: "\\frac{4}{3\\sqrt{5}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type your exact surd expression using explicit operators, e.g., sqrt(3)/2 or (sqrt(6) + sqrt(2))/4"
    },
    {
      id: "00000007-0000-4000-8000-000000000362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-D: Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
      promptLatex: "(3,-1,4)\\cdot(2,5,-2)",
      validation: {
        kind: "numeric",
        expected: -7,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$3\\cdot2+(-1)\\cdot5+4\\cdot(-2)=6-5-8=-7$.",
      solutionLatex: "-7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.2-D: Choose the correct dot-product angle interpretation.",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000363-a",
          label: "A",
          bodyMarkdown:
            "For non-zero vectors, a zero dot product means the angle is $90^\\circ$."
        },
        {
          id: "00000007-0000-4000-8000-000000000363-b",
          label: "B",
          bodyMarkdown: "A zero dot product means one vector must be the zero vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000363-c",
          label: "C",
          bodyMarkdown: "A positive dot product always means the vectors are parallel."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000363-a"]
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "For non-zero vectors, $\\mathbf{u}\\cdot\\mathbf{v}=0$ is the orthogonality test.",
      solutionLatex: "\\mathbf{u}\\perp\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.2-D: Fill the key objects in the Cauchy-Schwarz inequality.",
      promptLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000003721",
            promptMarkdown: "Left side of Cauchy-Schwarz.",
            acceptedLatex: ["|\\mathbf{u}\\cdot\\mathbf{v}|"],
            hintMarkdown: "The left side is the absolute value of the dot product."
          },
          {
            id: "00000012-0000-4000-8000-000000003722",
            promptMarkdown: "Right side of Cauchy-Schwarz.",
            acceptedLatex: ["\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|"],
            hintMarkdown: "The right side is the product of the two lengths."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Cauchy-Schwarz bounds the absolute dot product by the product of vector lengths.",
      solutionLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000037",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-D: Compute $(1,1,0)\\cdot(1,-1,2)$.",
      promptLatex: "(1,1,0)\\cdot(1,-1,2)",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$1-1+0=0$, so the vectors are perpendicular.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "definition",
        "A2.2-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.2-H: For $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$, type $\\cos\\theta$.",
      promptLatex:
        "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{4}{3\\sqrt{5}}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$\\mathbf{u}\\cdot\\mathbf{v}=4$, $\\|\\mathbf{u}\\|=3$, and $\\|\\mathbf{v}\\|=\\sqrt5$, so $\\cos\\theta=\\frac{4}{3\\sqrt5}$.",
      solutionLatex: "\\frac{4}{3\\sqrt{5}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint:
        "Type your exact surd expression using explicit operators, e.g., sqrt(3)/2 or (sqrt(6) + sqrt(2))/4"
    },
    {
      id: "00000007-0000-4000-8000-000000000372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-H: Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
      promptLatex: "(3,-1,4)\\cdot(2,5,-2)",
      validation: {
        kind: "numeric",
        expected: -7,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$3\\cdot2+(-1)\\cdot5+4\\cdot(-2)=6-5-8=-7$.",
      solutionLatex: "-7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.2-H: Choose the correct dot-product angle interpretation.",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000373-a",
          label: "A",
          bodyMarkdown:
            "For non-zero vectors, a zero dot product means the angle is $90^\\circ$."
        },
        {
          id: "00000007-0000-4000-8000-000000000373-b",
          label: "B",
          bodyMarkdown: "A zero dot product means one vector must be the zero vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000373-c",
          label: "C",
          bodyMarkdown: "A positive dot product always means the vectors are parallel."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000373-a"]
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "For non-zero vectors, $\\mathbf{u}\\cdot\\mathbf{v}=0$ is the orthogonality test.",
      solutionLatex: "\\mathbf{u}\\perp\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.2-H: Fill the key objects in the Cauchy-Schwarz inequality.",
      promptLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000003821",
            promptMarkdown: "Left side of Cauchy-Schwarz.",
            acceptedLatex: ["|\\mathbf{u}\\cdot\\mathbf{v}|"],
            hintMarkdown: "The left side is the absolute value of the dot product."
          },
          {
            id: "00000012-0000-4000-8000-000000003822",
            promptMarkdown: "Right side of Cauchy-Schwarz.",
            acceptedLatex: ["\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|"],
            hintMarkdown: "The right side is the product of the two lengths."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Cauchy-Schwarz bounds the absolute dot product by the product of vector lengths.",
      solutionLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000038",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-H: Compute $(1,1,0)\\cdot(1,-1,2)$.",
      promptLatex: "(1,1,0)\\cdot(1,-1,2)",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$1-1+0=0$, so the vectors are perpendicular.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ],
      tags: ["A2", "A2.2", "theorem", "A2.2-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.2-C: For $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$, type $\\cos\\theta$.",
      promptLatex:
        "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{4}{3\\sqrt{5}}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$\\mathbf{u}\\cdot\\mathbf{v}=4$, $\\|\\mathbf{u}\\|=3$, and $\\|\\mathbf{v}\\|=\\sqrt5$, so $\\cos\\theta=\\frac{4}{3\\sqrt5}$.",
      solutionLatex: "\\frac{4}{3\\sqrt{5}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "computation",
        "A2.2-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type your exact surd expression using explicit operators, e.g., sqrt(3)/2 or (sqrt(6) + sqrt(2))/4"
    },
    {
      id: "00000007-0000-4000-8000-000000000382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-C: Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
      promptLatex: "(3,-1,4)\\cdot(2,5,-2)",
      validation: {
        kind: "numeric",
        expected: -7,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$3\\cdot2+(-1)\\cdot5+4\\cdot(-2)=6-5-8=-7$.",
      solutionLatex: "-7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "computation",
        "A2.2-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.2-C: Choose the correct dot-product angle interpretation.",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000383-a",
          label: "A",
          bodyMarkdown:
            "For non-zero vectors, a zero dot product means the angle is $90^\\circ$."
        },
        {
          id: "00000007-0000-4000-8000-000000000383-b",
          label: "B",
          bodyMarkdown: "A zero dot product means one vector must be the zero vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000383-c",
          label: "C",
          bodyMarkdown: "A positive dot product always means the vectors are parallel."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000383-a"]
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "For non-zero vectors, $\\mathbf{u}\\cdot\\mathbf{v}=0$ is the orthogonality test.",
      solutionLatex: "\\mathbf{u}\\perp\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "computation",
        "A2.2-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.2-C: Fill the key objects in the Cauchy-Schwarz inequality.",
      promptLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000003921",
            promptMarkdown: "Left side of Cauchy-Schwarz.",
            acceptedLatex: ["|\\mathbf{u}\\cdot\\mathbf{v}|"],
            hintMarkdown: "The left side is the absolute value of the dot product."
          },
          {
            id: "00000012-0000-4000-8000-000000003922",
            promptMarkdown: "Right side of Cauchy-Schwarz.",
            acceptedLatex: ["\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|"],
            hintMarkdown: "The right side is the product of the two lengths."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Cauchy-Schwarz bounds the absolute dot product by the product of vector lengths.",
      solutionLatex:
        "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "computation",
        "A2.2-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000039",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.2-C: Compute $(1,1,0)\\cdot(1,-1,2)$.",
      promptLatex: "(1,1,0)\\cdot(1,-1,2)",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.2 The dot product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$1-1+0=0$, so the vectors are perpendicular.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ],
      tags: [
        "A2",
        "A2.2",
        "computation",
        "A2.2-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000393-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000393-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000393-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000393-a"]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000040",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004031",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004032",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000403-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000403-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000403-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000403-a"]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000041",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004131",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004132",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000413-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000413-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000413-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000413-a"]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000042",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004231",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004232",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000423-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000423-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000423-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000423-a"]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-T: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000043",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-T: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004331",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004332",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "application",
        "A2.3-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-D: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-D: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-D: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000433-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000433-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000433-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000433-a"]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-D: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000044",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-D: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004431",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004432",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "definition",
        "A2.3-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A2.3-H: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      tags: ["A2", "A2.3", "theorem", "A2.3-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "A2.3-H: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      tags: ["A2", "A2.3", "theorem", "A2.3-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000045",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A2.3-H: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000443-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000443-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000443-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000443-a"]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ],
      tags: ["A2", "A2.3", "theorem", "A2.3-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.3-C: Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
      promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$.",
      solutionLatex:
        "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "computation",
        "A2.3-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.3-C: Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
      promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
      validation: {
        kind: "vector",
        expected: [0.6, 1.2, 0],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$.",
      solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "computation",
        "A2.3-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.3-C: Choose the correct point-line distance principle.",
      promptLatex:
        "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000453-a",
          label: "A",
          bodyMarkdown:
            "A point-line distance is the length of the component perpendicular to the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000453-b",
          label: "B",
          bodyMarkdown:
            "A point-line distance is the length of the projection onto the line direction."
        },
        {
          id: "00000007-0000-4000-8000-000000000453-c",
          label: "C",
          bodyMarkdown:
            "A point-line distance is found by dotting the point coordinates with the line point."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000453-a"]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Remove the parallel component; the remaining perpendicular component gives the distance.",
      solutionLatex:
        "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "computation",
        "A2.3-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.3-C: Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
      promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "computation",
        "A2.3-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000046",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.3-C: Fill the derivation of the projection coefficient.",
      promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004631",
            promptMarkdown: "Orthogonality equation for the projection residual.",
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction."
          },
          {
            id: "00000012-0000-4000-8000-000000004632",
            promptMarkdown: "Projection coefficient.",
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.3 Orthogonality and projection needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The projection coefficient is forced by the perpendicular-residual condition.",
      solutionLatex:
        "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ],
      tags: [
        "A2",
        "A2.3",
        "computation",
        "A2.3-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000463-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000463-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000463-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000463-a"]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000047",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004741",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000004742",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "A2.4-T: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      kind: "vector",
      difficulty: 2,
      promptMarkdown: "A2.4-T: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000048",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "A2.4-T: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000473-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000473-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000473-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000473-a"]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000483-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000483-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000483-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000483-a"]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000049",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004941",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000004942",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-T", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "application",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "application",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000493-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000493-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000493-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000493-a"]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "application",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-T: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "application",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000050",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-T: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005041",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000005042",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "application",
        "A2.4-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-D: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-D: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-D: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000503-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000503-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000503-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000503-a"]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-D: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000051",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-D: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005141",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000005142",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "definition",
        "A2.4-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-H: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-H: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-H: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000513-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000513-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000513-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000513-a"]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-H: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000052",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-H: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005241",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000005242",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ],
      tags: ["A2", "A2.4", "theorem", "A2.4-H", "exam-style", "authored-a2-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A2.4-C: Type the anti-commutativity rule for the cross product.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The order of a cross product controls orientation; reversing the order changes the sign.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "computation",
        "A2.4-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "vector",
      difficulty: 1,
      promptMarkdown: "A2.4-C: Enter $(1,2,3)\\times(0,1,4)$.",
      promptLatex: "(1,2,3)\\times(0,1,4)",
      validation: {
        kind: "vector",
        expected: [5, -4, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$.",
      solutionLatex: "(5,-4,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "computation",
        "A2.4-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.4-C: Choose the correct geometric meaning of cross-product magnitude.",
      promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000523-a",
          label: "A",
          bodyMarkdown:
            "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000523-b",
          label: "B",
          bodyMarkdown: "The dot product magnitude is the parallelogram area."
        },
        {
          id: "00000007-0000-4000-8000-000000000523-c",
          label: "C",
          bodyMarkdown:
            "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000523-a"]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross-product magnitude is the area scale from the sine of the angle between the vectors.",
      solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "computation",
        "A2.4-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.4-C: Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
      promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
      validation: {
        kind: "numeric",
        expected: 2.291287847,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$.",
      solutionLatex: "\\frac{\\sqrt{21}}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "computation",
        "A2.4-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000053",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A2.4-C: Fill the perpendicularity checks for a cross product.",
      promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000005341",
            promptMarkdown: "Dot check with the first vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector."
          },
          {
            id: "00000012-0000-4000-8000-000000005342",
            promptMarkdown: "Dot check with the second vector.",
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector."
          }
        ]
      },
      hints: [
        "Decide which geometric tool A2.4 The cross product needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A correct cross product is normal to both input vectors.",
      solutionLatex:
        "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ],
      tags: [
        "A2",
        "A2.4",
        "computation",
        "A2.4-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000000531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.5-T: Type the scalar triple product of $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$.",
      promptLatex: "[\\mathbf{a},\\mathbf{b},\\mathbf{c}]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Dot one vector with the cross product of the other two to get signed volume.",
      solutionLatex: "\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "application",
        "A2.5-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-T: Compute the signed scalar triple product for $(1,0,2)$, $(0,1,1)$, and $(2,1,0)$.",
      promptLatex: "(1,0,2)\\cdot((0,1,1)\\times(2,1,0))",
      validation: {
        kind: "numeric",
        expected: -5,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$(0,1,1)\\times(2,1,0)=(-1,2,-2)$, and dotting with $(1,0,2)$ gives $-5$.",
      solutionLatex: "-5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "application",
        "A2.5-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.5-T: Choose the correct volume interpretation.",
      promptLatex: "|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000533-a",
          label: "A",
          bodyMarkdown:
            "The absolute value of the scalar triple product is parallelepiped volume."
        },
        {
          id: "00000007-0000-4000-8000-000000000533-b",
          label: "B",
          bodyMarkdown:
            "The scalar triple product is a vector perpendicular to a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000533-c",
          label: "C",
          bodyMarkdown: "A negative scalar triple product means the volume is negative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000533-a"]
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The sign records orientation; ordinary volume uses absolute value.",
      solutionLatex: "V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "application",
        "A2.5-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-T: If the scalar triple product is $-5$, enter the parallelepiped volume.",
      promptLatex: "|-5|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Volume is the absolute value, so $|-5|=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "application",
        "A2.5-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000054",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-T: Compute the scalar triple product for $(1,0,0)$, $(0,1,0)$, and $(2,3,0)$.",
      promptLatex: "(1,0,0)\\cdot((0,1,0)\\times(2,3,0))",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "All three vectors lie in the $xy$-plane, so the scalar triple product is 0.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "application",
        "A2.5-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.5-D: Type the scalar triple product of $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$.",
      promptLatex: "[\\mathbf{a},\\mathbf{b},\\mathbf{c}]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Dot one vector with the cross product of the other two to get signed volume.",
      solutionLatex: "\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "definition",
        "A2.5-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-D: Compute the signed scalar triple product for $(1,0,2)$, $(0,1,1)$, and $(2,1,0)$.",
      promptLatex: "(1,0,2)\\cdot((0,1,1)\\times(2,1,0))",
      validation: {
        kind: "numeric",
        expected: -5,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$(0,1,1)\\times(2,1,0)=(-1,2,-2)$, and dotting with $(1,0,2)$ gives $-5$.",
      solutionLatex: "-5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "definition",
        "A2.5-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.5-D: Choose the correct volume interpretation.",
      promptLatex: "|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000543-a",
          label: "A",
          bodyMarkdown:
            "The absolute value of the scalar triple product is parallelepiped volume."
        },
        {
          id: "00000007-0000-4000-8000-000000000543-b",
          label: "B",
          bodyMarkdown:
            "The scalar triple product is a vector perpendicular to a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000543-c",
          label: "C",
          bodyMarkdown: "A negative scalar triple product means the volume is negative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000543-a"]
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The sign records orientation; ordinary volume uses absolute value.",
      solutionLatex: "V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "definition",
        "A2.5-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-D: If the scalar triple product is $-5$, enter the parallelepiped volume.",
      promptLatex: "|-5|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Volume is the absolute value, so $|-5|=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "definition",
        "A2.5-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000055",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-D: Compute the scalar triple product for $(1,0,0)$, $(0,1,0)$, and $(2,3,0)$.",
      promptLatex: "(1,0,0)\\cdot((0,1,0)\\times(2,3,0))",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "All three vectors lie in the $xy$-plane, so the scalar triple product is 0.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "definition",
        "A2.5-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.5-C: Type the scalar triple product of $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$.",
      promptLatex: "[\\mathbf{a},\\mathbf{b},\\mathbf{c}]",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Dot one vector with the cross product of the other two to get signed volume.",
      solutionLatex: "\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "computation",
        "A2.5-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-C: Compute the signed scalar triple product for $(1,0,2)$, $(0,1,1)$, and $(2,1,0)$.",
      promptLatex: "(1,0,2)\\cdot((0,1,1)\\times(2,1,0))",
      validation: {
        kind: "numeric",
        expected: -5,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "$(0,1,1)\\times(2,1,0)=(-1,2,-2)$, and dotting with $(1,0,2)$ gives $-5$.",
      solutionLatex: "-5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "computation",
        "A2.5-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A2.5-C: Choose the correct volume interpretation.",
      promptLatex: "|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000553-a",
          label: "A",
          bodyMarkdown:
            "The absolute value of the scalar triple product is parallelepiped volume."
        },
        {
          id: "00000007-0000-4000-8000-000000000553-b",
          label: "B",
          bodyMarkdown:
            "The scalar triple product is a vector perpendicular to a plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000553-c",
          label: "C",
          bodyMarkdown: "A negative scalar triple product means the volume is negative."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000553-a"]
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The sign records orientation; ordinary volume uses absolute value.",
      solutionLatex: "V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "computation",
        "A2.5-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-C: If the scalar triple product is $-5$, enter the parallelepiped volume.",
      promptLatex: "|-5|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Volume is the absolute value, so $|-5|=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "computation",
        "A2.5-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000056",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.5-C: Compute the scalar triple product for $(1,0,0)$, $(0,1,0)$, and $(2,3,0)$.",
      promptLatex: "(1,0,0)\\cdot((0,1,0)\\times(2,3,0))",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.5 Scalar triple product and volume needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "All three vectors lie in the $xy$-plane, so the scalar triple product is 0.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ],
      tags: [
        "A2",
        "A2.5",
        "computation",
        "A2.5-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["3x-y+2z=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$.",
      solutionLatex: "3x-y+2z=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product of two in-plane directions is a normal vector.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Choose the correct normal-vector reading for a Cartesian plane.",
      promptLatex: "ax+by+cz=d",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000563-a",
          label: "A",
          bodyMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000563-b",
          label: "B",
          bodyMarkdown:
            "The coefficients in $ax+by+cz=d$ form a direction vector in the plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000563-c",
          label: "C",
          bodyMarkdown: "A Cartesian plane equation has no normal vector."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000563-a"]
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The normal vector is perpendicular to every direction vector in the plane.",
      solutionLatex: "\\mathbf{n}=(a,b,c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
      promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
      validation: {
        kind: "numeric",
        expected: 0.666666667,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000057",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.6-T: Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["3x-y+2z=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$.",
      solutionLatex: "3x-y+2z=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product of two in-plane directions is a normal vector.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Choose the correct normal-vector reading for a Cartesian plane.",
      promptLatex: "ax+by+cz=d",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000573-a",
          label: "A",
          bodyMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000573-b",
          label: "B",
          bodyMarkdown:
            "The coefficients in $ax+by+cz=d$ form a direction vector in the plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000573-c",
          label: "C",
          bodyMarkdown: "A Cartesian plane equation has no normal vector."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000573-a"]
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The normal vector is perpendicular to every direction vector in the plane.",
      solutionLatex: "\\mathbf{n}=(a,b,c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
      promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
      validation: {
        kind: "numeric",
        expected: 0.666666667,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000058",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.6-T: Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["3x-y+2z=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$.",
      solutionLatex: "3x-y+2z=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "application",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product of two in-plane directions is a normal vector.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "application",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Choose the correct normal-vector reading for a Cartesian plane.",
      promptLatex: "ax+by+cz=d",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000583-a",
          label: "A",
          bodyMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000583-b",
          label: "B",
          bodyMarkdown:
            "The coefficients in $ax+by+cz=d$ form a direction vector in the plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000583-c",
          label: "C",
          bodyMarkdown: "A Cartesian plane equation has no normal vector."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000583-a"]
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The normal vector is perpendicular to every direction vector in the plane.",
      solutionLatex: "\\mathbf{n}=(a,b,c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "application",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.6-T: Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
      promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
      validation: {
        kind: "numeric",
        expected: 0.666666667,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "application",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000059",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.6-T: Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "application",
        "A2.6-T",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.6-D: Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["3x-y+2z=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$.",
      solutionLatex: "3x-y+2z=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.6-D: Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product of two in-plane directions is a normal vector.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.6-D: Choose the correct normal-vector reading for a Cartesian plane.",
      promptLatex: "ax+by+cz=d",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000593-a",
          label: "A",
          bodyMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000593-b",
          label: "B",
          bodyMarkdown:
            "The coefficients in $ax+by+cz=d$ form a direction vector in the plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000593-c",
          label: "C",
          bodyMarkdown: "A Cartesian plane equation has no normal vector."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000593-a"]
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The normal vector is perpendicular to every direction vector in the plane.",
      solutionLatex: "\\mathbf{n}=(a,b,c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.6-D: Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
      promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
      validation: {
        kind: "numeric",
        expected: 0.666666667,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000060",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.6-D: Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "definition",
        "A2.6-D",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A2.6-C: Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: ["3x-y+2z=1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$.",
      solutionLatex: "3x-y+2z=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "computation",
        "A2.6-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "A2.6-C: Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The cross product of two in-plane directions is a normal vector.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "computation",
        "A2.6-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A2.6-C: Choose the correct normal-vector reading for a Cartesian plane.",
      promptLatex: "ax+by+cz=d",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000603-a",
          label: "A",
          bodyMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector."
        },
        {
          id: "00000007-0000-4000-8000-000000000603-b",
          label: "B",
          bodyMarkdown:
            "The coefficients in $ax+by+cz=d$ form a direction vector in the plane."
        },
        {
          id: "00000007-0000-4000-8000-000000000603-c",
          label: "C",
          bodyMarkdown: "A Cartesian plane equation has no normal vector."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000603-a"]
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The normal vector is perpendicular to every direction vector in the plane.",
      solutionLatex: "\\mathbf{n}=(a,b,c)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "computation",
        "A2.6-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A2.6-C: Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
      promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
      validation: {
        kind: "numeric",
        expected: 0.666666667,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "computation",
        "A2.6-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000061",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A2.6-C: Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
      promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.6 Planes in R^3 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ],
      tags: [
        "A2",
        "A2.6",
        "computation",
        "A2.6-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A2.7-A: A Maple-style dot-product command should represent which mathematical operation?",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}\\cdot\\mathbf{v}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.7 Geometry and Maple needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Software checks the scalar dot product after the mathematical setup is clear.",
      solutionLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "application",
        "A2.7-A",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "A2.7-A: Use component arithmetic to check the Maple-style cross product $(1,1,0)\\times(0,1,2)$. Enter the result.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.7 Geometry and Maple needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The checked cross product is $(2,-2,1)$.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "application",
        "A2.7-A",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000062",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A2.7-A: Choose the correct role of Maple-style support in A2.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000613-a",
          label: "A",
          bodyMarkdown:
            "Use software as an arithmetic check after selecting dot, cross, triple product, projection, or distance."
        },
        {
          id: "00000007-0000-4000-8000-000000000613-b",
          label: "B",
          bodyMarkdown: "Use software output without writing the vector formula."
        },
        {
          id: "00000007-0000-4000-8000-000000000613-c",
          label: "C",
          bodyMarkdown: "Use dot products for every A2 geometry computation."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000613-a"]
      },
      hints: [
        "Decide which geometric tool A2.7 Geometry and Maple needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The exam skill is choosing the right vector product; software can check the arithmetic.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "application",
        "A2.7-A",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A2.7-C: A Maple-style dot-product command should represent which mathematical operation?",
      promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbf{u}\\cdot\\mathbf{v}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.7 Geometry and Maple needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Software checks the scalar dot product after the mathematical setup is clear.",
      solutionLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "computation",
        "A2.7-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "A2.7-C: Use component arithmetic to check the Maple-style cross product $(1,1,0)\\times(0,1,2)$. Enter the result.",
      promptLatex: "(1,1,0)\\times(0,1,2)",
      validation: {
        kind: "vector",
        expected: [2, -2, 1],
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.7 Geometry and Maple needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The checked cross product is $(2,-2,1)$.",
      solutionLatex: "(2,-2,1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "computation",
        "A2.7-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>."
    },
    {
      id: "00000007-0000-4000-8000-000000000623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000063",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A2.7-C: Choose the correct role of Maple-style support in A2.",
      promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000623-a",
          label: "A",
          bodyMarkdown:
            "Use software as an arithmetic check after selecting dot, cross, triple product, projection, or distance."
        },
        {
          id: "00000007-0000-4000-8000-000000000623-b",
          label: "B",
          bodyMarkdown: "Use software output without writing the vector formula."
        },
        {
          id: "00000007-0000-4000-8000-000000000623-c",
          label: "C",
          bodyMarkdown: "Use dot products for every A2 geometry computation."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000623-a"]
      },
      hints: [
        "Decide which geometric tool A2.7 Geometry and Maple needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The exam skill is choosing the right vector product; software can check the arithmetic.",
      solutionLatex: "\\mathbf{u}\\times\\mathbf{v}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ],
      tags: [
        "A2",
        "A2.7",
        "computation",
        "A2.7-C",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000000631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A2.P-Q: Type the point-normal setup for a plane through point $\\mathbf{a}$ with normal $\\mathbf{n}$.",
      promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
          "(\\mathbf{x}-\\mathbf{a})\\cdot\\mathbf{n}=0"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Decide which geometric tool A2.P Problems for Chapter 2 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A point-normal plane equation says the offset from the point is perpendicular to the normal.",
      solutionLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      tags: [
        "A2",
        "A2.P",
        "computation",
        "A2.P-Q",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000000632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "A2.P-Q: A scalar triple product is $-5$. Enter the corresponding volume.",
      promptLatex: "|(1,0,2)\\cdot((0,1,1)\\times(2,1,0))|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Decide which geometric tool A2.P Problems for Chapter 2 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Volume is the absolute value of the signed scalar triple product.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      tags: [
        "A2",
        "A2.P",
        "computation",
        "A2.P-Q",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000000633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000002",
      subTopicId: "00000003-0000-4000-8000-000000000064",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A2.P-Q: Choose the best A2 product-selection summary.",
      promptLatex:
        "\\mathbf{u}\\cdot\\mathbf{v},\\quad \\mathbf{u}\\times\\mathbf{v},\\quad \\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000633-a",
          label: "A",
          bodyMarkdown:
            "Dot product handles angles and projections; cross product handles normals and areas; scalar triple product handles volume."
        },
        {
          id: "00000007-0000-4000-8000-000000000633-b",
          label: "B",
          bodyMarkdown: "Dot product handles areas and volumes directly."
        },
        {
          id: "00000007-0000-4000-8000-000000000633-c",
          label: "C",
          bodyMarkdown: "Cross product handles projections in $\\mathbb{R}^n$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000633-a"]
      },
      hints: [
        "Decide which geometric tool A2.P Problems for Chapter 2 needs: dot product, projection, cross product, scalar triple product, or a normal-vector equation.",
        "Write that tool's formula with the given vectors substituted in, tracking whether the result is a scalar, vector, length, area, or volume.",
        "Compute it as the worked example does, then sanity-check the type and sign of the answer. Type vectors and equations in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "A2 exam fluency starts with choosing the correct vector product.",
      solutionLatex:
        "\\text{dot: angles/projections},\\ \\text{cross: normals/areas},\\ \\text{triple: volume}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ],
      tags: [
        "A2",
        "A2.P",
        "computation",
        "A2.P-Q",
        "exam-style",
        "authored-a2-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000002",
      title: "A2 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333",
        "00000007-0000-4000-8000-000000000334",
        "00000007-0000-4000-8000-000000000335",
        "00000007-0000-4000-8000-000000000341"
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
      id: "00000014-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "line-plane-explorer",
      title: "A2: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal course technique.",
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
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "scalar-triple-volume",
      title: "A2: Scalar Triple Product and Volume Lab",
      promptMarkdown:
        "Use the scalar triple product and volume lab to connect the visual model to the formal course technique.",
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
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "point-plane-distance",
      title: "A2: Point-Plane Distance Lab",
      promptMarkdown:
        "Use the point-plane distance lab to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "a2-length",
      title: "A2: a2 length",
      promptMarkdown:
        "Use the a2 length to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "a2-dot-product",
      title: "A2: a2 dot product",
      promptMarkdown:
        "Use the a2 dot product to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "a2-projection",
      title: "A2: a2 projection",
      promptMarkdown:
        "Use the a2 projection to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "a2-cross-product",
      title: "A2: a2 cross product",
      promptMarkdown:
        "Use the a2 cross product to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "a2-triple-product",
      title: "A2: a2 triple product",
      promptMarkdown:
        "Use the a2 triple product to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000017",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "a2-plane",
      title: "A2: a2 plane",
      promptMarkdown:
        "Use the a2 plane to connect the visual model to the formal course technique.",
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
      id: "00000014-0000-4000-8000-000000000018",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A2",
      topicId: "00000002-0000-4000-8000-000000000002",
      widgetKey: "maple-sandbox",
      title: "A2: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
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
      id: "00000010-0000-4000-8000-000000000331",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000331",
      title: "A2.1-T A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000332",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000332",
      title: "A2.1-T A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000333",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000333",
      title: "A2.1-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000334",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000334",
      title: "A2.1-T A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000335",
      title: "A2.1-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000341",
      title: "A2.1-C A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000342",
      title: "A2.1-C A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000343",
      title: "A2.1-C A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000344",
      title: "A2.1-C A2 answer help",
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
          sectionCode: "A2.1",
          note: "A2.1-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000345",
      title: "A2.1-C A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000351",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000351",
      title: "A2.2-T A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000352",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000352",
      title: "A2.2-T A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000353",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000353",
      title: "A2.2-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000354",
      title: "A2.2-T A2 answer help",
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
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000355",
      title: "A2.2-T A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000361",
      title: "A2.2-D A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000362",
      title: "A2.2-D A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000363",
      title: "A2.2-D A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000364",
      title: "A2.2-D A2 answer help",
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
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000365",
      title: "A2.2-D A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000371",
      title: "A2.2-H A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000372",
      title: "A2.2-H A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000373",
      title: "A2.2-H A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000374",
      title: "A2.2-H A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000375",
      title: "A2.2-H A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000381",
      title: "A2.2-C A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000382",
      title: "A2.2-C A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000383",
      title: "A2.2-C A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000384",
      title: "A2.2-C A2 answer help",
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
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000385",
      title: "A2.2-C A2 answer help",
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
          sectionCode: "A2.2",
          note: "A2.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000391",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000392",
      title: "A2.3-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000393",
      title: "A2.3-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000394",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000395",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000401",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000402",
      title: "A2.3-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000403",
      title: "A2.3-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000404",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000405",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000411",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000412",
      title: "A2.3-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000413",
      title: "A2.3-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000414",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000415",
      title: "A2.3-T A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000421",
      title: "A2.3-T A2 answer help",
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
      title: "A2.3-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      title: "A2.3-T A2 answer help",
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
      title: "A2.3-T A2 answer help",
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
      title: "A2.3-T A2 answer help",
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
      title: "A2.3-D A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000432",
      title: "A2.3-D A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000433",
      title: "A2.3-D A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000434",
      title: "A2.3-D A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000435",
      title: "A2.3-D A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000441",
      title: "A2.3-H A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000442",
      title: "A2.3-H A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000443",
      title: "A2.3-H A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000451",
      title: "A2.3-C A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000452",
      title: "A2.3-C A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000453",
      title: "A2.3-C A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000454",
      title: "A2.3-C A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000455",
      title: "A2.3-C A2 answer help",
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
          sectionCode: "A2.3",
          note: "A2.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000461",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000462",
      title: "A2.4-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000463",
      title: "A2.4-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000464",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000465",
      title: "A2.4-T A2 answer help",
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
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000471",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000472",
      title: "A2.4-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000473",
      title: "A2.4-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000481",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000482",
      title: "A2.4-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000483",
      title: "A2.4-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000484",
      title: "A2.4-T A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000485",
      title: "A2.4-T A2 answer help",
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
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000491",
      title: "A2.4-T A2 answer help",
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
      title: "A2.4-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      title: "A2.4-T A2 answer help",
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
      title: "A2.4-T A2 answer help",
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
      title: "A2.4-T A2 answer help",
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
          note: "A2.4-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000501",
      title: "A2.4-D A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000502",
      title: "A2.4-D A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000503",
      title: "A2.4-D A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000504",
      title: "A2.4-D A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000505",
      title: "A2.4-D A2 answer help",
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
          note: "A2.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000511",
      title: "A2.4-H A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000512",
      title: "A2.4-H A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000513",
      title: "A2.4-H A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000514",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000514",
      title: "A2.4-H A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000515",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000515",
      title: "A2.4-H A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000521",
      title: "A2.4-C A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000522",
      title: "A2.4-C A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000523",
      title: "A2.4-C A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000524",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000524",
      title: "A2.4-C A2 answer help",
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
          sectionCode: "A2.4",
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000525",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000525",
      title: "A2.4-C A2 answer help",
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
          note: "A2.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000531",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000531",
      title: "A2.5-T A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000532",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000532",
      title: "A2.5-T A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000533",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000533",
      title: "A2.5-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000534",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000534",
      title: "A2.5-T A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000535",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000535",
      title: "A2.5-T A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000541",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000541",
      title: "A2.5-D A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000542",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000542",
      title: "A2.5-D A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000543",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000543",
      title: "A2.5-D A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000544",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000544",
      title: "A2.5-D A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000545",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000545",
      title: "A2.5-D A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000551",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000551",
      title: "A2.5-C A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000552",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000552",
      title: "A2.5-C A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000553",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000553",
      title: "A2.5-C A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000554",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000554",
      title: "A2.5-C A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000555",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000555",
      title: "A2.5-C A2 answer help",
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
          sectionCode: "A2.5",
          note: "A2.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000561",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000561",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000562",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000562",
      title: "A2.6-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000563",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000563",
      title: "A2.6-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000564",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000564",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000565",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000565",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000571",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000571",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000572",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000572",
      title: "A2.6-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000573",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000573",
      title: "A2.6-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000574",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000574",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000575",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000575",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000581",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000581",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000582",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000582",
      title: "A2.6-T A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000583",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000583",
      title: "A2.6-T A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000584",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000584",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000585",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000585",
      title: "A2.6-T A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000591",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000591",
      title: "A2.6-D A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000592",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000592",
      title: "A2.6-D A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000593",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000593",
      title: "A2.6-D A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000594",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000594",
      title: "A2.6-D A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000595",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000595",
      title: "A2.6-D A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000601",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000601",
      title: "A2.6-C A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000602",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000602",
      title: "A2.6-C A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000603",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000603",
      title: "A2.6-C A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000604",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000604",
      title: "A2.6-C A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000605",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000605",
      title: "A2.6-C A2 answer help",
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
          sectionCode: "A2.6",
          note: "A2.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000611",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000611",
      title: "A2.7-A A2 answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000612",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000612",
      title: "A2.7-A A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000613",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000613",
      title: "A2.7-A A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000621",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000621",
      title: "A2.7-C A2 answer help",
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
          sectionCode: "A2.7",
          note: "A2.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000622",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000622",
      title: "A2.7-C A2 answer help",
      examples: ["<1,-2,3>", "<1,0,4>"],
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
      id: "00000010-0000-4000-8000-000000000623",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000623",
      title: "A2.7-C A2 answer help",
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
      id: "00000010-0000-4000-8000-000000000631",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000631",
      title: "A2.P-Q A2 answer help",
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
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000632",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000632",
      title: "A2.P-Q A2 answer help",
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
          sectionCode: "A2.P",
          note: "A2.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000633",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000633",
      title: "A2.P-Q A2 answer help",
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
    id: "00000008-0000-4000-8000-000000000002",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "a2-boss",
    title: "A2 Boss Fight: Vector Geometry",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000002",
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
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000003"],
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
      leafKey: "A2.1-T#034",
      code: "A2.1-T",
      chapterCode: "A2",
      sectionCode: "A2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333",
        "00000007-0000-4000-8000-000000000334",
        "00000007-0000-4000-8000-000000000335"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "a2-length",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000331",
        "00000007-0000-4000-8000-000000000332",
        "00000007-0000-4000-8000-000000000333",
        "00000007-0000-4000-8000-000000000334",
        "00000007-0000-4000-8000-000000000335"
      ]
    },
    {
      leafKey: "A2.1-C#035",
      code: "A2.1-C",
      chapterCode: "A2",
      sectionCode: "A2.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343",
        "00000007-0000-4000-8000-000000000344",
        "00000007-0000-4000-8000-000000000345"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "numeric", "vector"],
      questionCount: 5,
      widgetKey: "a2-length",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000341",
        "00000007-0000-4000-8000-000000000342",
        "00000007-0000-4000-8000-000000000343",
        "00000007-0000-4000-8000-000000000344",
        "00000007-0000-4000-8000-000000000345"
      ]
    },
    {
      leafKey: "A2.2-T#036",
      code: "A2.2-T",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353",
        "00000007-0000-4000-8000-000000000354",
        "00000007-0000-4000-8000-000000000355"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a2-dot-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000351",
        "00000007-0000-4000-8000-000000000352",
        "00000007-0000-4000-8000-000000000353",
        "00000007-0000-4000-8000-000000000355"
      ]
    },
    {
      leafKey: "A2.2-D#037",
      code: "A2.2-D",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000364",
        "00000007-0000-4000-8000-000000000365"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a2-dot-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000361",
        "00000007-0000-4000-8000-000000000362",
        "00000007-0000-4000-8000-000000000363",
        "00000007-0000-4000-8000-000000000365"
      ]
    },
    {
      leafKey: "A2.2-H#038",
      code: "A2.2-H",
      chapterCode: "A2",
      sectionCode: "A2.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000374",
        "00000007-0000-4000-8000-000000000375"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a2-dot-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000371",
        "00000007-0000-4000-8000-000000000372",
        "00000007-0000-4000-8000-000000000373",
        "00000007-0000-4000-8000-000000000375"
      ]
    },
    {
      leafKey: "A2.2-C#039",
      code: "A2.2-C",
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
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "a2-dot-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000381",
        "00000007-0000-4000-8000-000000000382",
        "00000007-0000-4000-8000-000000000383",
        "00000007-0000-4000-8000-000000000385"
      ]
    },
    {
      leafKey: "A2.3-T#040",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394",
        "00000007-0000-4000-8000-000000000395"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-projection",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000391",
        "00000007-0000-4000-8000-000000000392",
        "00000007-0000-4000-8000-000000000393",
        "00000007-0000-4000-8000-000000000394"
      ]
    },
    {
      leafKey: "A2.3-T#041",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404",
        "00000007-0000-4000-8000-000000000405"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-projection",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000401",
        "00000007-0000-4000-8000-000000000402",
        "00000007-0000-4000-8000-000000000403",
        "00000007-0000-4000-8000-000000000404"
      ]
    },
    {
      leafKey: "A2.3-T#042",
      code: "A2.3-T",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414",
        "00000007-0000-4000-8000-000000000415"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-projection",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000411",
        "00000007-0000-4000-8000-000000000412",
        "00000007-0000-4000-8000-000000000413",
        "00000007-0000-4000-8000-000000000414"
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
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-projection",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000421",
        "00000007-0000-4000-8000-000000000422",
        "00000007-0000-4000-8000-000000000423",
        "00000007-0000-4000-8000-000000000424"
      ]
    },
    {
      leafKey: "A2.3-D#044",
      code: "A2.3-D",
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
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-projection",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000431",
        "00000007-0000-4000-8000-000000000432",
        "00000007-0000-4000-8000-000000000433",
        "00000007-0000-4000-8000-000000000434"
      ]
    },
    {
      leafKey: "A2.3-H#045",
      code: "A2.3-H",
      chapterCode: "A2",
      sectionCode: "A2.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "a2-projection",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000441",
        "00000007-0000-4000-8000-000000000442",
        "00000007-0000-4000-8000-000000000443"
      ]
    },
    {
      leafKey: "A2.3-C#046",
      code: "A2.3-C",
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
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-projection",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000451",
        "00000007-0000-4000-8000-000000000452",
        "00000007-0000-4000-8000-000000000453",
        "00000007-0000-4000-8000-000000000454"
      ]
    },
    {
      leafKey: "A2.4-T#047",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464",
        "00000007-0000-4000-8000-000000000465"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-cross-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000461",
        "00000007-0000-4000-8000-000000000462",
        "00000007-0000-4000-8000-000000000463",
        "00000007-0000-4000-8000-000000000464"
      ]
    },
    {
      leafKey: "A2.4-T#048",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "a2-cross-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000471",
        "00000007-0000-4000-8000-000000000472",
        "00000007-0000-4000-8000-000000000473"
      ]
    },
    {
      leafKey: "A2.4-T#049",
      code: "A2.4-T",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484",
        "00000007-0000-4000-8000-000000000485"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-cross-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000481",
        "00000007-0000-4000-8000-000000000482",
        "00000007-0000-4000-8000-000000000483",
        "00000007-0000-4000-8000-000000000484"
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
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-cross-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000491",
        "00000007-0000-4000-8000-000000000492",
        "00000007-0000-4000-8000-000000000493",
        "00000007-0000-4000-8000-000000000494"
      ]
    },
    {
      leafKey: "A2.4-D#051",
      code: "A2.4-D",
      chapterCode: "A2",
      sectionCode: "A2.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503",
        "00000007-0000-4000-8000-000000000504",
        "00000007-0000-4000-8000-000000000505"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-cross-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000501",
        "00000007-0000-4000-8000-000000000502",
        "00000007-0000-4000-8000-000000000503",
        "00000007-0000-4000-8000-000000000504"
      ]
    },
    {
      leafKey: "A2.4-H#052",
      code: "A2.4-H",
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
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-cross-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000511",
        "00000007-0000-4000-8000-000000000512",
        "00000007-0000-4000-8000-000000000513",
        "00000007-0000-4000-8000-000000000514"
      ]
    },
    {
      leafKey: "A2.4-C#053",
      code: "A2.4-C",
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
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "step-derivation"],
      questionCount: 5,
      widgetKey: "a2-cross-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000521",
        "00000007-0000-4000-8000-000000000522",
        "00000007-0000-4000-8000-000000000523",
        "00000007-0000-4000-8000-000000000524"
      ]
    },
    {
      leafKey: "A2.5-T#054",
      code: "A2.5-T",
      chapterCode: "A2",
      sectionCode: "A2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000531",
        "00000007-0000-4000-8000-000000000532",
        "00000007-0000-4000-8000-000000000533",
        "00000007-0000-4000-8000-000000000534",
        "00000007-0000-4000-8000-000000000535"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "a2-triple-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      leafKey: "A2.5-D#055",
      code: "A2.5-D",
      chapterCode: "A2",
      sectionCode: "A2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "a2-triple-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000541",
        "00000007-0000-4000-8000-000000000542",
        "00000007-0000-4000-8000-000000000543",
        "00000007-0000-4000-8000-000000000544",
        "00000007-0000-4000-8000-000000000545"
      ]
    },
    {
      leafKey: "A2.5-C#056",
      code: "A2.5-C",
      chapterCode: "A2",
      sectionCode: "A2.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000551",
        "00000007-0000-4000-8000-000000000552",
        "00000007-0000-4000-8000-000000000553",
        "00000007-0000-4000-8000-000000000554",
        "00000007-0000-4000-8000-000000000555"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "a2-triple-product",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      leafKey: "A2.6-T#057",
      code: "A2.6-T",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000561",
        "00000007-0000-4000-8000-000000000562",
        "00000007-0000-4000-8000-000000000563",
        "00000007-0000-4000-8000-000000000564",
        "00000007-0000-4000-8000-000000000565"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "a2-plane",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      leafKey: "A2.6-T#058",
      code: "A2.6-T",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000571",
        "00000007-0000-4000-8000-000000000572",
        "00000007-0000-4000-8000-000000000573",
        "00000007-0000-4000-8000-000000000574",
        "00000007-0000-4000-8000-000000000575"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "a2-plane",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      leafKey: "A2.6-T#059",
      code: "A2.6-T",
      chapterCode: "A2",
      sectionCode: "A2.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000581",
        "00000007-0000-4000-8000-000000000582",
        "00000007-0000-4000-8000-000000000583",
        "00000007-0000-4000-8000-000000000584",
        "00000007-0000-4000-8000-000000000585"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "a2-plane",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      leafKey: "A2.6-D#060",
      code: "A2.6-D",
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
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "a2-plane",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      leafKey: "A2.6-C#061",
      code: "A2.6-C",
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
      questionKinds: ["free-form-latex", "vector", "mcq", "numeric", "numeric"],
      questionCount: 5,
      widgetKey: "a2-plane",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 5,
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
      leafKey: "A2.7-A#062",
      code: "A2.7-A",
      chapterCode: "A2",
      sectionCode: "A2.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000611",
        "00000007-0000-4000-8000-000000000612",
        "00000007-0000-4000-8000-000000000613"
      ]
    },
    {
      leafKey: "A2.7-C#063",
      code: "A2.7-C",
      chapterCode: "A2",
      sectionCode: "A2.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000621",
        "00000007-0000-4000-8000-000000000622",
        "00000007-0000-4000-8000-000000000623"
      ]
    },
    {
      leafKey: "A2.P-Q#064",
      code: "A2.P-Q",
      chapterCode: "A2",
      sectionCode: "A2.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A2 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000631",
        "00000007-0000-4000-8000-000000000632",
        "00000007-0000-4000-8000-000000000633"
      ]
    }
  ]
};
